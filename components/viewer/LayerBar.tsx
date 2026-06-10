// components/viewer/LayerBar.tsx
'use client'

import type { LayerState, LayerName } from '@/types'
import { LAYER_ORDER } from '@/types'

const LAYER_LABELS: Record<LayerName, string> = {
  skin: 'Skin', muscles: 'Muscles', skeleton: 'Skeleton', nerves: 'Nerves',
}
const LAYER_SWATCH: Record<LayerName, string> = {
  skin: '#e8c49e', muscles: '#b82926', skeleton: '#eee6d2', nerves: '#f2d140',
}

interface LayerBarProps {
  layers: LayerState
  onToggleLayer: (name: LayerName) => void
}

// A compact horizontal toggle bar pinned over the top-left of the viewport,
// replacing the old full right-hand column.
export function LayerBar({ layers, onToggleLayer }: LayerBarProps) {
  return (
    <div className="absolute top-2 left-2 z-10 flex items-center gap-1 rounded-lg px-1.5 py-1
      backdrop-blur-sm dark:bg-emd-bg/70 bg-clinical-bg/70 border dark:border-emd-accent/15 border-clinical-border">
      {LAYER_ORDER.map((name) => (
        <button
          key={name}
          onClick={() => onToggleLayer(name)}
          aria-pressed={layers[name]}
          className={`flex items-center gap-1.5 rounded-md px-2 py-1 text-[10px] transition-colors
            ${layers[name]
              ? 'dark:bg-emd-accent/20 dark:text-emd-accent bg-clinical-surface text-clinical-accent'
              : 'dark:text-emd-muted/50 text-clinical-muted/50 hover:dark:text-emd-muted hover:text-clinical-muted'}`}
        >
          <span className="inline-block w-2 h-2 rounded-full ring-1 ring-black/10"
            style={{ backgroundColor: LAYER_SWATCH[name], opacity: layers[name] ? 1 : 0.35 }} />
          {LAYER_LABELS[name]}
        </button>
      ))}
    </div>
  )
}
