'use client'
import { useState } from 'react'
import { QuickStart } from '@/components/assessment/QuickStart'
import { BodyViewer } from '@/components/viewer/BodyViewer'
import { LayerControls } from '@/components/viewer/LayerControls'
import { ConditionPicker } from '@/components/assessment/ConditionPicker'
import { useBodyViewer } from '@/hooks/useBodyViewer'
import type { BodyRegion } from '@/types'

export default function HomePage() {
  const { layers, toggleLayer, filter, setFilter } = useBodyViewer()
  const [selectedRegion, setSelectedRegion] = useState<BodyRegion | null>(null)

  return (
    <div className="flex flex-col" style={{ height: 'calc(100vh - 3.5rem)' }}>
      <QuickStart onSelect={setSelectedRegion} />
      <div className="flex flex-1 overflow-hidden min-h-0">
        <LayerControls layers={layers} onToggleLayer={toggleLayer} filter={filter} onFilterChange={setFilter} />
        <BodyViewer layers={layers} filter={filter} onSelectRegion={setSelectedRegion} />
        <ConditionPicker region={selectedRegion} onClose={() => setSelectedRegion(null)} />
      </div>
    </div>
  )
}
