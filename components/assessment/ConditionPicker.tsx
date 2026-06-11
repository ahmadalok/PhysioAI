'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { GoalSelector } from './GoalSelector'
import { DidYouKnowCard } from '@/components/facts/DidYouKnowCard'
import { AiIssueSearch } from './AiIssueSearch'
import { AI_SEARCH_ENABLED } from '@/lib/featureFlags'
import type { BodyRegion, Goal } from '@/types'

const REGION_CONDITIONS: Record<string, string[]> = {
  lower_back: ['Muscle strain', 'Herniated disc', 'Sciatica', 'Stiffness / mobility', 'Strengthen core', 'Return to sport'],
  knee: ['Patellofemoral pain', 'ACL rehab', 'IT band syndrome', 'Patellar tendinopathy', 'General strengthening', 'Return to sport'],
  shoulder: ['Rotator cuff strain', 'Shoulder impingement', 'Frozen shoulder', 'Instability', 'Posture', 'Return to sport'],
  neck: ['Muscle strain', 'Stiffness', 'Nerve pain / radiculopathy', 'Posture', 'Strengthen'],
  hip: ['Hip flexor tightness', 'Bursitis', 'Glute weakness', 'Strengthen', 'Mobility'],
  core: ['Core strengthening', 'Diastasis recti', 'Back support', 'Athletic performance'],
  upper_back: ['Upper trap tension', 'Rhomboid strain', 'Posture', 'Scapular stability'],
  ankle: ['Sprain rehab', 'Chronic instability', 'Achilles tendinopathy', 'Strengthen'],
  elbow: ['Tennis elbow', "Golfer's elbow", 'Tendinopathy', 'Strengthen'],
  wrist: ['Wrist sprain', 'Carpal tunnel', 'Strengthen'],
  chest: ['Pec strain', 'Posture / rounded shoulders', 'Strengthen'],
}

const REGION_LABELS: Record<string, string> = {
  lower_back: 'Lower Back', upper_back: 'Upper Back', neck: 'Neck',
  shoulder: 'Shoulder', knee: 'Knee', hip: 'Hip', ankle: 'Ankle',
  elbow: 'Elbow', wrist: 'Wrist', chest: 'Chest', core: 'Core',
}

const POPULAR: { label: string; region: BodyRegion }[] = [
  { label: 'Lower Back', region: 'lower_back' },
  { label: 'Knee', region: 'knee' },
  { label: 'Shoulder', region: 'shoulder' },
  { label: 'Neck', region: 'neck' },
]

interface ConditionPickerProps {
  region: BodyRegion | null
  seedDescription?: string
  onClose: () => void
  onPickRegion?: (region: BodyRegion) => void
  onSeedDescription?: (text: string) => void
}

// Tiny numbered progress dot used by the two-step header in the active state.
function StepDot({ n, label, state }: { n: string; label: string; state: 'done' | 'active' | 'todo' }) {
  return (
    <div className="flex items-center gap-1.5">
      <span className={`w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-bold border transition-colors
        ${state === 'done'
          ? 'bg-clinical-accent border-clinical-accent text-white dark:bg-emd-accent dark:border-emd-accent dark:text-emd-bg'
          : state === 'active'
            ? 'border-clinical-accent text-clinical-accent dark:border-emd-accent dark:text-emd-accent'
            : 'border-clinical-border text-clinical-muted/50 dark:border-emd-accent/20 dark:text-emd-muted/40'}`}>
        {state === 'done' ? (
          <svg viewBox="0 0 12 12" className="w-2.5 h-2.5" aria-hidden="true">
            <path d="M2 6.5 5 9.5 10 3" fill="none" stroke="currentColor" strokeWidth="2.5"
              strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ) : n}
      </span>
      <span className={`text-[9px] font-semibold tracking-wide
        ${state === 'todo' ? 'text-clinical-muted/50 dark:text-emd-muted/40' : 'text-clinical-accent dark:text-emd-accent'}`}>
        {label}
      </span>
    </div>
  )
}

