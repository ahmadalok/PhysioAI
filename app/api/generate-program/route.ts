import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { createClient as createServiceClient } from '@supabase/supabase-js'
import { generateText } from '@/lib/claude/client'
import { buildSystemPrompt, buildUserPrompt } from '@/lib/claude/prompts'
import type { GenerateProgramInput, Exercise } from '@/types'
import type { ClaudeProgram } from '@/lib/claude/types'

export async function POST(request: NextRequest) {
  const input: GenerateProgramInput = await request.json()
  const supabase = await createClient()

  // Fetch exercises — by region + condition tag, or all for region as fallback
  let exercises: Exercise[] = []
  if (input.condition) {
    const conditionTag = input.condition.toLowerCase().replace(/ /g, '_')
    const { data } = await supabase
      .from('exercises')
      .select('*')
      .eq('body_region', input.region)
      .contains('conditions', [conditionTag])
    exercises = data ?? []
  }
  if (!exercises.length) {
    const { data } = await supabase
      .from('exercises')
      .select('*')
      .eq('body_region', input.region)
    exercises = data ?? []
  }

  // Call Gemini (free tier) with retry/fallback for transient overloads.
  const fullPrompt = buildSystemPrompt() + '\n\n' + buildUserPrompt(input, exercises)
  let rawText: string
  try {
    rawText = await generateText(fullPrompt)
  } catch (err) {
    console.error('[generate-program] generateText failed:', String((err as Error)?.message ?? err))
    return NextResponse.json({ error: 'The AI service is busy right now. Please try again in a moment.' }, { status: 503 })
  }

  let parsed: ClaudeProgram
  try {
    // Strip markdown code fences if present (Gemini sometimes wraps in ```json)
    const cleaned = rawText.replace(/^```(?:json)?\n?/m, '').replace(/\n?```$/m, '').trim()
    parsed = JSON.parse(cleaned)
  } catch {
    console.error('[generate-program] JSON parse failed. Raw (first 600):', rawText.slice(0, 600))
    return NextResponse.json({ error: 'Failed to parse AI response' }, { status: 500 })
  }

  if (parsed.seek_medical_attention) {
    return NextResponse.json({ seek_medical_attention: true, diagnosis_summary: parsed.diagnosis_summary })
  }

  // Use service role client for inserts to bypass RLS for guest programs
  const serviceClient = createServiceClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )

  const { data: { user } } = await supabase.auth.getUser()

  const { data: program, error: progError } = await serviceClient
    .from('programs')
    .insert({
      user_id: user?.id ?? null,
      guest_token: user ? null : (input.guest_token ?? null),
      title: parsed.program.title,
      region: input.region,
      condition: input.condition,
      goal: input.goal,
      diagnosis_summary: parsed.diagnosis_summary,
      perspectives: parsed.perspectives,
      seek_medical_attention: false,
      ai_raw_response: parsed,
    })
    .select()
    .single()

  if (progError || !program) {
    console.error('[generate-program] program insert failed:', JSON.stringify(progError))
    return NextResponse.json({ error: 'Failed to save program' }, { status: 500 })
  }

  for (const week of parsed.program.weeks) {
    const { data: dbWeek } = await serviceClient
      .from('program_weeks')
      .insert({ program_id: program.id, week_number: week.week_number })
      .select().single()
    if (!dbWeek) continue

    for (const session of week.sessions) {
      const { data: dbSession } = await serviceClient
        .from('program_sessions')
        .insert({ week_id: dbWeek.id, day_number: session.day_number, title: session.title })
        .select().single()
      if (!dbSession) continue

      const exerciseRows = session.exercises.map((ex, i) => ({
        session_id: dbSession.id,
        exercise_id: ex.exercise_id,
        order_index: i,
        sets: ex.sets,
        reps: ex.reps,
        rest_seconds: ex.rest_seconds,
        notes: ex.notes,
      }))
      if (exerciseRows.length) {
        await serviceClient.from('program_exercises').insert(exerciseRows)
      }
    }
  }

  return NextResponse.json({ id: program.id })
}
