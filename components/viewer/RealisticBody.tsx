// components/viewer/RealisticBody.tsx
'use client'

import { useRef, useCallback, useMemo, useState, useEffect, Suspense } from 'react'
import { useGLTF } from '@react-three/drei'
import { type ThreeEvent } from '@react-three/fiber'
import * as THREE from 'three'
import type { LayerState, LayerName } from '@/types'
import { muscleIdFromMeshName } from '@/lib/anatomy/db'

const TARGET_HEIGHT = 2.3 // world units tall
const FLOOR_Y = -1.15     // world Y where the feet rest

const LAYER_FILES: Record<LayerName, string> = {
  skin: '/models/anatomy/skin.glb',
  muscles: '/models/anatomy/muscles.glb',
  skeleton: '/models/anatomy/skeleton.glb',
  nerves: '/models/anatomy/nerves.glb',
}
// Loaded only once their toggle is first switched on (keeps first paint light).
const LAZY: LayerName[] = ['skin', 'nerves']

const HOVER_EMISSIVE = new THREE.Color('#22d3ee')
const SELECT_EMISSIVE = new THREE.Color('#06b6d4')

// Decimation leaves hard per-face normals; average them so the surface reads smooth.
function smoothShade(root: THREE.Object3D): THREE.Object3D {
  root.traverse((o) => {
    const mesh = o as THREE.Mesh
    if (!mesh.isMesh || !mesh.geometry) return
    mesh.geometry.computeVertexNormals()
    const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material]
    for (const m of mats) {
      if (m && 'flatShading' in m) {
        ;(m as THREE.MeshStandardMaterial).flatShading = false
        m.needsUpdate = true
      }
    }
  })
  return root
}

// Clone the muscle scene, give every muscle mesh its OWN material instance (so
// highlighting one doesn't light the rest), and index meshes by catalog id.
function prepareMuscles(scene: THREE.Object3D) {
  const obj = smoothShade(scene.clone(true))
  const byId = new Map<string, THREE.Mesh[]>()
  obj.traverse((o) => {
    const mesh = o as THREE.Mesh
    if (!mesh.isMesh) return
    const id = muscleIdFromMeshName(mesh.name)
    if (!id) return
    const base = mesh.material as THREE.MeshStandardMaterial
    mesh.material = base.clone() // independent emissive per mesh
    const list = byId.get(id) ?? []
    list.push(mesh)
    byId.set(id, list)
  })
  return { obj, byId }
}

interface RealisticBodyProps {
  layers: LayerState
  hoveredId: string | null
  selectedId: string | null
  onHover: (id: string | null) => void
  onSelect: (id: string) => void
}

function Layer({ file, visible }: { file: string; visible: boolean }) {
  const { scene } = useGLTF(file)
  const obj = useMemo(() => smoothShade(scene.clone(true)), [scene])
  return <primitive object={obj} visible={visible} />
}

export function RealisticBody({ layers, hoveredId, selectedId, onHover, onSelect }: RealisticBodyProps) {
  const skeleton = useGLTF(LAYER_FILES.skeleton)
  const muscles = useGLTF(LAYER_FILES.muscles)
  const hoverRef = useRef<string | null>(null)

  const [activated, setActivated] = useState<Set<LayerName>>(new Set())
  useEffect(() => {
    setActivated(prev => {
      let next = prev
      for (const k of LAZY) {
        if (layers[k] && !prev.has(k)) {
          if (next === prev) next = new Set(prev)
          next.add(k)
        }
      }
      return next
    })
  }, [layers])

  const skeletonObj = useMemo(() => smoothShade(skeleton.scene.clone(true)), [skeleton.scene])
  const { obj: muscleObj, byId } = useMemo(() => prepareMuscles(muscles.scene), [muscles.scene])

  // Fit on the always-present full skeleton box so centering is stable even when
  // only a subset of muscles is loaded (the partial muscle set is not symmetric).
  const fit = useMemo(() => {
    const box = new THREE.Box3()
    skeletonObj.updateMatrixWorld(true)
    box.expandByObject(skeletonObj)
    const size = new THREE.Vector3()
    const center = new THREE.Vector3()
    box.getSize(size)
    box.getCenter(center)
    const scale = size.y > 0 ? TARGET_HEIGHT / size.y : 1
    return { scale, minY: box.min.y, centerX: center.x, centerZ: center.z }
  }, [skeletonObj])

  // Apply emissive highlight whenever hover/selection changes.
  useEffect(() => {
    for (const [id, meshes] of byId) {
      const isSelected = id === selectedId
      const isHovered = id === hoveredId
      for (const mesh of meshes) {
        const mat = mesh.material as THREE.MeshStandardMaterial
        if (isSelected) {
          mat.emissive = SELECT_EMISSIVE
          mat.emissiveIntensity = 0.9
        } else if (isHovered) {
          mat.emissive = HOVER_EMISSIVE
          mat.emissiveIntensity = 0.5
        } else {
          mat.emissive = new THREE.Color('#000000')
          mat.emissiveIntensity = 0
        }
        mat.needsUpdate = true
      }
    }
  }, [byId, hoveredId, selectedId])

  const handleMove = useCallback((e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation()
    const id = muscleIdFromMeshName((e.object as THREE.Mesh).name)
    if (id !== hoverRef.current) {
      hoverRef.current = id
      onHover(id)
    }
  }, [onHover])

  const handleOut = useCallback(() => {
    if (hoverRef.current !== null) {
      hoverRef.current = null
      onHover(null)
    }
  }, [onHover])

  const handleClick = useCallback((e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation()
    const id = muscleIdFromMeshName((e.object as THREE.Mesh).name)
    if (id) onSelect(id)
  }, [onSelect])

  return (
    <group
      scale={fit.scale}
      position={[-fit.centerX * fit.scale, FLOOR_Y - fit.minY * fit.scale, -fit.centerZ * fit.scale]}
    >
      {/* Skeleton: visual context only, never intercepts muscle picks. */}
      <primitive object={skeletonObj} visible={layers.skeleton} raycast={() => null} />

      {/* Muscles: the only pickable layer. Pointer handlers live here so hits
          always carry a muscle mesh as e.object. */}
      <primitive
        object={muscleObj}
        visible={layers.muscles}
        onPointerMove={handleMove}
        onPointerOut={handleOut}
        onClick={handleClick}
      />

      {LAZY.filter(key => activated.has(key)).map(key => (
        <Suspense key={key} fallback={null}>
          <Layer file={LAYER_FILES[key]} visible={layers[key]} />
        </Suspense>
      ))}
    </group>
  )
}

useGLTF.preload(LAYER_FILES.skeleton)
useGLTF.preload(LAYER_FILES.muscles)
