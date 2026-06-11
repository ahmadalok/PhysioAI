// components/viewer/BodyScene.tsx
'use client'

import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { Suspense, useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib'
import { RealisticBody } from './RealisticBody'
import { HoverTooltip } from './HoverTooltip'
import { LayerBar } from './LayerBar'
import { getMuscle } from '@/lib/anatomy/db'
import { FUZZ_HAT_ENABLED } from '@/lib/featureFlags'
import type { LayerState, LayerName, DepthState, MuscleDepth, IssueHighlight, HeadAccessory } from '@/types'
import { HEAD_ACCESSORY_ORDER } from '@/types'

// Flip the left-drag/one-finger gesture between rotating (grabbed the figure)
// and panning (grabbed empty space). OrbitControls is an external mutable
// system, so the mutation lives at module scope like RealisticBody's helpers.
function setDragMode(controls: OrbitControlsImpl | null, mode: 'pan' | 'rotate') {
  if (!controls) return
  controls.mouseButtons.LEFT = mode === 'pan' ? THREE.MOUSE.PAN : THREE.MOUSE.ROTATE
  controls.touches.ONE = mode === 'pan' ? THREE.TOUCH.PAN : THREE.TOUCH.ROTATE
}

interface BodySceneProps {
  layers: LayerState
  depth: DepthState
  selectedId: string | null
  issueHighlight: IssueHighlight | null
  onSelectMuscle: (id: string) => void
  onToggleLayer: (name: LayerName) => void
  onToggleDepth: (level: MuscleDepth) => void
}

export function BodyScene({ layers, depth, selectedId, issueHighlight, onSelectMuscle, onToggleLayer, onToggleDepth }: BodySceneProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [headAccessory, setHeadAccessory] = useState<HeadAccessory>('fez')
  const containerRef = useRef<HTMLDivElement>(null)
  const controlsRef = useRef<OrbitControlsImpl>(null)

  const cycleHeadAccessory = () => setHeadAccessory(prev => {
    const i = HEAD_ACCESSORY_ORDER.indexOf(prev)
    return HEAD_ACCESSORY_ORDER[(i + 1) % HEAD_ACCESSORY_ORDER.length]
  })
  // Mirror of hoveredId readable inside the capture-phase pointerdown listener
  // below without re-subscribing it on every hover change.
  const hoveredIdRef = useRef<string | null>(null)

  const handleHover = (id: string | null) => {
    hoveredIdRef.current = id
    setHoveredId(id)
  }

  const hovered = hoveredId ? getMuscle(hoveredId) : null

  // R3F measures its container on mount via ResizeObserver. Because this scene
  // is dynamically imported (ssr:false) into a flex column, that first
  // measurement can land before layout settles, leaving the canvas stuck at the
  // 300x150 HTML default. Nudge R3F to re-measure after the first paints (when
  // the column has its real size and R3F's resize listener is attached), and
  // keep observing for genuine later resizes.
  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const nudge = () => window.dispatchEvent(new Event('resize'))
    const t1 = setTimeout(nudge, 80)
    const t2 = setTimeout(nudge, 250)
    const ro = new ResizeObserver(nudge)
    ro.observe(el)
    return () => { clearTimeout(t1); clearTimeout(t2); ro.disconnect() }
  }, [])

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    // Holding the body rotates it; background drags move (pan) the figure.
    // OrbitControls decides the gesture's action from mouseButtons/touches the
    // moment ITS pointerdown listener runs, so the mode must be set before
    // that — a capture-phase listener on the container is guaranteed to run
    // first (capture precedes all bubble listeners). The hover mirror tells us
    // whether the pointer sits on the body.
    const pick = () => setDragMode(controlsRef.current, hoveredIdRef.current ? 'rotate' : 'pan')
    const restore = () => setDragMode(controlsRef.current, 'pan')
    restore() // OrbitControls defaults to rotate; start in pan
    el.addEventListener('pointerdown', pick, true)
    // pointercancel covers interrupted touch gestures (OS gestures, palm
    // rejection) that never deliver a pointerup — without it the camera would
    // stay stuck in rotate mode.
    window.addEventListener('pointerup', restore)
    window.addEventListener('pointercancel', restore)
    return () => {
      el.removeEventListener('pointerdown', pick, true)
      window.removeEventListener('pointerup', restore)
      window.removeEventListener('pointercancel', restore)
    }
  }, [])

  return (
    <div ref={containerRef} className="relative flex-1 min-w-0 h-full w-full">
      <LayerBar
        layers={layers} onToggleLayer={onToggleLayer} depth={depth} onToggleDepth={onToggleDepth}
        showAccessory={FUZZ_HAT_ENABLED} headAccessory={headAccessory} onCycleHeadAccessory={cycleHeadAccessory}
      />
      <HoverTooltip name={hovered?.name ?? null} region={hovered?.group ?? null} />

      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 3.6], fov: 45, near: 0.01, far: 100 }}
        style={{ cursor: hoveredId ? 'pointer' : 'grab' }}
      >
        <color attach="background" args={['#fbfaf7']} />
        <ambientLight intensity={0.9} />
        <directionalLight position={[2, 4, 2]} intensity={1.2} />
        <directionalLight position={[-2, -2, -2]} intensity={0.4} />
        <directionalLight position={[0, 0, 5]} intensity={0.6} />
        <Suspense fallback={null}>
          <RealisticBody
            layers={layers}
            depth={depth}
            hoveredId={hoveredId}
            selectedId={selectedId}
            issueHighlight={issueHighlight}
            onHover={handleHover}
            onSelect={onSelectMuscle}
            onBodyPointerDown={() => setDragMode(controlsRef.current, 'rotate')}
            headAccessory={FUZZ_HAT_ENABLED ? headAccessory : 'none'}
          />
        </Suspense>
        <OrbitControls
          ref={controlsRef}
          target={[0, 0, 0]}
          enablePan
          screenSpacePanning
          zoomToCursor
          enableDamping
          dampingFactor={0.1}
          rotateSpeed={0.6}
          minDistance={1.0}
          maxDistance={6}
        />
      </Canvas>

      {/* CC-BY-SA 3.0 attribution required by the Z-Anatomy source models. */}
      <a
        href="https://www.z-anatomy.com/"
        target="_blank"
        rel="noopener noreferrer"
        className="absolute bottom-1 left-2 text-[9px] leading-none
          dark:text-emd-accent/30 text-clinical-muted/50 hover:underline"
      >
        Anatomy: Z-Anatomy (CC BY-SA 3.0)
      </a>
    </div>
  )
}
