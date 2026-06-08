'use client'
import { useState } from 'react'
import type { ProgramExercise } from '@/types'

interface ExerciseCardProps { programExercise: ProgramExercise; isComplete?: boolean; onToggleComplete?: () => void }

export function ExerciseCard({ programExercise, isComplete, onToggleComplete }: ExerciseCardProps) {
  const [expanded, setExpanded] = useState(false)
  const { exercise, sets, reps, rest_seconds, notes } = programExercise
  return (
    <div className={`rounded-xl border transition-colors ${isComplete ? 'dark:bg-emd-surface/50 dark:border-emd-accent/30 bg-clinical-surface/50 border-clinical-accent/30' : 'dark:bg-emd-surface dark:border-emd-accent/15 bg-clinical-surface border-clinical-border'}`}>
      <div className="flex items-center gap-3 p-3">
        <button onClick={() => setExpanded(e => !e)} className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 text-sm transition-colors dark:bg-emd-bg dark:border dark:border-emd-accent/20 dark:text-emd-accent bg-clinical-bg border border-clinical-border text-clinical-accent">
          {expanded ? '▾' : '▶'}
        </button>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium dark:text-white text-clinical-muted truncate">{exercise.name}</p>
          <p className="text-[10px] dark:text-emd-muted/70 text-clinical-muted/70 mt-0.5">{sets} sets · {reps} reps · {rest_seconds}s rest</p>
        </div>
        <button onClick={() => onToggleComplete?.()} className={`w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-colors ${isComplete ? 'dark:bg-emd-accent dark:border-emd-accent bg-clinical-accent border-clinical-accent' : 'dark:border-emd-accent/30 border-clinical-border'}`}>
          {isComplete && <span className="text-white text-[10px] leading-none">✓</span>}
        </button>
      </div>
      {expanded && (
        <div className="px-3 pb-3 border-t dark:border-emd-accent/10 border-clinical-border pt-2.5 flex flex-col gap-2">
          <p className="text-xs dark:text-emd-muted text-clinical-muted leading-relaxed">{exercise.description}</p>
          {notes && <p className="text-[10px] italic dark:text-emd-accent/70 text-clinical-accent/70">💡 {notes}</p>}
          {exercise.evidence_notes && <p className="text-[10px] dark:text-emd-muted/50 text-clinical-muted/50 leading-relaxed">📖 {exercise.evidence_notes}</p>}
          <div className="flex flex-wrap gap-1 mt-1">
            {exercise.muscle_groups.map(m => (
              <span key={m} className="text-[9px] px-1.5 py-0.5 rounded dark:bg-emd-bg dark:text-emd-muted border dark:border-emd-accent/15 bg-clinical-bg text-clinical-muted border-clinical-border">{m.replace(/_/g, ' ')}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
