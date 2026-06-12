import Link from 'next/link'
import { notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { createClient as createServiceClient } from '@supabase/supabase-js'
import { PerspectivesStrip } from '@/components/program/PerspectivesStrip'
import { WeeklyCalendarClient } from '@/components/program/WeeklyCalendarClient'
import type { ProgramWeek } from '@/types'

interface Props { params: Promise<{ id: string }> }

export default async function ProgramPage({ params }: Props) {
  const { id } = await params
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  // Guest programs are stored with user_id null and read via the service role,
  // since RLS (anon) can't see them. The unguessable UUID id is the access token.
  const serviceClient = createServiceClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )

  const { data: program } = await serviceClient
    .from('programs')
    .select(`*, program_weeks(*, program_sessions(*, program_exercises(*, exercise:exercises(*))))`)
    .eq('id', id)
    .single()

  if (!program) notFound()

  // A program owned by a user is private to that user; guest (null) programs are
  // reachable by anyone holding the UUID.
  if (program.user_id && program.user_id !== user?.id) notFound()

  if (program.seek_medical_attention) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-12">
        <div className="p-6 rounded-2xl border dark:bg-red-950/30 dark:border-red-500/30 bg-red-50 border-red-200">
          <h2 className="text-lg font-semibold text-red-500 mb-2">⚠ Medical attention recommended</h2>
          <p className="text-sm dark:text-red-300 text-red-700">{program.diagnosis_summary}</p>
          <p className="text-xs mt-3 dark:text-red-400/70 text-red-600/70">Based on what you&apos;ve described, we recommend seeing a healthcare professional before starting any exercise program.</p>
        </div>
      </div>
    )
  }

  const allSessions = (program.program_weeks as ProgramWeek[])
    .slice()
    .sort((a, b) => a.week_number - b.week_number)
    .flatMap(w => w.program_sessions.slice().sort((a, b) => a.day_number - b.day_number))

  return (
    <div className="max-w-3xl mx-auto px-6 py-8">
      <Link href="/dashboard" className="text-[11px] mb-4 inline-block dark:text-emd-accent text-clinical-accent">← Your programs</Link>
      <div className="mb-2">
        <p className="text-[10px] tracking-widest dark:text-emd-muted text-clinical-muted">{program.region.replace(/_/g, ' ').toUpperCase()} · {program.goal.replace(/_/g, ' ').toUpperCase()}</p>
        <h1 className="text-xl font-semibold mt-1 dark:text-white text-clinical-muted">{program.title}</h1>
        <p className="text-sm mt-2 dark:text-emd-muted text-clinical-muted leading-relaxed">{program.diagnosis_summary}</p>
      </div>
      <div className="my-6 border-t dark:border-emd-accent/10 border-clinical-border" />
      <PerspectivesStrip perspectives={program.perspectives} />
      <WeeklyCalendarClient sessions={allSessions} userId={user?.id ?? null} />
    </div>
  )
}
