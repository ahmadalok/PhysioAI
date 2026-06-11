'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

// A little fez perched on the figure's head: a deep-red felt truncated cone with
// a flat top and a long black tassel. It is real 3D geometry parented to the
// body, so it rotates, zooms and pans with the model naturally. The tassel
// swings with a touch of spring physics whenever the view moves.

const FELT = '#8e1b1b'    // deep maroon felt
const FELT_TOP = '#7a1616' // slightly darker flat top
const TASSEL = '#161616'  // black cord + tuft

function feltMaterial(color: string, roughness = 0.92) {
  return <meshStandardMaterial color={color} roughness={roughness} metalness={0} />
}

interface FuzzHatProps {
  // Crown anchor in the body's local coordinates, and a body-height unit the
  // fez sizes itself from so it stays proportional to the figure.
  position: [number, number, number]
  unit: number
}

export function FuzzHat({ position, unit }: FuzzHatProps) {
  const tasselRef = useRef<THREE.Group>(null)
  const sideS = useRef({ a: 0, v: 0 })
  const foreS = useRef({ a: 0, v: 0 })
  const prevAz = useRef<number | null>(null)
  const prevEl = useRef<number | null>(null)

  // Sized to the head (the skull is roughly this fraction of body height).
  const baseR = unit * 0.034
  const topR = unit * 0.028
  const fezH = unit * 0.058
  const fezCenterY = fezH * 0.12       // sit mostly above the crown, a little sunk
  const topY = fezCenterY + fezH * 0.5 // flat top of the fez

  useFrame(({ camera, clock }, dtRaw) => {
    const tassel = tasselRef.current
    if (!tassel) return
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

    const k = 26, damp = 4.5
    const sideImpulse = THREE.MathUtils.clamp(dAz * 7, -0.7, 0.7)
    const foreImpulse = THREE.MathUtils.clamp(-dEl * 7, -0.7, 0.7)
    sideS.current.v += (-k * sideS.current.a - damp * sideS.current.v) * dt + sideImpulse
    sideS.current.a += sideS.current.v * dt
    foreS.current.v += (-k * foreS.current.a - damp * foreS.current.v) * dt + foreImpulse
    foreS.current.a += foreS.current.v * dt

    const t = clock.elapsedTime
    tassel.rotation.z = sideS.current.a + Math.sin(t * 1.5) * 0.06
    tassel.rotation.x = foreS.current.a + Math.cos(t * 1.2) * 0.05
  })

  return (
    <group position={position}>
      {/* Fez body: a truncated cone, wider at the base, with a flat top. */}
      <mesh position={[0, fezCenterY, 0]}>
        <cylinderGeometry args={[topR, baseR, fezH, 32, 1, false]} />
        {feltMaterial(FELT)}
      </mesh>
      {/* A hair-thin darker disc reads as the felt flat top. */}
      <mesh position={[0, topY + 0.0001, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[topR, 32]} />
        {feltMaterial(FELT_TOP, 0.85)}
      </mesh>

      {/* Tassel: a black button at the top centre, a cord draping down the back,
          and a frayed tuft on the end. The whole group swings from the spring. */}
      <group ref={tasselRef} position={[0, topY, 0]}>
        <mesh position={[0, 0, 0]}>
          <sphereGeometry args={[topR * 0.16, 10, 8]} />
          {feltMaterial(TASSEL, 0.7)}
        </mesh>
        {/* cord: a thin cylinder leaning back and down */}
        <mesh position={[0, -fezH * 0.5, -baseR * 0.45]} rotation={[0.5, 0, 0]}>
          <cylinderGeometry args={[topR * 0.05, topR * 0.05, fezH * 1.15, 6]} />
          {feltMaterial(TASSEL, 0.7)}
        </mesh>
        {/* frayed tuft at the end of the cord */}
        <mesh position={[0, -fezH * 1.0, -baseR * 0.95]}>
          <coneGeometry args={[topR * 0.22, fezH * 0.55, 8]} />
          {feltMaterial(TASSEL, 0.95)}
        </mesh>
        <mesh position={[0, -fezH * 1.32, -baseR * 1.05]}>
          <coneGeometry args={[topR * 0.12, fezH * 0.3, 6]} />
          {feltMaterial(TASSEL, 0.95)}
        </mesh>
      </group>
    </group>
  )
}
