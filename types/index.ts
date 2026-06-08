// types/index.ts

export type BodyRegion =
  | 'lower_back' | 'upper_back' | 'neck' | 'shoulder'
  | 'knee' | 'hip' | 'ankle' | 'elbow' | 'wrist' | 'chest' | 'core'

export type Goal = 'recover' | 'strengthen' | 'return_to_sport' | 'mobility'

export type Difficulty = 'beginner' | 'intermediate' | 'advanced'

export interface Exercise {
  id: string
  name: string
  description: string
  video_url: string | null
  body_region: BodyRegion
  muscle_groups: string[]
  conditions: string[]
  difficulty: Difficulty
  goal: Goal[]
  default_sets: number
  default_reps: number
  default_rest_seconds: number
  contraindications: string[]
  evidence_notes: string
}

export interface Perspective {
  lens: string
  approach: string
}

export interface ProgramExercise {
  exercise_id: string
  exercise: Exercise
  sets: number
  reps: number
  rest_seconds: number
  notes: string
  order_index: number
}

export interface ProgramSession {
  id: string
  week_id: string
  day_number: number
  title: string
  program_exercises: ProgramExercise[]
}

export interface ProgramWeek {
  id: string
  program_id: string
  week_number: number
  program_sessions: ProgramSession[]
}

export interface Program {
  id: string
  user_id: string | null
  guest_token: string | null
  title: string
  region: BodyRegion
  condition: string | null
  goal: Goal
  diagnosis_summary: string
  perspectives: Perspective[]
  seek_medical_attention: boolean
  created_at: string
  program_weeks: ProgramWeek[]
}

export interface GenerateProgramInput {
  region: BodyRegion
  condition: string | null
  description: string | null
  goal: Goal
  severity?: number
  guest_token?: string
}

export type LayerName = 'skin' | 'superficial_muscle' | 'deep_muscle' | 'tendons' | 'nerves' | 'skeleton'

export type LayerFilter = 'All' | 'Muscles' | 'Nerves' | 'Bones' | 'Tendons'

export interface LayerState {
  skin: boolean
  superficial_muscle: boolean
  deep_muscle: boolean
  tendons: boolean
  nerves: boolean
  skeleton: boolean
}

// Onion-peel order — index = depth (0 = outermost)
export const LAYER_ORDER: LayerName[] = [
  'skin', 'superficial_muscle', 'deep_muscle', 'tendons', 'nerves', 'skeleton'
]
