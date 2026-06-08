export interface ClaudePerspective {
  lens: string
  approach: string
}

export interface ClaudeExercise {
  exercise_id: string
  sets: number
  reps: number
  rest_seconds: number
  notes: string
}

export interface ClaudeSession {
  day: string
  day_number: number
  title: string
  exercises: ClaudeExercise[]
}

export interface ClaudeWeek {
  week_number: number
  sessions: ClaudeSession[]
}

export interface ClaudeProgram {
  diagnosis_summary: string
  seek_medical_attention: boolean
  red_flags_noted: string[]
  perspectives: ClaudePerspective[]
  program: {
    title: string
    weeks: ClaudeWeek[]
  }
}
