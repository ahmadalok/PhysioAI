'use client'
import type { Goal } from '@/types'

const GOALS: { value: Goal; label: string; description: string }[] = [
  { value: 'recover', label: 'Recover', description: 'Heal from injury' },
  { value: 'strengthen', label: 'Strengthen', description: 'Build resilience' },
  { value: 'return_to_sport', label: 'Return to Sport', description: 'Get back to activity' },
  { value: 'mobility', label: 'Mobility', description: 'Improve range of motion' },
]

interface GoalSelectorProps {
  value: Goal | null
  onChange: (goal: Goal) => void
}

export function GoalSelector({ value, onChange }: GoalSelectorProps) {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-[10px] tracking-widest dark:text-emd-accent text-clinical-accent font-semibold">GOAL</p>
      <div className="grid grid-cols-2 gap-1.5">
        {GOALS.map(goal => (
          <button
            key={goal.value}
            onClick={() => onChange(goal.value)}
            className={`px-2 py-2 rounded-lg text-left transition-colors border text-xs
              ${value === goal.value
                ? 'dark:bg-emd-accent/20 dark:border-emd-accent dark:text-emd-accent bg-clinical-surface border-clinical-accent text-clinical-accent'
                : 'dark:bg-emd-surface dark:border-emd-accent/20 dark:text-emd-muted border-clinical-border text-clinical-muted'
              }`}
          >
            <div className="flex items-center justify-between gap-1">
              <span className="font-medium">{goal.label}</span>
              {value === goal.value && (
                <svg viewBox="0 0 12 12" className="w-3 h-3 shrink-0" aria-hidden="true">
                  <path d="M2 6.5 5 9.5 10 3" fill="none" stroke="currentColor" strokeWidth="2"
                    strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </div>
            <div className="text-[9px] opacity-60 mt-0.5">{goal.description}</div>
          </button>
        ))}
      </div>
    </div>
  )
}
