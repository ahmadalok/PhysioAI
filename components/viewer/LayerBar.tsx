// components/viewer/LayerBar.tsx
'use client'

import type { LayerState, LayerName, DepthState, MuscleDepth } from '@/types'
import { LAYER_ORDER, DEPTH_ORDER } from '@/types'

const LAYER_LABELS: Record<LayerName, string> = {
  muscles: 'Muscles', skeleton: 'Skeleton', nerves: 'Nerves',
}
const LAYER_SWATCH: Record<LayerName, string> = {
  muscles: '#b82926', skeleton: '#eee6d2', nerves: '#f2d140',
}
const DEPTH_LABELS: Record<MuscleDepth, string> = {
  superficial: 'Superficial', intermediate: 'Intermediate', deep: 'Deep',
}

interface LayerBarProps {
  layers: LayerState
  onToggleLayer: (name: LayerName) => void
  depth: DepthState
  onToggleDepth: (level: MuscleDepth) => void
}

// A compact horizontal toggle bar pinned over the top-left of the viewport.
// Left cluster toggles anatomical systems; the right cluster peels muscle depth
// bands and is disabled when the Muscles layer is off (depth is meaningless then).
export function LayerBar({ layers, onToggleLayer, depth, onToggleDepth }: LayerBarProps) {
  const depthDisabled = !layers.muscles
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

      {/* Separator between system toggles and depth peel toggles. */}
      <span className="mx-0.5 h-4 w-px dark:bg-emd-accent/20 bg-clinical-border" aria-hidden="true" />

      {DEPTH_ORDER.map((level) => (
        <button
          key={level}
          onClick={() => onToggleDepth(level)}
          aria-pressed={depthDisabled ? undefined : depth[level]}
          disabled={depthDisabled}
          title={depthDisabled ? 'Turn on the Muscles layer to peel depth' : `Toggle ${DEPTH_LABELS[level]} muscles`}
          className={`rounded-md px-2 py-1 text-[10px] transition-colors
            ${depthDisabled
              ? 'cursor-not-allowed dark:text-emd-muted/30 text-clinical-muted/30'
              : depth[level]
                ? 'dark:bg-emd-accent/20 dark:text-emd-accent bg-clinical-surface text-clinical-accent'
                : 'dark:text-emd-muted/50 text-clinical-muted/50 hover:dark:text-emd-muted hover:text-clinical-muted'}`}
        >
          {DEPTH_LABELS[level]}
        </button>
      ))}
    </div>
  )
}
