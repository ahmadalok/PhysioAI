'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

// Two girly pigtails, one on each side of the head: a pink tie, a rounded bunch,
// and a tapering length of hair. Real 3D geometry parented to the body, so they
// move with the figure, and they swing with a little spring physics when the
// view moves — the alternative head look to the fez.

const HAIR = '#6b4423'  // warm brown
const TIE = '#ec4899'   // pink hair tie

function hairMaterial(color: string, roughness = 0.9) {
  return <meshStandardMaterial color={color} roughness={roughness} metalness={0} />
}

interface PigtailsProps {
  position: [number, number, number] // crown anchor in local coords
  unit: number
}

export function Pigtails({ position, unit }: PigtailsProps) {
  const swingRef = useRef<THREE.Group>(null)
  const sideS = useRef({ a: 0, v: 0 })
  const foreS = useRef({ a: 0, v: 0 })
  const prevAz = useRef<number | null>(null)
  const prevEl = useRef<number | null>(null)

  const sideX = unit * 0.04   // attach at the sides of the head
  const tieY = -unit * 0.025  // just below the crown
  const bunchW = unit * 0.023 // bunch radius
  const len = unit * 0.14     // length of the hanging hair

  useFrame(({ camera, clock }, dtRaw) => {
    const swing = swingRef.current
    if (!swing) return
    const dt = Math.min(dtRaw, 1 / 30)

    const az = Math.atan2(camera.position.x, camera.position.z)
    const el = Math.atan2(camera.position.y, Math.hypot(camera.position.x, camera.position.z))
    if (prevAz.current === null) { prevAz.current = az; prevEl.current = el }
    let dAz = az - (prevAz.current ?? az)
    if (dAz > Math.PI) dAz -= 2 * Math.PI
    if (dAz < -Math.PI) dAz += 2 * Math.PI
    const dEl = el - (prevEl.current ?? el)
    prevAz.current = az
    prevEl.current = el

    const k = 24, damp = 4.5
    sideS.current.v += (-k * sideS.current.a - damp * sideS.current.v) * dt + THREE.MathUtils.clamp(dAz * 6, -0.6, 0.6)
    sideS.current.a += sideS.current.v * dt
    foreS.current.v += (-k * foreS.current.a - damp * foreS.current.v) * dt + THREE.MathUtils.clamp(-dEl * 6, -0.6, 0.6)
    foreS.current.a += foreS.current.v * dt

    const t = clock.elapsedTime
    swing.rotation.z = sideS.current.a + Math.sin(t * 1.4) * 0.05
    swing.rotation.x = foreS.current.a + Math.cos(t * 1.1) * 0.04
  })

  // One pigtail; sign -1 = left, +1 = right. It hangs down and slightly out.
  const pigtail = (sign: number) => (
    <group key={sign} position={[sign * sideX, tieY, 0]} rotation={[0, 0, sign * 0.32]}>
      {/* pink hair tie */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[bunchW * 0.6, bunchW * 0.22, 8, 16]} />
        {hairMaterial(TIE, 0.6)}
      </mesh>
      {/* rounded top of the bunch */}
      <mesh position={[0, -bunchW * 0.4, 0]}>
        <sphereGeometry args={[bunchW, 14, 12]} />
        {hairMaterial(HAIR)}
      </mesh>
      {/* tapering hair, apex pointing down */}
      <mesh position={[0, -len * 0.5 - bunchW * 0.4, 0]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[bunchW, len, 14]} />
        {hairMaterial(HAIR)}
      </mesh>
      {/* a little upturned flick at the tip */}
      <mesh position={[0, -len - bunchW * 0.4, bunchW * 0.4]} rotation={[0.6, 0, 0]}>
        <coneGeometry args={[bunchW * 0.45, len * 0.3, 10]} />
        {hairMaterial(HAIR)}
      </mesh>
    </group>
  )

  return (
    <group position={position}>
      <group ref={swingRef}>
        {pigtail(-1)}
        {pigtail(1)}
      </group>
    </group>
  )
}
