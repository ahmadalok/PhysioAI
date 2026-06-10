// components/viewer/BodyViewer.tsx
'use client'

import dynamic from 'next/dynamic'
import type { LayerState, LayerName } from '@/types'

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
  selectedId: string | null
  onSelectMuscle: (id: string) => void
  onToggleLayer: (name: LayerName) => void
}

export function BodyViewer({ layers, selectedId, onSelectMuscle, onToggleLayer }: BodyViewerProps) {
  return (
    <BodyScene
      layers={layers}
      selectedId={selectedId}
      onSelectMuscle={onSelectMuscle}
      onToggleLayer={onToggleLayer}
    />
  )
}
