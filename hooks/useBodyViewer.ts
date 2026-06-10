// hooks/useBodyViewer.ts
'use client'

import { useState } from 'react'
import type { LayerState, LayerName, BodyRegion } from '@/types'

// Default to the muscular view over the skeleton — the same "muscle figure"
// the reference image shows and the user asked to see first.
const INITIAL_LAYERS: LayerState = {
  muscles: true,
  skeleton: true,
  nerves: false,
}

export function useBodyViewer() {
  const [layers, setLayers] = useState<LayerState>(INITIAL_LAYERS)
  const [selectedRegion, setSelectedRegion] = useState<BodyRegion | null>(null)

  const toggleLayer = (name: LayerName) => {
    setLayers(prev => ({ ...prev, [name]: !prev[name] }))
  }

  return {
    layers,
    toggleLayer,
    selectedRegion,
    setSelectedRegion,
  }
}
