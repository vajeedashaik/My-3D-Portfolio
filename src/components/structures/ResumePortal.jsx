import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text } from '@react-three/drei'

const PURPLE  = '#7c3aed'
const MAGENTA = '#a855f7'
const GOLD    = '#f59e0b'

export default function ResumePortal() {
  const matRef   = useRef()
  const rune1    = useRef()
  const rune2    = useRef()
  const rune3    = useRef()
  const circleRef = useRef()
  const btnRef   = useRef()

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (matRef.current) {
      matRef.current.opacity = 0.55 + 0.3 * Math.sin(t * 2.5)
      matRef.current.emissiveIntensity = 1.0 + 0.6 * Math.sin(t * 2.5)
    }
    if (rune1.current) rune1.current.rotation.y = t * 0.6
    if (rune2.current) rune2.current.rotation.y = -t * 0.5
    if (rune3.current) rune3.current.rotation.z = t * 0.4
    if (circleRef.current) {
      circleRef.current.rotation.z = t * 0.3
      circleRef.current.material.emissiveIntensity = 0.4 + 0.3 * Math.sin(t * 1.5)
    }
    if (btnRef.current) {
      btnRef.current.emissiveIntensity = 0.6 + 0.5 * Math.sin(t * 2.2)
    }
  })

  return (
    <group position={[2, 0, -26]}>
      {/* ── Stone base / altar ── */}
      <mesh position={[0, 0.25, 0]} receiveShadow castShadow frustumCulled={false}>
        <boxGeometry args={[5, 0.5, 3]} />
        <meshStandardMaterial color="#2a1f3a" roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.55, 0]} frustumCulled={false}>
        <boxGeometry args={[3.8, 0.12, 2]} />
        <meshStandardMaterial color={PURPLE} emissive={PURPLE} emissiveIntensity={0.8} />
      </mesh>

      {/* ── Magic circle on ground ── */}
      <mesh
        ref={circleRef}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.01, 0]}
        frustumCulled={false}
      >
        <ringGeometry args={[2.0, 2.3, 32]} />
        <meshStandardMaterial color={MAGENTA} emissive={MAGENTA} emissiveIntensity={0.4} transparent opacity={0.7} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]} frustumCulled={false}>
        <ringGeometry args={[1.0, 1.15, 32]} />
        <meshStandardMaterial color={GOLD} emissive={GOLD} emissiveIntensity={0.5} transparent opacity={0.6} />
      </mesh>
      {/* Magic circle rune dots */}
      {Array.from({ length: 8 }, (_, i) => {
        const angle = (i / 8) * Math.PI * 2
        return (
          <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[Math.cos(angle) * 2.15, 0.03, Math.sin(angle) * 2.15]} frustumCulled={false}>
            <circleGeometry args={[0.1, 8]} />
            <meshStandardMaterial color={GOLD} emissive={GOLD} emissiveIntensity={1.0} transparent opacity={0.85} />
          </mesh>
        )
      })}

      {/* ── Main pillars ── */}
      {[[-1.8, 2.4, 0], [1.8, 2.4, 0]].map(([x, y, z], i) => (
        <group key={i} position={[x, y, z]}>
          <mesh castShadow frustumCulled={false}>
            <boxGeometry args={[0.5, 4.8, 0.5]} />
            <meshStandardMaterial color="#1a0f2a" roughness={0.7} />
          </mesh>
          {/* Pillar rune bands */}
          {[0, 1.2, -1.2].map((dy, j) => (
            <mesh key={j} position={[0, dy, 0]} frustumCulled={false}>
              <boxGeometry args={[0.6, 0.2, 0.6]} />
              <meshStandardMaterial color={PURPLE} emissive={PURPLE} emissiveIntensity={1.0} />
            </mesh>
          ))}
        </group>
      ))}

      {/* ── Top arch bar ── */}
      <mesh position={[0, 5.1, 0]} castShadow frustumCulled={false}>
        <boxGeometry args={[4.2, 0.55, 0.55]} />
        <meshStandardMaterial color="#1a0f2a" roughness={0.7} />
      </mesh>
      <mesh position={[0, 5.1, 0]} frustumCulled={false}>
        <boxGeometry args={[3.8, 0.24, 0.65]} />
        <meshStandardMaterial color={MAGENTA} emissive={MAGENTA} emissiveIntensity={1.0} />
      </mesh>

      {/* ── Bottom bar ── */}
      <mesh position={[0, 0.6, 0]} castShadow frustumCulled={false}>
        <boxGeometry args={[4.2, 0.4, 0.5]} />
        <meshStandardMaterial color="#1a0f2a" roughness={0.7} />
      </mesh>

      {/* ── Portal swirl (interactive — bigger & brighter) ── */}
      <mesh
        position={[0, 2.9, 0]}
        frustumCulled={false}
        userData={{ interactive: true, action: 'resume', label: 'Resume' }}
      >
        <planeGeometry args={[3.4, 4.8]} />
        <meshStandardMaterial
          ref={matRef}
          color={PURPLE}
          emissive={MAGENTA}
          emissiveIntensity={1.0}
          transparent
          opacity={0.6}
        />
      </mesh>

      {/* Inner portal shimmer */}
      <mesh position={[0, 2.9, 0.06]} frustumCulled={false}>
        <planeGeometry args={[2.8, 4.1]} />
        <meshStandardMaterial color={MAGENTA} emissive={MAGENTA} emissiveIntensity={0.5} transparent opacity={0.25} />
      </mesh>

      {/* INTERACT label inside portal */}
      <Text position={[0, 2.9, 0.12]} fontSize={0.28} color="#ffffff" anchorX="center" anchorY="middle"
        outlineWidth={0.03} outlineColor="#1a0030">
        [ CLICK ]{'\n'}Resume
      </Text>

      {/* ── Floating rune stones ── */}
      <group ref={rune1} position={[-2.8, 1.0, 0.8]}>
        <mesh castShadow frustumCulled={false}>
          <boxGeometry args={[0.5, 0.7, 0.18]} />
          <meshStandardMaterial color="#2a1f3a" roughness={0.6} />
        </mesh>
        <mesh position={[0, 0, 0.1]} frustumCulled={false}>
          <planeGeometry args={[0.3, 0.5]} />
          <meshStandardMaterial color={GOLD} emissive={GOLD} emissiveIntensity={1.2} />
        </mesh>
      </group>

      <group ref={rune2} position={[2.8, 1.3, 0.6]}>
        <mesh castShadow frustumCulled={false}>
          <boxGeometry args={[0.45, 0.65, 0.18]} />
          <meshStandardMaterial color="#2a1f3a" roughness={0.6} />
        </mesh>
        <mesh position={[0, 0, 0.1]} frustumCulled={false}>
          <planeGeometry args={[0.28, 0.45]} />
          <meshStandardMaterial color={MAGENTA} emissive={MAGENTA} emissiveIntensity={1.2} />
        </mesh>
      </group>

      <group ref={rune3} position={[0, 6.5, 0]}>
        <mesh frustumCulled={false}>
          <octahedronGeometry args={[0.45, 0]} />
          <meshStandardMaterial color={GOLD} emissive={GOLD} emissiveIntensity={2.5} metalness={0.6} />
        </mesh>
        <pointLight intensity={1.2} distance={7} color={GOLD} />
      </group>

      {/* ── Portal glow lights ── */}
      <pointLight position={[0, 2.9, 0.8]} intensity={1.0} distance={7} color={MAGENTA} />
      <pointLight position={[0, 2.9, -0.8]} intensity={0.6} distance={5} color={PURPLE} />
      <pointLight position={[0, 0.3, 0]} intensity={0.5} distance={5} color={GOLD} />

      {/* ── Entrance button below portal ── */}
      <mesh
        position={[0, 0.28, 1.55]}
        frustumCulled={false}
        userData={{ interactive: true, action: 'resume', label: 'Resume' }}
      >
        <boxGeometry args={[2.6, 0.5, 0.15]} />
        <meshStandardMaterial
          ref={btnRef}
          color={GOLD}
          emissive={GOLD}
          emissiveIntensity={0.6}
          transparent
          opacity={0.75}
        />
      </mesh>
      <Text position={[0, 0.28, 1.65]} fontSize={0.17} color="#1a0800" anchorX="center" anchorY="middle"
        outlineWidth={0.015} outlineColor="#1a0800">
        Open Resume Portal
      </Text>

      {/* ── Sign ── */}
      <mesh position={[0, -0.05, 1.8]} frustumCulled={false}>
        <boxGeometry args={[2.6, 0.52, 0.14]} />
        <meshStandardMaterial color="#1a0f2a" />
      </mesh>
      <Text position={[0, -0.05, 1.9]} fontSize={0.22} color={GOLD} anchorX="center" anchorY="middle"
        outlineWidth={0.02} outlineColor="#000000">
        Resume Portal
      </Text>
    </group>
  )
}
