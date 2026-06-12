'use client'

import { useState } from 'react'
import { getMuscle, triageRank } from '@/lib/anatomy/db'
import type { TriageAnswers, TriageSensation, TriageOnset, TriageAggravation } from '@/types'
import { SourceBadge } from './SourceBadge'

interface GuidedTriageProps {
  muscleId: string | null
  onSelectIssue: (issueId: string) => void
}

// Each question is a row of buttoned options. Picking one nudges the ranking;
// picking it again clears that answer.
const SENSATIONS: { value: TriageSensation; label: string }[] = [
  { value: 'aching', label: 'Aching / sore' },
  { value: 'sharp', label: 'Sharp / catching' },
  { value: 'burning', label: 'Burning / tingling' },
  { value: 'stiff', label: 'Stiff / tight' },
]
const ONSETS: { value: TriageOnset; label: string }[] = [
  { value: 'sudden', label: 'Suddenly' },
  { value: 'gradual', label: 'Gradually' },
]
const AGGRAVATIONS: { value: TriageAggravation; label: string }[] = [
  { value: 'movement', label: 'With movement / load' },
  { value: 'rest', label: 'At rest / night' },
]

// Body-first guided triage: the user taps where it hurts, then answers three
// quick questions that re-rank the likely conditions. All ranking is local
// (lib/anatomy/db), nothing leaves the browser.
export function GuidedTriage({ muscleId, onSelectIssue }: GuidedTriageProps) {
  const muscle = muscleId ? getMuscle(muscleId) : null
  const [answers, setAnswers] = useState<TriageAnswers>({})

  // A fresh tap is a fresh triage: clear prior answers when the muscle changes.
  const [prevMuscle, setPrevMuscle] = useState(muscleId)
  if (prevMuscle !== muscleId) {
    setPrevMuscle(muscleId)
    setAnswers({})
  }

  const toggle = <K extends keyof TriageAnswers>(key: K, value: TriageAnswers[K]) =>
    setAnswers(a => ({ ...a, [key]: a[key] === value ? null : value }))

  const ranked = muscleId ? triageRank(muscleId, answers, 5) : []
  const max = ranked[0]?.score ?? 1
  const answered = [answers.sensation, answers.onset, answers.aggravation].filter(Boolean).length

  return (
    <div className="w-full max-w-xl mx-auto mt-3 flex flex-col gap-3 px-4 text-left">
      <p className="text-[10px] tracking-widest font-semibold dark:text-emd-accent text-clinical-accent">
        GUIDED TRIAGE
      </p>

      {!muscle ? (
        <p className="text-[11px] leading-relaxed dark:text-emd-muted/70 text-clinical-muted/70">
          Tap the area that hurts on the body to begin — then answer a few quick questions and we
          will narrow down the likely causes.
        </p>
      ) : (
        <>
          <p className="text-[10px] dark:text-emd-muted/60 text-clinical-muted/60">
            Around <span className="font-semibold dark:text-emd-muted text-clinical-muted">{muscle.name}</span>. Answer what fits — each one sharpens the ranking.
          </p>

          <Question label="How does it feel?">
            {SENSATIONS.map(o => (
              <Choice key={o.value} active={answers.sensation === o.value} onClick={() => toggle('sensation', o.value)}>
                {o.label}
              </Choice>
            ))}
          </Question>

          <Question label="How did it start?">
            {ONSETS.map(o => (
              <Choice key={o.value} active={answers.onset === o.value} onClick={() => toggle('onset', o.value)}>
                {o.label}
              </Choice>
            ))}
          </Question>

          <Question label="When is it worse?">
            {AGGRAVATIONS.map(o => (
              <Choice key={o.value} active={answers.aggravation === o.value} onClick={() => toggle('aggravation', o.value)}>
                {o.label}
              </Choice>
            ))}
          </Question>

          <div className="flex flex-col gap-1.5 mt-1">
            <p className="text-[10px] dark:text-emd-muted/60 text-clinical-muted/60">
              {answered === 0 ? 'Most likely first — tap one for detail:' : 'Refined for your answers — tap one for detail:'}
            </p>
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
                <span className="shrink-0 w-12 h-1.5 rounded-full overflow-hidden dark:bg-emd-accent/10 bg-clinical-border/60" aria-hidden="true">
                  <span className="block h-full rounded-full transition-all dark:bg-emd-accent bg-clinical-accent"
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

function Question({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <p className="text-[10px] font-semibold dark:text-emd-muted/80 text-clinical-muted/80">{label}</p>
      <div className="flex flex-wrap gap-1.5">{children}</div>
    </div>
  )
}

function Choice({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={`px-2.5 py-1 rounded-full text-[10px] border transition-colors
        ${active
          ? 'bg-clinical-accent border-clinical-accent text-white dark:bg-emd-accent dark:border-emd-accent dark:text-emd-bg'
          : 'dark:bg-emd-surface dark:border-emd-accent/20 dark:text-emd-muted dark:hover:border-emd-accent bg-white border-clinical-border text-clinical-muted hover:border-clinical-accent'}`}
    >
      {children}
    </button>
  )
}
