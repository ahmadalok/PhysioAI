'use client'
import { useEffect } from 'react'
import { getPractice } from '@/lib/anatomy/db'
import { FIGURES } from '@/components/practices/figures/index'

interface PracticeModalProps {
  practiceId: string
  onClose: () => void
}

export function PracticeModal({ practiceId, onClose }: PracticeModalProps) {
  const practice = getPractice(practiceId)

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  if (!practice) return null

  const Figure = FIGURES[practice.id]

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
      onClick={onClose}
    >
      <div
        className="relative max-w-md w-full mx-4 rounded-2xl p-5 flex flex-col gap-3
          dark:bg-emd-bg bg-clinical-bg border dark:border-emd-accent/20 border-clinical-border shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-4 text-xs dark:text-emd-muted text-clinical-muted hover:opacity-70"
        >
          ✕
        </button>

        {/* Figure — large and animating */}
        <div className="h-56 dark:text-emd-accent text-clinical-accent">
          {Figure ? <Figure playing className="w-full h-full" /> : null}
        </div>

        {/* Name + kind badge */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-sm font-semibold dark:text-emd-muted text-clinical-muted">
            {practice.name}
          </span>
          <span className="px-1.5 rounded-full text-[8px] border
            dark:border-emd-accent/30 dark:text-emd-accent/80 border-clinical-accent/30 text-clinical-accent/80">
            {practice.kind}
          </span>
        </div>

        {/* Dosage */}
        <p className="text-[11px] dark:text-emd-accent text-clinical-accent">
          {practice.dosage}
        </p>

        {/* Steps */}
        <ol className="list-decimal list-inside flex flex-col gap-1 text-[11px] leading-relaxed
          dark:text-emd-muted text-clinical-muted">
          {practice.steps.map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ol>

        {/* Tools */}
        {practice.tools.length > 0 && (
          <p className="text-[10px] dark:text-emd-muted/70 text-clinical-muted/70">
            Tools: {practice.tools.join(', ')}
          </p>
        )}

        {/* Cautions */}
        {practice.cautions.length > 0 && (
          <div>
            <p className="text-[9px] tracking-widest font-semibold text-amber-600/80">CAUTIONS</p>
            <ul className="list-disc list-inside text-[10px] text-amber-700/80">
              {practice.cautions.map((c, i) => <li key={i}>{c}</li>)}
            </ul>
          </div>
        )}
      </div>
    </div>
  )
}
