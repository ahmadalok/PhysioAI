'use client'
import type { BodyRegion } from '@/types'

const CONDITIONS: { label: string; region: BodyRegion; emoji: string }[] = [
  { label: 'Lower Back Pain', region: 'lower_back', emoji: '🔻' },
  { label: 'Knee Injury', region: 'knee', emoji: '🦵' },
  { label: 'Shoulder Pain', region: 'shoulder', emoji: '💪' },
  { label: 'Neck Stiffness', region: 'neck', emoji: '↕️' },
  { label: 'Hip Flexor', region: 'hip', emoji: '🏃' },
  { label: 'Sciatica', region: 'lower_back', emoji: '⚡' },
  { label: 'Core Strength', region: 'core', emoji: '🎯' },
  { label: 'Ankle Sprain', region: 'ankle', emoji: '🦶' },
  { label: 'Tennis Elbow', region: 'elbow', emoji: '🎾' },
  { label: 'Posture', region: 'upper_back', emoji: '🧍' },
]

interface QuickStartProps {
  onSelect: (region: BodyRegion) => void
}

export function QuickStart({ onSelect }: QuickStartProps) {
  return (
    <section className="px-6 py-8">
      <h2 className="text-xs tracking-widest font-semibold mb-4 dark:text-emd-accent text-clinical-accent">
        QUICK START — SELECT YOUR AREA
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
        {CONDITIONS.map(({ label, region, emoji }) => (
          <button
            key={label}
            onClick={() => onSelect(region)}
            className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-medium text-left transition-all
              dark:bg-emd-surface dark:border dark:border-emd-accent/20 dark:text-emd-muted dark:hover:border-emd-accent dark:hover:text-emd-accent
              bg-clinical-surface border border-clinical-border text-clinical-muted hover:border-clinical-accent hover:text-clinical-accent"
          >
            <span>{emoji}</span>
            <span>{label}</span>
          </button>
        ))}
      </div>
    </section>
  )
}
