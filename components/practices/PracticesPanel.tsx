'use client'
import { useState } from 'react'
import { getIssue, practicesForIssue } from '@/lib/anatomy/db'
import { FIGURES } from '@/components/practices/figures/index'
import { PracticeModal } from '@/components/practices/PracticeModal'

interface PracticesPanelProps {
  issueId: string | null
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

export function PracticesPanel({ issueId, onSelectMuscle }: PracticesPanelProps) {
  const [openId, setOpenId] = useState<string | null>(null)
  const [collapsed, setCollapsed] = useState(false)

  const issue = issueId ? getIssue(issueId) : null
  const practices = issueId ? practicesForIssue(issueId) : []

  if (!issue || practices.length === 0) return null

  if (collapsed) {
    return (
      <button
        onClick={() => setCollapsed(false)}
        title="Show practices"
        aria-label="Show practices"
        aria-expanded={false}
        className="w-8 h-full py-3 flex flex-col items-center gap-2 transition-colors
          dark:bg-emd-bg dark:border-l dark:border-emd-accent/10 bg-clinical-bg border-l border-clinical-border
          hover:dark:bg-emd-surface hover:bg-clinical-surface dark:text-emd-accent text-clinical-accent"
      >
        <Chevron direction="left" />
        <span className="text-[9px] tracking-widest font-semibold [writing-mode:vertical-rl]">
          PRACTICES
        </span>
      </button>
    )
  }

  return (
    <div className="w-60 h-full p-4 flex flex-col gap-3 overflow-y-auto
      dark:bg-emd-bg dark:border-l dark:border-emd-accent/10 bg-clinical-bg border-l border-clinical-border">

      <div className="flex items-center justify-between">
        <p className="text-[10px] tracking-widest font-semibold dark:text-emd-accent text-clinical-accent">
          PRACTICES
        </p>
        <button
          onClick={() => setCollapsed(true)}
          title="Hide practices"
          aria-label="Hide practices"
          aria-expanded={true}
          className="flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[9px] font-medium transition-colors
            dark:text-emd-muted text-clinical-muted hover:dark:text-emd-accent hover:text-clinical-accent
            hover:dark:bg-emd-surface hover:bg-clinical-surface"
        >
          Hide <Chevron direction="right" />
        </button>
      </div>

      <div>
        <p className="text-[12px] font-semibold dark:text-emd-muted text-clinical-muted">
          {issue.name}
        </p>
        <p className="text-[9px] dark:text-emd-muted/55 text-clinical-muted/55">
          Tap a card to see the movement:
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {practices.map(p => {
          const Figure = FIGURES[p.id]
          return (
            <button
              key={p.id}
              onClick={() => setOpenId(p.id)}
              className="flex flex-col items-stretch gap-1 rounded-lg border p-1.5 text-left transition-colors
                dark:bg-emd-surface dark:border-emd-accent/15 hover:dark:border-emd-accent
                bg-white border-clinical-border hover:border-clinical-accent"
            >
              <div className="h-16 dark:text-emd-accent text-clinical-accent">
                {Figure ? <Figure className="w-full h-full" /> : null}
              </div>
              <span className="text-[9px] leading-tight dark:text-emd-muted text-clinical-muted line-clamp-2">
                {p.name}
              </span>
              <span className="self-start px-1.5 rounded-full text-[8px] border
                dark:border-emd-accent/30 dark:text-emd-accent/80 border-clinical-accent/30 text-clinical-accent/80">
                {p.kind}
              </span>
              {p.tools.length > 0 && (
                <span className="text-[8px] dark:text-emd-muted/50 text-clinical-muted/50">
                  {p.tools.join(', ')}
                </span>
              )}
            </button>
          )
        })}
      </div>

      <p className="mt-auto text-[8px] dark:text-emd-muted/50 text-clinical-muted/50">
        General guidance, not a personal prescription - stop on sharp pain.
      </p>

      {openId && (
        <PracticeModal practiceId={openId} onClose={() => setOpenId(null)} onSelectMuscle={onSelectMuscle} />
      )}
    </div>
  )
}
