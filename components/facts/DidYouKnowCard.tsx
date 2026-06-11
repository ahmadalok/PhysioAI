'use client'
import { useState, useEffect } from 'react'
import { factAt, factCount } from '@/lib/anatomy/facts'
import type { FactCategory } from '@/types'

// Stride must be coprime with the fact count (525 = 3 x 5^2 x 7) so the walk
// visits every fact before repeating; 16 shares no factor with 525.
const STRIDE = 16

const CATEGORY_LABELS: Record<FactCategory, string> = {
  muscle_science: 'Muscle science',
  exercise_physiology: 'Exercise physiology',
  strength_hypertrophy: 'Strength',
  cardio_endurance: 'Cardio',
  mobility_recovery: 'Recovery',
  nutrition: 'Nutrition',
  hydration_metabolism: 'Metabolism',
  anatomy_trivia: 'Anatomy',
}

interface DidYouKnowCardProps {
  className?: string
}

export function DidYouKnowCard({ className }: DidYouKnowCardProps) {
  // Initial index 0: server and first client render both show factAt(0) — hydration-safe.
  const [index, setIndex] = useState(0)

  // After mount, vary the starting fact without touching render phase.
  // setTimeout keeps setState inside a callback (not synchronously in the effect
  // body), which satisfies react-hooks/set-state-in-effect while still firing
  // immediately after mount on the client — hydration-safe.
  useEffect(() => {
    const id = setTimeout(() => {
      setIndex(Math.floor(Math.random() * factCount()))
    }, 0)
    return () => clearTimeout(id)
  }, [])

  // Auto-rotate every 25 seconds.
  useEffect(() => {
    const id = setInterval(() => setIndex(i => i + STRIDE), 25000)
    return () => clearInterval(id)
  }, [])

  const fact = factAt(index)

  return (
    <div
      className={[
        'rounded-xl border p-3',
        'dark:bg-emd-surface bg-clinical-surface',
        'dark:border-emd-accent/20 border-clinical-accent/20',
        className ?? '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {/* Header row */}
      <div className="flex items-center justify-between mb-1.5">
        <div className="flex items-center gap-1.5">
          <span className="dark:text-emd-accent text-clinical-accent">
            <svg
              viewBox="0 0 24 24"
              className="w-3.5 h-3.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path
                d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.6.6 1 1.4 1 2.5h6c0-1.1.4-1.9 1-2.5A6 6 0 0 0 12 3Z"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="text-[10px] tracking-widest font-semibold dark:text-emd-accent text-clinical-accent">
            DID YOU KNOW?
          </span>
        </div>

        <button
          type="button"
          onClick={() => setIndex(i => i + STRIDE)}
          aria-label="Show another fact"
          title="Show another fact"
          className="w-6 h-6 rounded-full flex items-center justify-center
            dark:text-emd-accent text-clinical-accent
            dark:hover:bg-emd-accent/15 hover:bg-clinical-accent/10
            transition-colors"
        >
          <svg
            viewBox="0 0 24 24"
            className="w-3 h-3"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path
              d="M21 12a9 9 0 1 1-2.6-6.4M21 3v6h-6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      {/* Fact text */}
      <p className="text-[11px] leading-relaxed dark:text-emd-muted/85 text-clinical-muted/85 mb-2">
        {fact.text}
      </p>

      {/* Category chip */}
      <span
        className="inline-block text-[8px] px-1.5 rounded-full border
          dark:border-emd-accent/30 border-clinical-accent/30
          dark:text-emd-accent/70 text-clinical-accent/70"
      >
        {CATEGORY_LABELS[fact.category]}
      </span>
    </div>
  )
}
