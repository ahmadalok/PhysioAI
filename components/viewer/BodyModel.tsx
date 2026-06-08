// components/viewer/BodyModel.tsx
'use client'

import { useRef, useCallback } from 'react'
import { useGLTF } from '@react-three/drei'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import type { LayerState, LayerFilter, BodyRegion } from '@/types'

// Mesh name → layer assignment
const MESH_LAYER_MAP: Record<string, keyof LayerState> = {
  skin: 'skin',
  trapezius: 'superficial_muscle',
  deltoid_l: 'superficial_muscle',
  deltoid_r: 'superficial_muscle',
  pectorals: 'superficial_muscle',
  rectus_abdominis: 'superficial_muscle',
  gluteus_maximus: 'superficial_muscle',
  infraspinatus_l: 'deep_muscle',
  infraspinatus_r: 'deep_muscle',
  multifidus: 'deep_muscle',
  psoas_l: 'deep_muscle',
  psoas_r: 'deep_muscle',
  sciatic_nerve_l: 'nerves',
  sciatic_nerve_r: 'nerves',
  brachial_plexus: 'nerves',
  spine: 'skeleton',
  femur_l: 'skeleton',
  femur_r: 'skeleton',
}

// Mesh name → body region
const MESH_REGION_MAP: Record<string, BodyRegion> = {
  lower_back: 'lower_back',
  upper_back: 'upper_back',
  shoulder_l: 'shoulder',
  shoulder_r: 'shoulder',
  knee_l: 'knee',
  knee_r: 'knee',
  neck: 'neck',
  core: 'core',
  hip_l: 'hip',
  hip_r: 'hip',
  multifidus: 'lower_back',
  psoas_l: 'lower_back',
  psoas_r: 'lower_back',
  gluteus_maximus: 'lower_back',
  rectus_abdominis: 'core',
  trapezius: 'upper_back',
  deltoid_l: 'shoulder',
  deltoid_r: 'shoulder',
}

interface BodyModelProps {
  layers: LayerState
  filter: LayerFilter
  onHover: (meshName: string | null) => void
  onSelect: (region: BodyRegion) => void
}

export function BodyModel({ layers, filter, onHover, onSelect }: BodyModelProps) {
  const { scene } = useGLTF('/models/body.glb')
  const { raycaster, pointer, camera } = useThree()
  const meshesRef = useRef<THREE.Mesh[]>([])

  const layerVisible = useCallback((meshName: string): boolean => {
    const layer = MESH_LAYER_MAP[meshName]
    if (!layer || !layers[layer]) return false
    if (filter === 'all') return true
    if (filter === 'muscle') return layer === 'superficial_muscle' || layer === 'deep_muscle'
    if (filter === 'nerves') return layer === 'nerves'
    if (filter === 'bone') return layer === 'skeleton'
    if (filter === 'tendons') return layer === 'tendons'
    return true
  }, [layers, filter])

  useFrame(() => {
    // Update mesh visibility based on layer state
    scene.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.visible = layerVisible(child.name)
        if (child.visible && !meshesRef.current.includes(child)) {
          meshesRef.current.push(child)
        } else if (!child.visible) {
          meshesRef.current = meshesRef.current.filter(m => m !== child)
        }
      }
    })

    // Raycasting for hover
    raycaster.setFromCamera(pointer, camera)
    const intersects = raycaster.intersectObjects(meshesRef.current, false)
    if (intersects.length > 0) {
      onHover(intersects[0].object.name)
    } else {
      onHover(null)
    }
  })

  const handleClick = useCallback(() => {
    raycaster.setFromCamera(pointer, camera)
    const intersects = raycaster.intersectObjects(meshesRef.current, false)
    if (intersects.length > 0) {
      const meshName = intersects[0].object.name
      const region = MESH_REGION_MAP[meshName]
      if (region) onSelect(region)
    }
  }, [raycaster, pointer, camera, onSelect])

  return (
    <primitive
      object={scene}
      scale={1.6}
      position={[0, -1.2, 0]}
      onClick={handleClick}
    />
  )
}

useGLTF.preload('/models/body.glb')
