// components/viewer/BodyViewer.tsx
'use client'

import dynamic from 'next/dynamic'
import type { LayerState, LayerFilter, BodyRegion } from '@/types'

const BodyScene = dynamic(
  () => import('./BodyScene').then(m => m.BodyScene),
  {
    ssr: false,
    loading: () => (
      <div className="flex-1 flex items-center justify-center dark:text-emd-muted text-clinical-muted text-sm">
        Loading anatomy model...
      </div>
    ),
  }
)

interface BodyViewerProps {
  layers: LayerState
  filter: LayerFilter
  onSelectRegion: (region: BodyRegion) => void
}

export function BodyViewer({ layers, filter, onSelectRegion }: BodyViewerProps) {
  return (
    <BodyScene layers={layers} filter={filter} onSelectRegion={onSelectRegion} />
  )
}
