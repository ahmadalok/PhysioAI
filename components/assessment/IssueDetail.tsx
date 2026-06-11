// components/assessment/IssueDetail.tsx
'use client'

import { getIssue, getMuscle, nervesForIssue } from '@/lib/anatomy/db'
import { SourceBadge } from './SourceBadge'

interface IssueDetailProps {
  issueId: string | null
  onSelectIssue: (issueId: string) => void
  onSelectMuscle: (muscleId: string) => void
  onInvestigate: (seedText: string) => void
}

// Shown under the center search box once an issue is picked (from the right panel
// or the local search). Renders detail + related-issue/muscle buttons, and an
// "Investigate" button that pre-fills the LEFT Gemini box (never auto-runs).
export function IssueDetail({ issueId, onSelectIssue, onSelectMuscle, onInvestigate }: IssueDetailProps) {
  const issue = issueId ? getIssue(issueId) : null
  if (!issue) return null

  return (
    <div className="w-full max-w-xl mx-auto mt-3 flex flex-col gap-2 px-4 text-left">
      <div className="flex items-center justify-between gap-2">
        <span className="flex items-center gap-1.5">
          <p className="text-[12px] font-semibold dark:text-emd-accent text-clinical-accent">{issue.name}</p>
          <SourceBadge source={issue.sourceType} />
        </span>
        <button
          onClick={() => onInvestigate(issue.name)}
          className="shrink-0 px-3 py-1 rounded-full text-[10px] font-semibold border transition-all
            dark:border-emd-accent/40 dark:text-emd-accent dark:hover:bg-emd-accent/15
            border-clinical-accent/40 text-clinical-accent hover:bg-clinical-accent/10"
        >
          Investigate with AI →
        </button>
      </div>

      <p className="text-[11px] leading-relaxed dark:text-emd-muted/80 text-clinical-muted/80">{issue.summary}</p>

      <div>
        <p className="text-[9px] tracking-widest font-semibold dark:text-emd-muted/50 text-clinical-muted/50">HOW IT DEVELOPS</p>
        <p className="text-[11px] leading-relaxed dark:text-emd-muted/80 text-clinical-muted/80">{issue.mechanism}</p>
      </div>

      {issue.aggravators.length > 0 && (
        <div>
          <p className="text-[9px] tracking-widest font-semibold dark:text-emd-muted/50 text-clinical-muted/50">WHAT MAKES IT WORSE</p>
          <ul className="list-disc list-inside text-[10px] dark:text-emd-muted/70 text-clinical-muted/70">
            {issue.aggravators.map(a => <li key={a}>{a}</li>)}
          </ul>
        </div>
      )}

      {issue.whatHelps.length > 0 && (
        <div>
          <p className="text-[9px] tracking-widest font-semibold dark:text-emd-muted/50 text-clinical-muted/50">WHAT TYPICALLY HELPS</p>
          <ul className="list-disc list-inside text-[10px] dark:text-emd-muted/70 text-clinical-muted/70">
            {issue.whatHelps.map(h => <li key={h}>{h}</li>)}
          </ul>
        </div>
      )}

      {(() => {
        const nerves = nervesForIssue(issue.id)
        if (nerves.length === 0) return null
        return (
          <div className="flex flex-col gap-1.5">
            <p className="text-[9px] tracking-widest font-semibold text-violet-700 dark:text-violet-400">POSSIBLE NERVE INVOLVEMENT</p>
            {nerves.map(n => (
              <div key={n.id}>
                <p className="text-[11px] font-semibold text-violet-700 dark:text-violet-400">{n.name}</p>
                <p className="text-[10px] leading-relaxed dark:text-emd-muted/80 text-clinical-muted/80">{n.whenIrritated}</p>
              </div>
            ))}
          </div>
        )
      })()}

      <div>
        <p className="text-[9px] tracking-widest font-semibold dark:text-emd-muted/50 text-clinical-muted/50">RECOVERY OUTLOOK</p>
        <p className="text-[11px] leading-relaxed dark:text-emd-muted/80 text-clinical-muted/80">{issue.recoveryOutlook}</p>
      </div>

      {issue.commonCauses.length > 0 && (
        <div>
          <p className="text-[9px] tracking-widest font-semibold dark:text-emd-muted/50 text-clinical-muted/50">COMMON CAUSES</p>
          <ul className="list-disc list-inside text-[10px] dark:text-emd-muted/70 text-clinical-muted/70">
            {issue.commonCauses.map(c => <li key={c}>{c}</li>)}
          </ul>
        </div>
      )}

      {issue.redFlags.length > 0 && (
        <div>
          <p className="text-[9px] tracking-widest font-semibold text-amber-600/80">RED FLAGS — SEE A CLINICIAN</p>
          <ul className="list-disc list-inside text-[10px] text-amber-700/80">
            {issue.redFlags.map(f => <li key={f}>{f}</li>)}
          </ul>
        </div>
      )}

      {issue.relatedIssues.length > 0 && (
        <div className="flex flex-col gap-1">
          <p className="text-[9px] tracking-widest font-semibold dark:text-emd-muted/50 text-clinical-muted/50">RELATED ISSUES</p>
          <div className="flex flex-wrap gap-1.5">
            {issue.relatedIssues.map(id => {
              const r = getIssue(id)
              if (!r) return null
              return (
                <button key={id} onClick={() => onSelectIssue(id)}
                  className="px-2.5 py-1 rounded-full text-[10px] border transition-all
                    dark:bg-emd-surface dark:border-emd-accent/25 dark:text-emd-muted dark:hover:border-emd-accent
                    bg-white border-clinical-border text-clinical-muted hover:border-clinical-accent">
                  {r.name}
                </button>
              )
            })}
          </div>
        </div>
      )}

      {issue.relatedMuscles.length > 0 && (
        <div className="flex flex-col gap-1">
          <p className="text-[9px] tracking-widest font-semibold dark:text-emd-muted/50 text-clinical-muted/50">RELATED MUSCLES</p>
          <div className="flex flex-wrap gap-1.5">
            {issue.relatedMuscles.map(id => {
              const m = getMuscle(id)
              if (!m) return null
              return (
                <button key={id} onClick={() => onSelectMuscle(id)}
                  className="px-2.5 py-1 rounded-full text-[10px] border transition-all
                    dark:bg-emd-surface dark:border-emd-accent/25 dark:text-emd-muted dark:hover:border-emd-accent
                    bg-white border-clinical-border text-clinical-muted hover:border-clinical-accent">
                  {m.name}
                </button>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
