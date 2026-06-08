// components/viewer/LayerControls.tsx
'use client'

import type { LayerState, LayerName, LayerFilter } from '@/types'
import { LAYER_ORDER } from '@/types'

const LAYER_LABELS: Record<LayerName, string> = {
  skin: 'Skin',
  superficial_muscle: 'Superficial muscle',
  deep_muscle: 'Deep muscle',
  tendons: 'Tendons & ligaments',
  nerves: 'Nerve network',
  skeleton: 'Skeleton',
}

const FILTERS: { value: LayerFilter; label: string }[] = [
  { value: 'All', label: 'All' },
  { value: 'Muscles', label: 'Muscles' },
  { value: 'Nerves', label: 'Nerves' },
  { value: 'Bones', label: 'Bones' },
  { value: 'Tendons', label: 'Tendons' },
]

interface LayerControlsProps {
  layers: LayerState
  onToggleLayer: (name: LayerName) => void
  filter: LayerFilter
  onFilterChange: (f: LayerFilter) => void
}

export function LayerControls({ layers, onToggleLayer, filter, onFilterChange }: LayerControlsProps) {
  return (
    <div className="flex flex-col gap-4 w-44 h-full p-4
      dark:bg-emd-bg dark:border-r dark:border-emd-accent/10
      bg-clinical-bg border-r border-clinical-border">

      <p className="text-[10px] tracking-widest font-semibold
        dark:text-emd-accent text-clinical-accent">LAYERS</p>

      <div className="flex flex-col gap-2">
        {LAYER_ORDER.map((name) => {
          const idx = LAYER_ORDER.indexOf(name)
          // Disabled if an outer layer is off (can't jump layers)
          const outerOff = idx > 0 && !layers[LAYER_ORDER[idx - 1]]
          return (
            <label key={name} className="flex items-center justify-between gap-2 cursor-pointer">
              <span className={`text-[10px] ${outerOff ? 'opacity-30' : 'dark:text-emd-muted text-clinical-muted'}`}>
                {LAYER_LABELS[name]}
              </span>
              <button
                disabled={outerOff}
                onClick={() => onToggleLayer(name)}
                className={`w-8 h-4 rounded-full relative transition-colors disabled:opacity-30
                  ${layers[name]
                    ? 'dark:bg-emd-accent bg-clinical-accent'
                    : 'dark:bg-emd-surface bg-clinical-surface dark:border dark:border-emd-accent/20 border border-clinical-border'
                  }`}
              >
                <span className={`absolute top-0.5 w-3 h-3 rounded-full bg-white transition-transform
                  ${layers[name] ? 'translate-x-4' : 'translate-x-0.5'}`} />
              </button>
            </label>
          )
        })}
      </div>

      <div className="border-t dark:border-emd-accent/10 border-clinical-border pt-3">
        <p className="text-[10px] tracking-widest font-semibold mb-2
          dark:text-emd-accent text-clinical-accent">FILTER</p>
        <div className="flex flex-wrap gap-1">
          {FILTERS.map(f => (
            <button
              key={f.value}
              onClick={() => onFilterChange(f.value)}
              className={`px-2 py-0.5 rounded-full text-[9px] transition-colors border
                ${filter === f.value
                  ? 'dark:bg-emd-accent/20 dark:border-emd-accent dark:text-emd-accent bg-clinical-surface border-clinical-accent text-clinical-accent'
                  : 'dark:border-emd-accent/20 dark:text-emd-muted border-clinical-border text-clinical-muted'
                }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-auto border-t dark:border-emd-accent/10 border-clinical-border pt-3">
        <p className="text-[9px] dark:text-emd-accent/30 text-clinical-muted/50 leading-relaxed">
          ⟳ Drag to rotate<br />
          Scroll to zoom<br />
          Click to select
        </p>
      </div>
    </div>
  )
}
