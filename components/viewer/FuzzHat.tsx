'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

// A fuzzy knit bobble hat that perches on the figure's head. It is real 3D
// geometry parented to the body, so it rotates, zooms and pans with the model
// naturally (unlike the old 2D face overlay, it has no front/back to fight).
// The dangling tail swings with a little spring physics whenever the view moves.

const KNIT = '#c0392b'    // cozy knit red
const BRIM = '#f2efe6'    // off-white folded brim
const POM = '#fafafa'     // fuzzy white pom-pom

function knitMaterial(color: string, roughness = 0.95) {
  return <meshStandardMaterial color={color} roughness={roughness} metalness={0} />
}

interface FuzzHatProps {
  // Crown anchor in the body's local coordinates, and a body-height unit the
  // hat sizes itself from so it scales with the figure.
  position: [number, number, number]
  unit: number
}

export function FuzzHat({ position, unit }: FuzzHatProps) {
  const tailRef = useRef<THREE.Group>(null)
  // Swing state: angle + angular velocity on two axes (side-to-side, fore-aft).
  const sideS = useRef({ a: 0, v: 0 })
  const foreS = useRef({ a: 0, v: 0 })
  const prevAz = useRef<number | null>(null)
  const prevEl = useRef<number | null>(null)

  const r = unit * 0.072 // cap radius, derived from body height

  useFrame(({ camera, clock }, dtRaw) => {
    const tail = tailRef.current
    if (!tail) return
    const dt = Math.min(dtRaw, 1 / 30) // clamp so a stutter can't explode the spring

    // Camera orbit angles; their per-frame change is what "shakes" the tail.
    const az = Math.atan2(camera.position.x, camera.position.z)
    const el = Math.atan2(camera.position.y, Math.hypot(camera.position.x, camera.position.z))
    if (prevAz.current === null) { prevAz.current = az; prevEl.current = el }
    let dAz = az - (prevAz.current ?? az)
    if (dAz > Math.PI) dAz -= 2 * Math.PI
    if (dAz < -Math.PI) dAz += 2 * Math.PI
    const dEl = el - (prevEl.current ?? el)
    prevAz.current = az
    prevEl.current = el

    // Spring-damper pulling the tail back to rest, plus an impulse from motion.
    const k = 26, damp = 4.5
    const sideImpulse = THREE.MathUtils.clamp(dAz * 7, -0.6, 0.6)
    const foreImpulse = THREE.MathUtils.clamp(-dEl * 7, -0.6, 0.6)
    sideS.current.v += (-k * sideS.current.a - damp * sideS.current.v) * dt + sideImpulse
    sideS.current.a += sideS.current.v * dt
    foreS.current.v += (-k * foreS.current.a - damp * foreS.current.v) * dt + foreImpulse
    foreS.current.a += foreS.current.v * dt

    // A gentle idle bob so the tail always looks alive.
    const t = clock.elapsedTime
    tail.rotation.z = sideS.current.a + Math.sin(t * 1.5) * 0.05
    tail.rotation.x = foreS.current.a + Math.cos(t * 1.2) * 0.04
  })

  return (
    <group position={position}>
      {/* Cap dome, sunk slightly onto the crown so it reads as worn. */}
      <mesh position={[0, -r * 0.15, 0]} scale={[1, 0.82, 1]}>
        <sphereGeometry args={[r, 22, 18, 0, Math.PI * 2, 0, Math.PI * 0.6]} />
        {knitMaterial(KNIT)}
      </mesh>

      {/* Folded brim band around the base. */}
      <mesh position={[0, -r * 0.55, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[r * 0.98, r * 0.17, 14, 32]} />
        {knitMaterial(BRIM, 0.9)}
      </mesh>

      {/* Swinging tail: pivots at the top-back of the cap and droops down-back.
          The whole group rotates from the spring, jiggling the pom on the end. */}
      <group ref={tailRef} position={[0, r * 0.45, -r * 0.25]}>
        <mesh position={[0, -r * 0.45, -r * 0.2]}>
          <sphereGeometry args={[r * 0.2, 12, 10]} />
          {knitMaterial(KNIT)}
        </mesh>
        <mesh position={[0, -r * 0.95, -r * 0.42]}>
          <sphereGeometry args={[r * 0.16, 12, 10]} />
          {knitMaterial(KNIT)}
        </mesh>
        <mesh position={[0, -r * 1.4, -r * 0.62]}>
          <sphereGeometry args={[r * 0.13, 12, 10]} />
          {knitMaterial(KNIT)}
        </mesh>
        {/* Fuzzy pom-pom: a low-detail icosahedron reads as a soft tuft. */}
        <mesh position={[0, -r * 1.9, -r * 0.84]}>
          <icosahedronGeometry args={[r * 0.34, 1]} />
          {knitMaterial(POM, 1)}
        </mesh>
      </group>
    </group>
  )
}
