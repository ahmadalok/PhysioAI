// components/assessment/MuscleIssuesPanel.tsx
'use client'

import { getMuscle, issuesForMuscle, issuesInvolvingMuscle, coOccurringMuscles } from '@/lib/anatomy/db'
import { SourceBadge } from './SourceBadge'

interface MuscleIssuesPanelProps {
  muscleId: string | null
  selectedIssueId: string | null
  onSelectIssue: (issueId: string) => void
  onSelectMuscle: (id: string) => void
}

export function MuscleIssuesPanel({ muscleId, selectedIssueId, onSelectIssue, onSelectMuscle }: MuscleIssuesPanelProps) {
  const muscle = muscleId ? getMuscle(muscleId) : null
  const primaryIssues = muscleId ? issuesForMuscle(muscleId) : []
  const involvedIssues = muscleId ? issuesInvolvingMuscle(muscleId) : []
  const relatedMuscles = muscleId ? coOccurringMuscles(muscleId) : []

  return (
    <div className="w-56 h-full p-4 flex flex-col gap-3 overflow-y-auto
      dark:bg-emd-bg dark:border-l dark:border-emd-accent/10 bg-clinical-bg border-l border-clinical-border">
      <p className="text-[10px] tracking-widest font-semibold dark:text-emd-accent text-clinical-accent">
        MUSCLE & ISSUES
      </p>

      {!muscle ? (
        <p className="text-[10px] leading-relaxed dark:text-emd-muted/60 text-clinical-muted/70">
          Click a muscle on the body to see its related issues from our database.
        </p>
      ) : (
        <>
          <div>
            <p className="text-[12px] font-semibold dark:text-emd-muted text-clinical-muted">{muscle.name}</p>
            <p className="text-[9px] dark:text-emd-muted/55 text-clinical-muted/55">{muscle.group}</p>
          </div>

          <p className="text-[9px] dark:text-emd-muted/60 text-clinical-muted/60">
            Tap an issue for detail.
          </p>

          <p className="text-[10px] tracking-widest font-semibold dark:text-emd-accent text-clinical-accent">
            PRIMARY ISSUES
          </p>
          <div className="flex flex-col gap-1.5">
            {primaryIssues.map(issue => (
              <button
                key={issue.id}
                onClick={() => onSelectIssue(issue.id)}
                className={`px-2.5 py-2 rounded-lg text-left text-[10px] border transition-colors
                  ${selectedIssueId === issue.id
                    ? 'dark:bg-emd-accent/15 dark:border-emd-accent dark:text-emd-accent bg-clinical-surface border-clinical-accent text-clinical-accent'
                    : 'dark:bg-emd-surface dark:border-emd-accent/15 dark:text-emd-muted border-clinical-border text-clinical-muted hover:dark:border-emd-accent hover:border-clinical-accent'}`}
              >
                <span className="flex items-center justify-between gap-1">{issue.name}<SourceBadge source={issue.sourceType} /></span>
              </button>
            ))}
          </div>

          {involvedIssues.length > 0 && (
            <>
              <p className="text-[10px] tracking-widest font-semibold dark:text-emd-accent text-clinical-accent">
                ALSO INVOLVED IN
              </p>
              <div className="flex flex-col gap-1.5">
                {involvedIssues.map(issue => (
                  <button
                    key={issue.id}
                    onClick={() => onSelectIssue(issue.id)}
                    className={`px-2.5 py-2 rounded-lg text-left text-[10px] border transition-colors
                      ${selectedIssueId === issue.id
                        ? 'dark:bg-emd-accent/15 dark:border-emd-accent dark:text-emd-accent bg-clinical-surface border-clinical-accent text-clinical-accent'
                        : 'dark:bg-emd-surface dark:border-emd-accent/15 dark:text-emd-muted border-clinical-border text-clinical-muted hover:dark:border-emd-accent hover:border-clinical-accent'}`}
                  >
                    <span className="flex items-center justify-between gap-1">{issue.name}<SourceBadge source={issue.sourceType} /></span>
                  </button>
                ))}
              </div>
            </>
          )}

          {relatedMuscles.length > 0 && (
            <>
              <p className="text-[10px] tracking-widest font-semibold dark:text-emd-accent text-clinical-accent">
                MAY SHARE THE CAUSE
              </p>
              <div className="flex flex-wrap gap-1.5">
                {relatedMuscles.map(m => (
                  <button key={m.id} onClick={() => onSelectMuscle(m.id)}
                    className="px-2 py-1 rounded-full text-[9px] border transition-colors
                      bg-amber-400/10 border-amber-500/40 text-amber-700 hover:border-amber-500
                      dark:bg-amber-400/10 dark:border-amber-400/40 dark:text-amber-400 dark:hover:border-amber-300">
                    {m.name}
                  </button>
                ))}
              </div>
            </>
          )}
        </>
      )}
    </div>
  )
}
