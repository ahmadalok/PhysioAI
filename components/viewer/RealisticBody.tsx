// components/viewer/RealisticBody.tsx
'use client'

import { useRef, useCallback, useMemo, useState, useEffect, Suspense } from 'react'
import { useGLTF } from '@react-three/drei'
import { type ThreeEvent } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeVertices } from 'three-stdlib'
import type { LayerState, LayerName, DepthState, IssueHighlight, HeadAccessory } from '@/types'
import { muscleIdFromMeshName, getMuscle } from '@/lib/anatomy/db'
import { FuzzHat } from './FuzzHat'
import { Pigtails } from './Pigtails'

const TARGET_HEIGHT = 2.3 // world units tall
const FLOOR_Y = -1.15     // world Y where the feet rest

const LAYER_FILES: Record<LayerName, string> = {
  muscles: '/models/anatomy/muscles.glb',
  skeleton: '/models/anatomy/skeleton.glb',
  nerves: '/models/anatomy/nerves.glb',
}
// Loaded only once their toggle is first switched on (keeps first paint light).
const LAZY: LayerName[] = ['nerves']

const HOVER_EMISSIVE = new THREE.Color('#22d3ee')
const SELECT_EMISSIVE = new THREE.Color('#06b6d4')
const SECONDARY_EMISSIVE = new THREE.Color('#f59e0b')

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

