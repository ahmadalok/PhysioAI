// components/assessment/MuscleIssuesPanel.tsx
'use client'

import { useState } from 'react'
import { getMuscle, issuesForMuscle, issuesInvolvingMuscle, coOccurringMuscles, nervesForMuscle, musclesForNerve, issuesForNerve } from '@/lib/anatomy/db'
import { SourceBadge } from './SourceBadge'

interface MuscleIssuesPanelProps {
  muscleId: string | null
  selectedIssueId: string | null
  onSelectIssue: (issueId: string) => void
  onSelectMuscle: (id: string) => void
}

// Chevron used by the collapse/expand control; points toward where the panel
// will go when clicked.
function Chevron({ direction }: { direction: 'left' | 'right' }) {
  return (
    <svg viewBox="0 0 12 12" className="w-3 h-3" aria-hidden="true">
      <path
        d={direction === 'right' ? 'M4.5 2.5 8 6 4.5 9.5' : 'M7.5 2.5 4 6 7.5 9.5'}
        fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      />
    </svg>
  )
}

export function MuscleIssuesPanel({ muscleId, selectedIssueId, onSelectIssue, onSelectMuscle }: MuscleIssuesPanelProps) {
  const muscle = muscleId ? getMuscle(muscleId) : null
  const primaryIssues = muscleId ? issuesForMuscle(muscleId) : []
  const involvedIssues = muscleId ? issuesInvolvingMuscle(muscleId) : []
  const relatedMuscles = muscleId ? coOccurringMuscles(muscleId) : []
  const supplyNerves = muscleId ? nervesForMuscle(muscleId) : []

  // Render-phase previous-value pattern (no effect) — reset openNerveId when
  // muscleId changes, matching the pattern used in ConditionPicker.
  const [openNerveId, setOpenNerveId] = useState<string | null>(null)
  const [collapsed, setCollapsed] = useState(false)
  const [prevMuscleId, setPrevMuscleId] = useState(muscleId)
  if (prevMuscleId !== muscleId) {
    setPrevMuscleId(muscleId)
    setOpenNerveId(null)
  }

  const openNerve = openNerveId ? supplyNerves.find(n => n.id === openNerveId) ?? null : null
  const nerveOtherMuscles = openNerveId ? musclesForNerve(openNerveId).filter(m => m.id !== muscleId) : []
  const nerveIssues = openNerveId ? issuesForNerve(openNerveId) : []

  // Collapse only makes sense once a muscle is selected; the empty prompt is small.
  if (muscle && collapsed) {
    return (
      <button
        onClick={() => setCollapsed(false)}
        title="Show muscle and issues"
        aria-label="Show muscle and issues"
        aria-expanded={false}
        className="w-8 h-full py-3 flex flex-col items-center gap-2 transition-colors
          dark:bg-emd-bg dark:border-l dark:border-emd-accent/10 bg-clinical-bg border-l border-clinical-border
          hover:dark:bg-emd-surface hover:bg-clinical-surface dark:text-emd-accent text-clinical-accent"
      >
        <Chevron direction="right" />
        <span className="text-[9px] tracking-widest font-semibold [writing-mode:vertical-rl]">
          MUSCLE
        </span>
      </button>
    )
  }

  return (
    <div className="w-56 h-full p-4 flex flex-col gap-3 overflow-y-auto
      dark:bg-emd-bg dark:border-l dark:border-emd-accent/10 bg-clinical-bg border-l border-clinical-border">
      <div className="flex items-center justify-between">
        <p className="text-[10px] tracking-widest font-semibold dark:text-emd-accent text-clinical-accent">
          MUSCLE & ISSUES
        </p>
        {muscle && (
          <button
            onClick={() => setCollapsed(true)}
            title="Hide muscle and issues"
            aria-label="Hide muscle and issues"
            aria-expanded={true}
            className="flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[9px] font-medium transition-colors
              dark:text-emd-muted text-clinical-muted hover:dark:text-emd-accent hover:text-clinical-accent
              hover:dark:bg-emd-surface hover:bg-clinical-surface"
          >
            Hide <Chevron direction="left" />
          </button>
        )}
      </div>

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

          {supplyNerves.length > 0 && (
            <>
              <p className="text-[10px] tracking-widest font-semibold dark:text-emd-accent text-clinical-accent">
                SUPPLIED BY
              </p>
              <div className="flex flex-wrap gap-1.5">
                {supplyNerves.map(n => (
                  <button
                    key={n.id}
                    onClick={() => setOpenNerveId(prev => prev === n.id ? null : n.id)}
                    className="px-2 py-1 rounded-full text-[9px] border transition-colors
                      bg-violet-400/10 border-violet-500/40 text-violet-700 hover:border-violet-500
                      dark:bg-violet-400/10 dark:border-violet-400/40 dark:text-violet-400 dark:hover:border-violet-300"
                  >
                    {n.name}
                  </button>
                ))}
              </div>

              {openNerve && (
                <div className="rounded-lg border p-2 flex flex-col gap-1.5
                  dark:bg-emd-surface dark:border-emd-accent/15
                  bg-clinical-surface border-clinical-border">
                  <p className="text-[9px] dark:text-emd-muted/60 text-clinical-muted/60">{openNerve.origin}</p>
                  <p className="text-[10px] leading-relaxed dark:text-emd-muted/80 text-clinical-muted/80">{openNerve.whenIrritated}</p>

                  {nerveOtherMuscles.length > 0 && (
                    <>
                      <p className="text-[10px] tracking-widest font-semibold dark:text-emd-accent text-clinical-accent">
                        SUPPLIES
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {nerveOtherMuscles.map(m => (
                          <button
                            key={m.id}
                            onClick={() => onSelectMuscle(m.id)}
                            className="px-2 py-1 rounded-full text-[9px] border transition-colors
                              bg-amber-400/10 border-amber-500/40 text-amber-700 hover:border-amber-500
                              dark:bg-amber-400/10 dark:border-amber-400/40 dark:text-amber-400 dark:hover:border-amber-300"
                          >
                            {m.name}
                          </button>
                        ))}
                      </div>
                    </>
                  )}

                  {nerveIssues.length > 0 && (
                    <>
                      <p className="text-[10px] tracking-widest font-semibold dark:text-emd-accent text-clinical-accent">
                        CAN DRIVE
                      </p>
                      <div className="flex flex-col gap-1.5">
                        {nerveIssues.map(issue => (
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
                </div>
              )}
            </>
          )}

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
