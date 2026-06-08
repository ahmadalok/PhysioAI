// hooks/useBodyViewer.ts
'use client'

import { useState } from 'react'
import type { LayerState, LayerName, LayerFilter, BodyRegion } from '@/types'
import { LAYER_ORDER } from '@/types'

const INITIAL_LAYERS: LayerState = {
  skin: true,
  superficial_muscle: true,
  deep_muscle: false,
  tendons: false,
  nerves: false,
  skeleton: false,
}

export function useBodyViewer() {
  const [layers, setLayers] = useState<LayerState>(INITIAL_LAYERS)
  const [filter, setFilter] = useState<LayerFilter>('All')
  const [selectedRegion, setSelectedRegion] = useState<BodyRegion | null>(null)
  const [hoveredMesh, setHoveredMesh] = useState<string | null>(null)

  // Onion-peel: can only enable a layer if all outer layers are enabled
  // Can only disable a layer if all inner layers are disabled
  const toggleLayer = (name: LayerName) => {
    const idx = LAYER_ORDER.indexOf(name)
    setLayers(prev => {
      const next = { ...prev }
      if (prev[name]) {
        // Disabling — also disable all layers deeper than this one
        LAYER_ORDER.slice(idx).forEach(l => { next[l] = false })
      } else {
        // Enabling — also enable all layers outer than this one
        LAYER_ORDER.slice(0, idx + 1).forEach(l => { next[l] = true })
      }
      return next
    })
  }

  return {
    layers,
    toggleLayer,
    filter,
    setFilter,
    selectedRegion,
    setSelectedRegion,
    hoveredMesh,
    setHoveredMesh,
  }
}
