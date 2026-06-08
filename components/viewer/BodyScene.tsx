// components/viewer/BodyScene.tsx
'use client'

import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment } from '@react-three/drei'
import { Suspense, useState } from 'react'
import { BodyModel } from './BodyModel'
import { HoverTooltip } from './HoverTooltip'
import type { LayerState, LayerFilter, BodyRegion } from '@/types'

const MESH_DISPLAY_NAMES: Record<string, { name: string; region: string }> = {
  trapezius: { name: 'Trapezius', region: 'Upper back / neck' },
  deltoid_l: { name: 'Deltoid (L)', region: 'Shoulder' },
  deltoid_r: { name: 'Deltoid (R)', region: 'Shoulder' },
  pectorals: { name: 'Pectoralis Major', region: 'Chest' },
  rectus_abdominis: { name: 'Rectus Abdominis', region: 'Core / Anterior trunk' },
  gluteus_maximus: { name: 'Gluteus Maximus', region: 'Glutes / Lower back' },
  multifidus: { name: 'Multifidus', region: 'Deep lower back' },
  psoas_l: { name: 'Psoas (L)', region: 'Hip flexor / lumbar' },
  psoas_r: { name: 'Psoas (R)', region: 'Hip flexor / lumbar' },
  sciatic_nerve_l: { name: 'Sciatic Nerve (L)', region: 'Lumbar → leg' },
  sciatic_nerve_r: { name: 'Sciatic Nerve (R)', region: 'Lumbar → leg' },
  brachial_plexus: { name: 'Brachial Plexus', region: 'Neck / shoulder nerve' },
  spine: { name: 'Vertebral Column', region: 'Spine' },
  femur_l: { name: 'Femur (L)', region: 'Thigh bone' },
  femur_r: { name: 'Femur (R)', region: 'Thigh bone' },
  infraspinatus_l: { name: 'Infraspinatus (L)', region: 'Rotator cuff' },
  infraspinatus_r: { name: 'Infraspinatus (R)', region: 'Rotator cuff' },
}

interface BodySceneProps {
  layers: LayerState
  filter: LayerFilter
  onSelectRegion: (region: BodyRegion) => void
}

export function BodyScene({ layers, filter, onSelectRegion }: BodySceneProps) {
  const [hoveredMesh, setHoveredMesh] = useState<string | null>(null)
  const tooltip = hoveredMesh ? MESH_DISPLAY_NAMES[hoveredMesh] : null

  return (
    <div className="relative flex-1 h-full">
      <HoverTooltip name={tooltip?.name ?? null} region={tooltip?.region ?? null} />

      <div className="absolute bottom-3 right-3 flex flex-col gap-1 z-10">
        <button className="w-7 h-7 rounded flex items-center justify-center text-sm font-bold
          dark:bg-emd-surface dark:border dark:border-emd-accent/30 dark:text-emd-accent
          bg-clinical-surface border border-clinical-border text-clinical-accent">+</button>
        <button className="w-7 h-7 rounded flex items-center justify-center text-sm font-bold
          dark:bg-emd-surface dark:border dark:border-emd-accent/30 dark:text-emd-accent
          bg-clinical-surface border border-clinical-border text-clinical-accent">−</button>
      </div>

      <Canvas
        camera={{ position: [0, 0, 3.5], fov: 45 }}
        style={{ cursor: hoveredMesh ? 'pointer' : 'grab' }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[2, 4, 2]} intensity={1} />
        <directionalLight position={[-2, -2, -2]} intensity={0.3} />
        <Environment preset="city" />
        <Suspense fallback={null}>
          <BodyModel
            layers={layers}
            filter={filter}
            hoveredMesh={hoveredMesh}
            onHover={setHoveredMesh}
            onSelect={onSelectRegion}
          />
        </Suspense>
        <OrbitControls
          enablePan={false}
          minDistance={1.5}
          maxDistance={6}
        />
      </Canvas>
    </div>
  )
}
