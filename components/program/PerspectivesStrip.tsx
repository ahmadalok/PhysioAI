'use client'
import { useState } from 'react'
import type { Perspective } from '@/types'

interface PerspectivesStripProps { perspectives: Perspective[] }

export function PerspectivesStrip({ perspectives }: PerspectivesStripProps) {
  const [active, setActive] = useState(0)
  return (
    <div className="mb-6">
      <div className="flex gap-2 flex-wrap mb-3">
        {perspectives.map((p, i) => (
          <button key={p.lens} onClick={() => setActive(i)}
            className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors
              ${active === i
                ? 'dark:bg-emd-accent/20 dark:border-emd-accent dark:text-emd-accent bg-clinical-surface border-clinical-accent text-clinical-accent'
                : 'dark:border-emd-accent/20 dark:text-emd-muted border-clinical-border text-clinical-muted'}`}>
            {p.lens}
          </button>
        ))}
      </div>
      <div className="px-4 py-3 rounded-xl text-sm leading-relaxed dark:bg-emd-surface dark:border dark:border-emd-accent/15 dark:text-emd-muted bg-clinical-surface border border-clinical-border text-clinical-muted">
        {perspectives[active]?.approach}
      </div>
    </div>
  )
}
