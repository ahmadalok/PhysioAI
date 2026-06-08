'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { GoalSelector } from './GoalSelector'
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

interface ConditionPickerProps {
  region: BodyRegion | null
  onClose: () => void
}

export function ConditionPicker({ region, onClose }: ConditionPickerProps) {
  const router = useRouter()
  const [selectedCondition, setSelectedCondition] = useState<string | null>(null)
  const [freeText, setFreeText] = useState('')
  const [goal, setGoal] = useState<Goal | null>(null)
  const [isPending, setIsPending] = useState(false)

  useEffect(() => {
    setSelectedCondition(null)
    setFreeText('')
    setGoal(null)
  }, [region])

  const conditions = region ? (REGION_CONDITIONS[region] ?? []) : []
  const canGenerate = goal !== null && (selectedCondition !== null || freeText.trim().length > 0)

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

  if (!region) {
    return (
      <div className="w-52 h-full p-5 flex items-center justify-center dark:bg-emd-bg dark:border-l dark:border-emd-accent/10 bg-clinical-bg border-l border-clinical-border">
        <p className="text-xs text-center dark:text-emd-muted/50 text-clinical-muted/50">
          Click any area on the body to begin
        </p>
      </div>
    )
  }

  return (
    <div className="w-52 h-full p-4 flex flex-col gap-4 overflow-y-auto dark:bg-emd-bg dark:border-l dark:border-emd-accent/10 bg-clinical-bg border-l border-clinical-border">
      <div className="flex items-center justify-between">
        <p className="text-[10px] tracking-widest font-semibold dark:text-emd-accent text-clinical-accent">
          {REGION_LABELS[region] ?? region.toUpperCase()}
        </p>
        <button onClick={onClose} className="text-xs dark:text-emd-muted text-clinical-muted hover:opacity-70">✕</button>
      </div>

      <p className="text-[9px] dark:text-emd-muted/60 text-clinical-muted/60">Select condition or goal</p>

      <div className="flex flex-col gap-1.5">
        {conditions.map(c => (
          <button
            key={c}
            onClick={() => { setSelectedCondition(c); setFreeText('') }}
            className={`px-2.5 py-2 rounded-lg text-left text-[10px] border transition-colors
              ${selectedCondition === c
                ? 'dark:bg-emd-accent/15 dark:border-emd-accent dark:text-emd-accent bg-clinical-surface border-clinical-accent text-clinical-accent'
                : 'dark:bg-emd-surface dark:border-emd-accent/15 dark:text-emd-muted border-clinical-border text-clinical-muted'
              }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="border-t dark:border-emd-accent/10 border-clinical-border pt-3">
        <p className="text-[9px] dark:text-emd-muted/60 text-clinical-muted/60 mb-1.5">
          None of these match? Describe your situation:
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

      <button
        disabled={!canGenerate || isPending}
        onClick={handleGenerate}
        className="mt-auto py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all bg-gradient-to-r from-[#16a34a] to-[#15803d] text-white shadow-[0_3px_14px_rgba(22,163,74,0.3)] disabled:opacity-30 disabled:cursor-not-allowed hover:shadow-[0_4px_18px_rgba(22,163,74,0.45)]"
      >
        {isPending ? 'Generating…' : 'Generate Program →'}
      </button>
    </div>
  )
}
