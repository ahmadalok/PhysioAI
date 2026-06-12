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

export interface IssueCause {
  condition: string
  region: BodyRegion
  explanation: string
}

export interface IssueAnalysis {
  region: BodyRegion | null
  seek_medical_attention: boolean
  advice: string
  causes: IssueCause[]
}

export interface GenerateProgramInput {
  region: BodyRegion
  condition: string | null
  description: string | null
  goal: Goal
  severity?: number
  guest_token?: string
}

// Anatomical systems, mapped 1:1 to the Z-Anatomy layer .glb files in
// /public/models/anatomy. Toggled independently (like Zygote Body), not
// onion-peeled — you can show muscles over the skeleton, or reveal nerves.
export type LayerName = 'muscles' | 'skeleton' | 'nerves'

export interface LayerState {
  muscles: boolean
  skeleton: boolean
  nerves: boolean
}

// Render order, outermost first (used only for stable list ordering in the UI).
export const LAYER_ORDER: LayerName[] = ['muscles', 'skeleton', 'nerves']

// A bit of personality worn on the figure's head; cycled by a button in the
// layer bar. 'none' wears nothing.
export type HeadAccessory = 'fez' | 'pigtails' | 'none'
export const HEAD_ACCESSORY_ORDER: HeadAccessory[] = ['fez', 'pigtails', 'none']
export const HEAD_ACCESSORY_LABELS: Record<HeadAccessory, string> = {
  fez: 'Fez', pigtails: 'Pigtails', none: 'Bare',
}

// --- Per-muscle anatomy + local issue database (data/muscle-catalog.json,
// data/issues.json). These power the click-a-muscle -> see-issues flow. They are
// hand-authored, frozen, and read with zero runtime AI. ---

export type MuscleSide = 'left' | 'right' | 'bilateral'

// Anatomical layering used by the body-wide depth toggles. A superficial muscle
// sits nearest the skin; deep muscles are hidden beneath others until peeled.
export type MuscleDepth = 'superficial' | 'intermediate' | 'deep'

// On/off state for each depth band (all true = show everything).
export type DepthState = Record<MuscleDepth, boolean>

// Stable render/UI order for the three depth bands.
export const DEPTH_ORDER: MuscleDepth[] = ['superficial', 'intermediate', 'deep']

export interface Muscle {
  id: string              // stable key; equals the mesh node name in muscles.glb
  name: string            // friendly display name
  group: string           // clinical grouping (e.g. "Rotator cuff")
  region: BodyRegion      // coarse region tag, reused by the program generator
  side: MuscleSide
  depth: MuscleDepth      // anatomical layer for the depth-toggle peel control
  issues: string[]        // Issue.id references (resolved against issues.json)
}

// What KIND of problem an issue primarily is — drives the diagnosis badges.
export type IssueSource = 'muscular' | 'nerve_related' | 'tendon' | 'joint'

export interface Issue {
  id: string
  name: string
  summary: string
  sourceType: IssueSource
  mechanism: string         // how the problem develops, 2-4 sentences
  commonCauses: string[]
  aggravators: string[]     // what typically makes it worse
  whatHelps: string[]       // what typically helps (general, non-prescriptive)
  recoveryOutlook: string   // typical course, 1-3 sentences
  redFlags: string[]
  relatedIssues: string[]   // other Issue.id values
  relatedMuscles: string[]  // SECONDARILY involved Muscle.id values
  nerves: string[]          // Nerve.id values with genuine involvement (may be empty)
  practices: string[]       // Practice.id values (>=2)
}

// --- Guided triage: after the user taps where it hurts, three quick questions
// refine the ranked shortlist. Each answer nudges the local-DB ranking; nothing
// here leaves the browser. ---

export type TriageSensation = 'aching' | 'sharp' | 'burning' | 'stiff'
export type TriageOnset = 'sudden' | 'gradual'
export type TriageAggravation = 'movement' | 'rest'

export interface TriageAnswers {
  sensation?: TriageSensation | null
  onset?: TriageOnset | null
  aggravation?: TriageAggravation | null
}

// --- Visual practice library (data/practices.json). Practices are reusable
// across issues; Issue.practices references these by id. Distinct from the
// program generator's Exercise type above. ---

export type PracticeKind = 'stretch' | 'strengthen' | 'mobility' | 'release'

export interface Practice {
  id: string            // stable key; equals the figure id in the SVG registry
  name: string
  kind: PracticeKind
  tools: string[]       // [] = no equipment, e.g. ["resistance band"]
  steps: string[]       // 3-5 short instruction steps
  dosage: string        // e.g. "3 x 30 s each side"
  targets: string[]     // Muscle.id values mainly worked (>=1, resolvable)
  progression: string   // one sentence: how to make it harder
  regression: string    // one sentence: how to make it easier
  mistakes: string[]    // 1-3 common mistakes
  breathing: string     // one breathing cue
  cautions: string[]    // may be empty
}

// Muscle ids to highlight when an issue is selected. Primary muscles light cyan
// (SELECT_EMISSIVE); secondary muscles light amber (SECONDARY_EMISSIVE).
export interface IssueHighlight {
  primary: string[]
  secondary: string[]
}

// --- Peripheral nerve layer (data/nerves.json). Nerves link the muscles they
// innervate to the issues they can drive (e.g. long thoracic -> scapular winging). ---

export interface Nerve {
  id: string              // e.g. long_thoracic
  name: string            // "Long thoracic nerve"
  origin: string          // root levels, e.g. "C5-C7 nerve roots"
  supplies: string[]      // Muscle.id[] it innervates
  whenIrritated: string   // 2-3 plain-language sentences
  relatedIssues: string[] // Issue.id[] it can drive
}

// --- Did-You-Know fact library (data/facts.json). Short, medically-reviewed
// educational facts shown in a rotating widget. ---

export type FactCategory =
  | 'muscle_science' | 'exercise_physiology' | 'strength_hypertrophy'
  | 'cardio_endurance' | 'mobility_recovery' | 'nutrition'
  | 'hydration_metabolism' | 'anatomy_trivia'

export interface Fact {
  id: string
  category: FactCategory
  text: string
}
