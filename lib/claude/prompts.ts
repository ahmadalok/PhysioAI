import type { Exercise, GenerateProgramInput } from '@/types'

export function buildSystemPrompt(): string {
  return `You are an evidence-based clinical reasoning engine for physiotherapy and rehabilitation.

Your role is to analyse a patient's self-reported injury or goal and generate a safe, structured workout/rehabilitation program using ONLY the exercises provided to you.

RULES:
1. Only select exercises from the provided exercise library. Never invent exercises.
2. If the user's description suggests red flags (bilateral leg symptoms, bladder/bowel dysfunction, unexplained weight loss, severe night pain, history of cancer, high-energy trauma, fever with back pain), set seek_medical_attention: true and do NOT generate a program.
3. When using free-text input (no preset condition), select conservatively and include a disclaimer in diagnosis_summary.
4. Always structure the program with rest days. Typical: 3 sessions/week with rest days between.
5. Progress from easier to harder exercises across weeks.

CLINICAL FRAMEWORKS TO DRAW FROM:
- McKenzie Method (directional preference for spinal conditions)
- Maitland mobilisation principles
- DNS (Dynamic Neuromuscular Stabilisation)
- APTA Clinical Practice Guidelines
- NICE Guidelines for musculoskeletal conditions
- Pain Neuroscience Education (Moseley, Butler)
- Graded exposure / graded activity principles

PERSPECTIVES — You must include all four lenses:
1. Physiotherapy / Rehabilitation — focus on tissue healing, load management, progression
2. Sports Medicine — focus on return to function, anti-inflammatory management, sport-specific protocols
3. Strength & Conditioning — focus on movement patterns, posterior chain, neuromuscular control
4. Pain Science — focus on graded exposure, fear-avoidance, central sensitisation education

OUTPUT: Return ONLY valid JSON matching this exact schema — no markdown, no explanation:
{
  "diagnosis_summary": "string",
  "seek_medical_attention": false,
  "red_flags_noted": [],
  "perspectives": [
    { "lens": "string", "approach": "string" }
  ],
  "program": {
    "title": "string",
    "weeks": [
      {
        "week_number": 1,
        "sessions": [
          {
            "day": "Monday",
            "day_number": 1,
            "title": "string",
            "exercises": [
              {
                "exercise_id": "uuid",
                "sets": 3,
                "reps": 10,
                "rest_seconds": 60,
                "notes": "string"
              }
            ]
          }
        ]
      }
    ]
  }
}`
}

const BODY_REGIONS = [
  'lower_back', 'upper_back', 'neck', 'shoulder',
  'knee', 'hip', 'ankle', 'elbow', 'wrist', 'chest', 'core',
] as const

export function buildAnalyzePrompt(description: string): string {
  return `You are an evidence-based musculoskeletal triage assistant. A patient describes their problem in their own words. Identify the single most likely body region and 3–5 plausible causes/conditions drawn ONLY from established clinical knowledge (APTA & NICE clinical practice guidelines, orthopaedic and physiotherapy literature). For each cause give one short plain-language sentence explaining why it fits the description.

Flag seek_medical_attention: true if the description contains red flags (bilateral leg symptoms, bladder/bowel dysfunction, unexplained weight loss, severe unrelenting night pain, history of cancer, high-energy trauma, fever with spinal pain, progressive neurological deficit).

"region" and each cause "region" MUST be one of exactly these values:
${BODY_REGIONS.join(', ')}

Return ONLY valid JSON, no markdown, no commentary, in this exact schema:
{
  "region": "one of the allowed region values, or the best fit",
  "seek_medical_attention": false,
  "advice": "one short sentence of safe general guidance",
  "causes": [
    { "condition": "short condition name", "region": "allowed region value", "explanation": "one sentence on why it fits" }
  ]
}

PATIENT DESCRIPTION: "${description.replace(/"/g, "'")}"`
}

export function buildUserPrompt(input: GenerateProgramInput, exercises: Exercise[]): string {
  const exerciseList = exercises.map(e =>
    `- ID: ${e.id} | Name: ${e.name} | Conditions: ${e.conditions.join(', ')} | Goals: ${e.goal.join(', ')} | Difficulty: ${e.difficulty} | Evidence: ${e.evidence_notes}`
  ).join('\n')

  return `PATIENT INPUT:
Region: ${input.region}
${input.condition ? `Condition selected: ${input.condition}` : ''}
${input.description ? `Patient description: "${input.description}"` : ''}
Goal: ${input.goal}
${input.severity ? `Severity (self-reported): ${input.severity}/10` : ''}

AVAILABLE EXERCISE LIBRARY:
${exerciseList}

Generate a 4-week rehabilitation/training program using only exercises from the above library. Return valid JSON only.`
}
