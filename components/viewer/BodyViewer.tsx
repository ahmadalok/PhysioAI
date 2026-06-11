// components/viewer/BodyViewer.tsx
'use client'

import dynamic from 'next/dynamic'
import type { LayerState, LayerName, DepthState, MuscleDepth, IssueHighlight } from '@/types'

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
  depth: DepthState
  selectedId: string | null
  issueHighlight: IssueHighlight | null
  onSelectMuscle: (id: string) => void
  onToggleLayer: (name: LayerName) => void
  onToggleDepth: (level: MuscleDepth) => void
}

export function BodyViewer({ layers, depth, selectedId, issueHighlight, onSelectMuscle, onToggleLayer, onToggleDepth }: BodyViewerProps) {
  return (
    <BodyScene
      layers={layers}
      depth={depth}
      selectedId={selectedId}
      issueHighlight={issueHighlight}
      onSelectMuscle={onSelectMuscle}
      onToggleLayer={onToggleLayer}
      onToggleDepth={onToggleDepth}
    />
  )
}
