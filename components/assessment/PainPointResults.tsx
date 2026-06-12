'use client'

import { getMuscle, rankIssuesForMuscle } from '@/lib/anatomy/db'
import { SourceBadge } from './SourceBadge'

interface PainPointResultsProps {
  muscleId: string | null
  onSelectIssue: (issueId: string) => void
}

// Pain-point mode output: tap a spot on the body and this ranks the issues most
// likely to be behind it (the tapped muscle's own problems first, then the ones
// it is involved in, then its neighbours'). Shown in the centre column.
export function PainPointResults({ muscleId, onSelectIssue }: PainPointResultsProps) {
  const muscle = muscleId ? getMuscle(muscleId) : null
  const ranked = muscleId ? rankIssuesForMuscle(muscleId) : []
  const max = ranked[0]?.score ?? 1

  return (
    <div className="w-full max-w-xl mx-auto mt-3 flex flex-col gap-2 px-4 text-left">
      <p className="text-[10px] tracking-widest font-semibold dark:text-emd-accent text-clinical-accent">
        WHERE DOES IT HURT?
      </p>

      {!muscle ? (
        <p className="text-[11px] leading-relaxed dark:text-emd-muted/70 text-clinical-muted/70">
          Tap the spot on the body that hurts — we will rank the conditions most likely to be behind it.
        </p>
      ) : (
        <>
          <p className="text-[10px] dark:text-emd-muted/60 text-clinical-muted/60">
            Around <span className="font-semibold dark:text-emd-muted text-clinical-muted">{muscle.name}</span> — most likely first, tap one for detail:
          </p>
          <div className="flex flex-col gap-1.5">
            {ranked.map((r, idx) => (
              <button
                key={r.issue.id}
                onClick={() => onSelectIssue(r.issue.id)}
                className="group flex items-center gap-2 px-2.5 py-2 rounded-lg text-left border transition-colors
                  dark:bg-emd-surface dark:border-emd-accent/15 dark:text-emd-muted hover:dark:border-emd-accent
                  bg-white border-clinical-border text-clinical-muted hover:border-clinical-accent"
              >
                <span className="shrink-0 w-4 text-[10px] font-bold tabular-nums dark:text-emd-accent/70 text-clinical-accent/70">
                  {idx + 1}
                </span>
                <span className="flex-1 min-w-0 text-[11px] truncate">{r.issue.name}</span>
                {/* relevance bar, scaled to the strongest match */}
                <span className="shrink-0 w-12 h-1.5 rounded-full overflow-hidden dark:bg-emd-accent/10 bg-clinical-border/60" aria-hidden="true">
                  <span className="block h-full rounded-full dark:bg-emd-accent bg-clinical-accent"
                    style={{ width: `${Math.round((r.score / max) * 100)}%` }} />
                </span>
                <SourceBadge source={r.issue.sourceType} />
              </button>
            ))}
          </div>
          <p className="text-[8px] dark:text-emd-muted/45 text-clinical-muted/45">
            A best-guess ranking from our database, not a diagnosis.
          </p>
        </>
      )}
    </div>
  )
}