export function ConditionPicker({ region, seedDescription, onClose, onPickRegion, onSeedDescription }: ConditionPickerProps) {
  const router = useRouter()
  const [selectedCondition, setSelectedCondition] = useState<string | null>(null)
  const [freeText, setFreeText] = useState('')
  const [goal, setGoal] = useState<Goal | null>(null)
  const [isPending, setIsPending] = useState(false)

  // Reset the form whenever the selected region or the Gemini seed changes.
  // React's render-phase "store the previous value" pattern (no effect): when the
  // inputs differ from the last render, adjust state directly during render.
  const syncKey = `${region ?? ''}|${seedDescription ?? ''}`
  const [prevSyncKey, setPrevSyncKey] = useState(syncKey)
  if (prevSyncKey !== syncKey) {
    setPrevSyncKey(syncKey)
    setSelectedCondition(null)
    setFreeText(seedDescription ?? '')
    setGoal(null)
  }

  const conditions = region ? (REGION_CONDITIONS[region] ?? []) : []
  const hasCondition = selectedCondition !== null || freeText.trim().length > 0
  const canGenerate = goal !== null && hasCondition

  const handleGenerate = async () => {
    if (!region || !goal) return
    const stored = localStorage.getItem('physioai-guest-token')
    const guestToken = stored ?? (() => {
      const t = crypto.randomUUID()
      localStorage.setItem('physioai-guest-token', t)
      return t
    })()
    setIsPending(true)
    try {
      const res = await fetch('/api/generate-program', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ region, condition: selectedCondition, description: freeText || null, goal, guest_token: guestToken }),
      })
      if (!res.ok) throw new Error('Failed to generate program')
      const data = await res.json()
      if (data.id) router.push(`/program/${data.id}`)
    } catch {
      // show error to user
      alert('Something went wrong. Please try again.')
    } finally {
      setIsPending(false)
    }
  }

  // The Gemini symptom search lives in the left panel and can be turned off in
  // one place via the AI_SEARCH_ENABLED flag. It needs both callbacks to act on
  // a result, so it only renders when the parent wires them up.
  const aiSearch = AI_SEARCH_ENABLED && onPickRegion && onSeedDescription
    ? <AiIssueSearch onPickRegion={onPickRegion} onSeedDescription={onSeedDescription} />
    : null

  if (!region) {
    const steps = [
      { n: '1', t: 'Pick an area', d: 'Click a muscle on the 3D body, or start from a popular area below.' },
      { n: '2', t: 'Choose a goal', d: 'Recover, strengthen, return to sport, or improve mobility.' },
      { n: '3', t: 'Get your plan', d: 'An evidence-based 4-week program, generated in seconds.' },
    ]
    return (
      <div className="w-60 h-full p-4 flex flex-col gap-5 overflow-y-auto dark:bg-emd-bg dark:border-r dark:border-emd-accent/10 bg-clinical-bg border-r border-clinical-border">
        <div>
          <p className="text-[12px] font-semibold dark:text-emd-accent text-clinical-accent">
            Personalised physiotherapy
          </p>
          <p className="text-[10px] mt-1 leading-relaxed dark:text-emd-muted/70 text-clinical-muted/70">
            Find the source of your pain and get a guided rehab program built around it.
          </p>
        </div>

        {aiSearch}

        <div className="flex flex-col gap-0">
          <p className="text-[9px] tracking-widest font-semibold mb-3 dark:text-emd-muted/50 text-clinical-muted/50">
            HOW IT WORKS
          </p>
          {steps.map((s, i) => (
            <div key={s.n} className="flex gap-2.5">
              {/* Numbered dot plus the connecting line down to the next step. */}
              <div className="flex flex-col items-center">
                <div className="shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold
                  dark:bg-emd-accent/15 dark:text-emd-accent bg-clinical-surface text-clinical-accent">
                  {s.n}
                </div>
                {i < steps.length - 1 && (
                  <div className="w-px flex-1 min-h-3 my-0.5 dark:bg-emd-accent/20 bg-clinical-border" />
                )}
              </div>
              <div className={i < steps.length - 1 ? 'pb-3' : ''}>
                <p className="text-[10px] font-semibold dark:text-emd-muted text-clinical-muted">{s.t}</p>
                <p className="text-[9px] leading-snug dark:text-emd-muted/55 text-clinical-muted/55">{s.d}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-2">
          <p className="text-[9px] tracking-widest font-semibold dark:text-emd-muted/50 text-clinical-muted/50">
            POPULAR AREAS
          </p>
          <div className="flex flex-wrap gap-1.5">
            {POPULAR.map(p => (
              <button
                key={p.region}
                onClick={() => onPickRegion?.(p.region)}
                className="px-2.5 py-1.5 rounded-full text-[10px] border transition-colors
                  dark:bg-emd-surface dark:border-emd-accent/15 dark:text-emd-muted dark:hover:border-emd-accent
                  bg-clinical-surface border-clinical-border text-clinical-muted hover:border-clinical-accent hover:text-clinical-accent">
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <DidYouKnowCard className="mt-2" />
        <p className="mt-auto text-[9px] text-center leading-snug dark:text-emd-muted/40 text-clinical-muted/40">
          Hold the body to rotate · drag the background to move it · scroll to zoom at your pointer · click a muscle to start
        </p>
      </div>
    )
  }

  return (
    <div className="w-60 h-full p-4 flex flex-col gap-4 overflow-y-auto dark:bg-emd-bg dark:border-r dark:border-emd-accent/10 bg-clinical-bg border-r border-clinical-border">
      <div className="flex items-center justify-between">
        <p className="text-[11px] tracking-widest font-semibold dark:text-emd-accent text-clinical-accent">
          {REGION_LABELS[region] ?? region.toUpperCase()}
        </p>
        <button onClick={onClose} className="text-xs dark:text-emd-muted text-clinical-muted hover:opacity-70">✕</button>
      </div>

      <p className="-mt-2 text-[9px] dark:text-emd-muted/60 text-clinical-muted/60">
        Select what fits, or describe it in your own words below.
      </p>

      {aiSearch}

      {/* Two-step progress: where am I in the flow? */}
      <div className="flex items-center gap-3 pb-3 border-b dark:border-emd-accent/10 border-clinical-border">
        <StepDot n="1" label="Condition" state={hasCondition ? 'done' : 'active'} />
        <div className="flex-1 h-px dark:bg-emd-accent/15 bg-clinical-border" />
        <StepDot n="2" label="Goal" state={goal ? 'done' : hasCondition ? 'active' : 'todo'} />
      </div>

      <div className="flex flex-col gap-2">
        <p className="text-[9px] tracking-widest font-semibold dark:text-emd-muted/50 text-clinical-muted/50">
          WHAT IS BOTHERING YOU?
        </p>
        <div className="flex flex-wrap gap-1.5">
          {conditions.map(c => (
            <button
              key={c}
              onClick={() => { setSelectedCondition(c); setFreeText('') }}
              className={`px-2.5 py-1.5 rounded-full text-[10px] border transition-colors
                ${selectedCondition === c
                  ? 'bg-clinical-accent border-clinical-accent text-white dark:bg-emd-accent dark:border-emd-accent dark:text-emd-bg font-medium'
                  : 'dark:bg-emd-surface dark:border-emd-accent/15 dark:text-emd-muted dark:hover:border-emd-accent border-clinical-border text-clinical-muted hover:border-clinical-accent'
                }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <p className="text-[9px] tracking-widest font-semibold dark:text-emd-muted/50 text-clinical-muted/50">
          DESCRIBE IT INSTEAD
        </p>
        <textarea
          rows={3}
          value={freeText}
          onChange={e => { setFreeText(e.target.value); setSelectedCondition(null) }}
          placeholder="e.g. sharp pain when sitting for long periods..."
          className="w-full text-[10px] p-2 rounded-lg resize-none border outline-none transition-colors
            dark:bg-emd-surface dark:border-emd-accent/20 dark:text-emd-muted dark:placeholder-emd-accent/20 dark:focus:border-emd-accent
            bg-clinical-surface border-clinical-border text-clinical-muted placeholder-clinical-muted/40 focus:border-clinical-accent"
        />
      </div>

      <GoalSelector value={goal} onChange={setGoal} />

      <DidYouKnowCard />
      <div className="mt-auto flex flex-col gap-1.5">
        <button
          disabled={!canGenerate || isPending}
          onClick={handleGenerate}
          className="py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all bg-gradient-to-r from-[#16a34a] to-[#15803d] text-white shadow-[0_3px_14px_rgba(22,163,74,0.3)] disabled:opacity-30 disabled:cursor-not-allowed hover:shadow-[0_4px_18px_rgba(22,163,74,0.45)]"
        >
          {isPending ? 'Generating…' : 'Generate Program →'}
        </button>
        {!canGenerate && (
          <p className="text-[9px] text-center dark:text-emd-muted/40 text-clinical-muted/45">
            {hasCondition ? 'Choose a goal to continue' : 'Pick a condition or describe it, then choose a goal'}
          </p>
        )}
      </div>
    </div>
  )
}