// glTF export splits a vertex at every face (flat-shaded loops), so plain
// computeVertexNormals can only average within a single triangle and the
// low-poly muscles read as faceted — most visibly on the heavily decimated deep
// layer and when the hover highlight brightens them. Dropping the per-face
// normals/uvs and welding coincident positions rebuilds a shared-vertex surface,
// so the recomputed normals average across the whole muscle and it shades smooth.
// Muscles use one flat colour (no texture), so discarding uvs is safe here.
function weldSmooth(root: THREE.Object3D): THREE.Object3D {
  root.traverse((o) => {
    const mesh = o as THREE.Mesh
    if (!mesh.isMesh || !mesh.geometry) return
    let g = mesh.geometry as THREE.BufferGeometry
    g.deleteAttribute('normal')
    g.deleteAttribute('uv')
    try {
      g = mergeVertices(g)
    } catch {
      // keep the original geometry if welding fails on odd input
    }
    g.computeVertexNormals()
    mesh.geometry = g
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

// three.js dropped the `object.visible` check from its raycaster years ago, so a
// depth-hidden muscle would STILL intercept hover/click — peeling a layer would
// then pick the invisible muscle in front instead of the exposed one behind.
// Giving each muscle mesh a visibility-aware raycast restores "pick what you see".
const meshRaycast = THREE.Mesh.prototype.raycast
function visibleRaycast(this: THREE.Mesh, raycaster: THREE.Raycaster, intersects: THREE.Intersection[]) {
  if (this.visible) meshRaycast.call(this, raycaster, intersects)
}

// Clone the muscle scene, give every muscle mesh its OWN material instance (so
// highlighting one doesn't light the rest), and index meshes by catalog id.
function prepareMuscles(scene: THREE.Object3D) {
  const obj = weldSmooth(scene.clone(true))
  const byId = new Map<string, THREE.Mesh[]>()
  obj.traverse((o) => {
    const mesh = o as THREE.Mesh
    if (!mesh.isMesh) return
    const id = muscleIdFromMeshName(mesh.name)
    if (!id) return
    const base = mesh.material as THREE.MeshStandardMaterial
    mesh.material = base.clone() // independent emissive per mesh
    mesh.raycast = visibleRaycast // a hidden depth band must not block picks
    const list = byId.get(id) ?? []
    list.push(mesh)
    byId.set(id, list)
  })
  return { obj, byId }
}

const BLACK = new THREE.Color('#000000')

// Imperatively paint the emissive highlight onto each muscle's material. This
// mutates the Three.js scene graph (an external mutable system), so it lives as a
// module-level helper rather than inline in render/effect scope where the React
// Compiler's immutability rule would (correctly, for React state) object.
// Precedence: hovered > selected > primary (issue) > secondary (issue) > none.
function paintHighlight(
  byId: Map<string, THREE.Mesh[]>,
  hoveredId: string | null,
  selectedId: string | null,
  primary: Set<string>,
  secondary: Set<string>,
) {
  for (const [id, meshes] of byId) {
    const isSelected = id === selectedId
    const isHovered = id === hoveredId
    const isPrimary = primary.has(id)
    const isSecondary = secondary.has(id)
    for (const mesh of meshes) {
      const mat = mesh.material as THREE.MeshStandardMaterial
      if (isHovered) {
        mat.emissive = HOVER_EMISSIVE
        mat.emissiveIntensity = 0.5
      } else if (isSelected) {
        mat.emissive = SELECT_EMISSIVE
        mat.emissiveIntensity = 0.9
      } else if (isPrimary) {
        mat.emissive = SELECT_EMISSIVE
        mat.emissiveIntensity = 0.9
      } else if (isSecondary) {
        mat.emissive = SECONDARY_EMISSIVE
        mat.emissiveIntensity = 0.55
      } else {
        mat.emissive = BLACK
        mat.emissiveIntensity = 0
      }
      mat.needsUpdate = true
    }
  }
}

// Show/hide each muscle mesh by its anatomical depth. Like paintHighlight, this
// mutates the Three.js scene graph (mesh.visible), so it lives at module scope to
// satisfy the React Compiler's immutability rule. A muscle is visible only when the
// Muscles layer is on AND its depth band is toggled on. Hidden meshes are skipped by
// R3F's raycaster, so picking the deep layer "through" a hidden superficial muscle
// works automatically.
function applyDepthVisibility(
  byId: Map<string, THREE.Mesh[]>,
  depth: DepthState,
  musclesVisible: boolean,
) {
  for (const [id, meshes] of byId) {
    const d = getMuscle(id)?.depth
    const show = musclesVisible && (d ? depth[d] : true)
    for (const mesh of meshes) mesh.visible = show
  }
}

// X-ray focus: when a covered (non-superficial) muscle is selected, ghost every
// other muscle so the selection shows through solid. Another module-level
// Three.js mutation helper, same React Compiler reasoning as paintHighlight.
function applyFocusGhost(
  byId: Map<string, THREE.Mesh[]>,
  selectedId: string | null,
  ghost: boolean,
) {
  for (const [id, meshes] of byId) {
    const ghosted = ghost && id !== selectedId
    for (const mesh of meshes) {
      const mat = mesh.material as THREE.MeshStandardMaterial
      mat.transparent = ghosted
      mat.opacity = ghosted ? 0.15 : 1
      mat.depthWrite = !ghosted
      mat.needsUpdate = true
    }
  }
}

// See-through skeleton: when the user is looking inside the body (x-ray muscle
// focus, or a peeled depth band), opaque bones would hide exactly what they are
// trying to see. Same module-level mutation pattern as the helpers above.
function applySkeletonGhost(root: THREE.Object3D, ghost: boolean) {
  root.traverse((o) => {
    const mesh = o as THREE.Mesh
    if (!mesh.isMesh) return
    const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material]
    for (const m of mats) {
      const mat = m as THREE.MeshStandardMaterial
      mat.transparent = ghost
      mat.opacity = ghost ? 0.22 : 1
      mat.depthWrite = !ghost
      mat.needsUpdate = true
    }
  })
}

interface RealisticBodyProps {
  layers: LayerState
  depth: DepthState
  hoveredId: string | null
  selectedId: string | null
  issueHighlight: IssueHighlight | null
  onHover: (id: string | null) => void
  onSelect: (id: string) => void
  onBodyPointerDown?: () => void
  headAccessory: HeadAccessory
}

function Layer({ file, visible }: { file: string; visible: boolean }) {
  const { scene } = useGLTF(file)
  const obj = useMemo(() => smoothShade(scene.clone(true)), [scene])
  return <primitive object={obj} visible={visible} />
}

export function RealisticBody({ layers, depth, hoveredId, selectedId, issueHighlight, onHover, onSelect, onBodyPointerDown, headAccessory }: RealisticBodyProps) {
  const skeleton = useGLTF(LAYER_FILES.skeleton)
  const muscles = useGLTF(LAYER_FILES.muscles)
  const hoverRef = useRef<string | null>(null)

  // Lazy layers stay mounted once first switched on. Derive this sticky set during
  // render (React's documented "adjust state during render" pattern) rather than in
  // an effect: when a lazy layer turns on for the first time, grow the set.
  const [activated, setActivated] = useState<Set<LayerName>>(() => {
    const s = new Set<LayerName>()
    for (const k of LAZY) if (layers[k]) s.add(k)
    return s
  })
  let nextActivated = activated
  for (const k of LAZY) {
    if (layers[k] && !activated.has(k)) {
      if (nextActivated === activated) nextActivated = new Set(activated)
      nextActivated.add(k)
    }
  }
  if (nextActivated !== activated) setActivated(nextActivated)

  const skeletonObj = useMemo(() => smoothShade(skeleton.scene.clone(true)), [skeleton.scene])

  // Process the muscle scene once into a stable pickable object plus an id→meshes
  // index. Held in lazy state — a mutable container React doesn't treat as a
  // derived/memoized value — so the imperative emissive-highlight pass below can
  // mutate the meshes' Three.js materials without tripping the React Compiler's
  // immutability rule. The source GLB is static, so a one-time build at mount is
  // correct.
  const [{ obj: muscleObj, byId }] = useState(() => prepareMuscles(muscles.scene))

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
    // Crown of the skull (local coords) and a size unit, for perching the hat.
    return {
      scale, minY: box.min.y, centerX: center.x, centerZ: center.z,
      crown: [center.x, box.max.y, center.z] as [number, number, number],
      unit: size.y,
    }
  }, [skeletonObj])

  // Apply emissive highlight whenever hover/selection/issue changes.
  useEffect(() => {
    const primary = new Set(issueHighlight?.primary ?? [])
    const secondary = new Set(issueHighlight?.secondary ?? [])
    paintHighlight(byId, hoveredId, selectedId, primary, secondary)
  }, [byId, hoveredId, selectedId, issueHighlight])

  // Show/hide muscle meshes by depth band whenever the toggles change or the
  // Muscles layer flips. Keyed on byId so it also runs once after mount.
  useEffect(() => {
    applyDepthVisibility(byId, depth, layers.muscles)
  }, [byId, depth, layers.muscles])

  // X-ray reveal: a selected intermediate/deep muscle would otherwise stay
  // hidden under the muscles above it, so ghost everything else while it is
  // selected. Superficial selections keep the normal render.
  useEffect(() => {
    const ghost = selectedId !== null && getMuscle(selectedId)?.depth !== 'superficial'
    applyFocusGhost(byId, selectedId, ghost)
  }, [byId, selectedId])

  // Bones block the view of exactly what x-ray focus and depth peeling try to
  // reveal (deep muscles live inside the ribcage and pelvis), so the skeleton
  // turns translucent whenever the user is looking inside.
  useEffect(() => {
    const xray = selectedId !== null && getMuscle(selectedId)?.depth !== 'superficial'
    const peeled = !depth.superficial || !depth.intermediate || !depth.deep
    applySkeletonGhost(skeletonObj, xray || peeled)
  }, [skeletonObj, selectedId, depth])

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
    // A grab-to-pan gesture ends with a click on the grabbed muscle; only a
    // press that barely moved counts as an intentional selection.
    if (e.delta > 4) return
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
        onPointerDown={onBodyPointerDown}
        onPointerMove={handleMove}
        onPointerOut={handleOut}
        onClick={handleClick}
      />

      {LAZY.filter(key => activated.has(key)).map(key => (
        <Suspense key={key} fallback={null}>
          <Layer file={LAYER_FILES[key]} visible={layers[key]} />
        </Suspense>
      ))}

      {/* A bit of personality worn on the head — real 3D geometry parented here,
          so it moves with the figure. Cycled by the layer-bar button. */}
      {headAccessory === 'fez' && <FuzzHat position={fit.crown} unit={fit.unit} />}
      {headAccessory === 'pigtails' && <Pigtails position={fit.crown} unit={fit.unit} />}
    </group>
  )
}

useGLTF.preload(LAYER_FILES.skeleton)
useGLTF.preload(LAYER_FILES.muscles)
