'use client'
import { useState } from 'react'
import { ExerciseCard } from './ExerciseCard'
import { createClient } from '@/lib/supabase/client'
import type { ProgramSession } from '@/types'

interface SessionDetailProps { session: ProgramSession; userId: string | null }

export function SessionDetail({ session, userId }: SessionDetailProps) {
  const [completed, setCompleted] = useState<Set<string>>(new Set())
  const [sessionMarked, setSessionMarked] = useState(false)
  const toggleComplete = (exerciseId: string) => {
    setCompleted(prev => {
      const n = new Set(prev)
      if (n.has(exerciseId)) n.delete(exerciseId)
      else n.add(exerciseId)
      return n
    })
  }
  const allDone = session.program_exercises.length > 0 && session.program_exercises.every(e => completed.has(e.exercise_id))
  const markSessionComplete = async () => {
    if (!userId) return
    const supabase = createClient()
    await supabase.from('session_logs').insert({ user_id: userId, program_session_id: session.id })
    setSessionMarked(true)
  }
  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-xs font-semibold tracking-widest dark:text-emd-accent text-clinical-accent uppercase">{session.title}</h3>
      {[...session.program_exercises].sort((a, b) => a.order_index - b.order_index).map(pe => (
        <ExerciseCard key={pe.exercise_id} programExercise={pe} isComplete={completed.has(pe.exercise_id)} onToggleComplete={() => toggleComplete(pe.exercise_id)} />
      ))}
      {allDone && userId && (
        sessionMarked ? (
          <p className="text-xs dark:text-emd-accent text-clinical-accent text-center mt-2">✓ Session logged</p>
        ) : (
          <button onClick={markSessionComplete} className="mt-2 py-2.5 rounded-xl text-xs font-semibold bg-gradient-to-r from-[#16a34a] to-[#15803d] text-white shadow-[0_3px_14px_rgba(22,163,74,0.3)]">
            ✓ Mark Session Complete
          </button>
        )
      )}
    </div>
  )
}
