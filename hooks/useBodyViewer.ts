// hooks/useBodyViewer.ts
'use client'

import { useState } from 'react'
import type { LayerState, LayerName, BodyRegion, DepthState, MuscleDepth } from '@/types'

// Default to the muscular view over the skeleton — the same "muscle figure"
// the reference image shows and the user asked to see first.
const INITIAL_LAYERS: LayerState = {
  muscles: true,
  skeleton: true,
  nerves: false,
}

// Start with all depth bands visible (nothing peeled yet).
const INITIAL_DEPTH: DepthState = {
  superficial: true,
  intermediate: true,
  deep: true,
}

export function useBodyViewer() {
  const [layers, setLayers] = useState<LayerState>(INITIAL_LAYERS)
  const [depth, setDepth] = useState<DepthState>(INITIAL_DEPTH)
  const [selectedRegion, setSelectedRegion] = useState<BodyRegion | null>(null)

  const toggleLayer = (name: LayerName) => {
    setLayers(prev => ({ ...prev, [name]: !prev[name] }))
  }

  const toggleDepth = (level: MuscleDepth) => {
    setDepth(prev => ({ ...prev, [level]: !prev[level] }))
  }

  return {
    layers,
    toggleLayer,
    depth,
    toggleDepth,
    selectedRegion,
    setSelectedRegion,
  }
}
