'use client'
import { useState } from 'react'
import { getIssue, practicesForIssue } from '@/lib/anatomy/db'
import { FIGURES } from '@/components/practices/figures/index'
import { PracticeModal } from '@/components/practices/PracticeModal'

interface PracticesPanelProps {
  issueId: string | null
  onSelectMuscle: (id: string) => void
}

export function PracticesPanel({ issueId, onSelectMuscle }: PracticesPanelProps) {
  const [openId, setOpenId] = useState<string | null>(null)

  const issue = issueId ? getIssue(issueId) : null
  const practices = issueId ? practicesForIssue(issueId) : []

  if (!issue || practices.length === 0) return null

  return (
    <div className="w-60 h-full p-4 flex flex-col gap-3 overflow-y-auto
      dark:bg-emd-bg dark:border-l dark:border-emd-accent/10 bg-clinical-bg border-l border-clinical-border">

      <p className="text-[10px] tracking-widest font-semibold dark:text-emd-accent text-clinical-accent">
        PRACTICES
      </p>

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
