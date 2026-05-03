import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text } from '@react-three/drei'
import Block from '../blocks/Block'

const FLOORS = [
  { color: '#3b82f6', emissive: '#1a50c0', label: 'Frontend' },
  { color: '#22c55e', emissive: '#0e7a30', label: 'Backend'  },
  { color: '#f97316', emissive: '#c05010', label: 'AI & ML'  },
  { color: '#a855f7', emissive: '#6020b0', label: 'Cloud'    },
]

export default function SkillsTower() {
  const gemRef  = useRef()
  const btnRef  = useRef()
  const plateRef = useRef()

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (gemRef.current) {
      gemRef.current.rotation.y = t * 0.8
      gemRef.current.position.y = 17.5 + Math.sin(t * 1.5) * 0.3
    }
    if (btnRef.current) {
      btnRef.current.emissiveIntensity = 0.5 + 0.4 * Math.sin(t * 2.0)
    }
    if (plateRef.current) {
      plateRef.current.emissiveIntensity = 0.3 + 0.25 * Math.sin(t * 1.8)
    }
  })

  const planes = useMemo(() => FLOORS.map(({ color }, i) => (
    <mesh
      key={i}
      position={[0, i * 4 + 2.5, 2.1]}
      frustumCulled={false}
      userData={{ interactive: true, action: 'skills', label: 'Skills' }}
    >
      <planeGeometry args={[1.8, 2.8]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.7} transparent opacity={0.9} />
    </mesh>
  )), [])

  return (
    <group position={[-2, 0, -17]}>
      {/* ── Tower base platform ── */}
      <mesh position={[0, 0.15, 0]} receiveShadow frustumCulled={false}>
        <boxGeometry args={[7, 0.3, 7]} />
        <meshStandardMaterial color="#2a2a3a" roughness={0.8} />
      </mesh>

      {/* ── Glowing base ring ── */}
      <mesh position={[0, 0.32, 0]} frustumCulled={false}>
        <boxGeometry args={[7.2, 0.08, 7.2]} />
        <meshStandardMaterial color="#a855f7" emissive="#a855f7" emissiveIntensity={0.6} />
      </mesh>

      {/* ── Floors ── */}
      {FLOORS.map(({ color, emissive, label }, i) => (
        <group key={i} position={[0, i * 4, 0]}>
          {/* Main floor block */}
          <mesh position={[0, 2.2, 0]} castShadow receiveShadow frustumCulled={false}>
            <boxGeometry args={[4.2, 4, 4.2]} />
            <meshStandardMaterial color={color} roughness={0.6} />
          </mesh>
          {/* Emissive trim ring */}
          <mesh position={[0, 4.05, 0]} frustumCulled={false}>
            <boxGeometry args={[4.6, 0.14, 4.6]} />
            <meshStandardMaterial color={emissive} emissive={emissive} emissiveIntensity={1.1} />
          </mesh>
          {/* Corner gems */}
          {[[-2.3, -2.3], [2.3, -2.3], [-2.3, 2.3], [2.3, 2.3]].map(([x, z], j) => (
            <mesh key={j} position={[x, 2.2, z]} frustumCulled={false}>
              <boxGeometry args={[0.3, 0.5, 0.3]} />
              <meshStandardMaterial color={emissive} emissive={emissive} emissiveIntensity={1.4} />
            </mesh>
          ))}
          {/* Floor label on the visible face */}
          <Text position={[0, 2.2, 2.15]} fontSize={0.32} color="#ffffff" anchorX="center" anchorY="middle"
            outlineWidth={0.03} outlineColor="#000000">
            {label}
          </Text>
          <pointLight position={[0, 2.5, 0]} intensity={0.4} distance={6} color={color} />
        </group>
      ))}

      {/* ── Top cap ── */}
      <mesh position={[0, 16.3, 0]} castShadow frustumCulled={false}>
        <boxGeometry args={[3, 0.5, 3]} />
        <meshStandardMaterial color="#1a1a2a" roughness={0.5} />
      </mesh>
      <mesh position={[0, 16.8, 0]} castShadow frustumCulled={false}>
        <boxGeometry args={[2, 0.5, 2]} />
        <meshStandardMaterial color="#2a2a3a" roughness={0.5} />
      </mesh>

      {/* ── Rotating gem on top ── */}
      <group ref={gemRef} position={[0, 17.5, 0]}>
        <mesh castShadow frustumCulled={false}>
          <octahedronGeometry args={[0.7, 0]} />
          <meshStandardMaterial
            color="#c084fc"
            emissive="#9050e0"
            emissiveIntensity={2.2}
            metalness={0.8}
            roughness={0.1}
          />
        </mesh>
        <pointLight intensity={1.5} distance={10} color="#c084fc" />
      </group>

      {/* ── Interactive entry door planes ── */}
      {planes}

      {/* ── Large glowing ENTER button at base ── */}
      <mesh
        position={[0, 0.7, 3.2]}
        frustumCulled={false}
        userData={{ interactive: true, action: 'skills', label: 'Skills' }}
      >
        <boxGeometry args={[2.8, 1.0, 0.15]} />
        <meshStandardMaterial
          ref={btnRef}
          color="#a855f7"
          emissive="#a855f7"
          emissiveIntensity={0.5}
          transparent
          opacity={0.7}
        />
      </mesh>
      <Text position={[0, 0.7, 3.3]} fontSize={0.2} color="#ffffff" anchorX="center" anchorY="middle"
        outlineWidth={0.025} outlineColor="#1a003a">
        [ CLICK ] Open Skills
      </Text>
      <pointLight position={[0, 1.5, 3.5]} intensity={1.0} distance={6} color="#a855f7" />

      {/* Entry floor plate */}
      <mesh rotation={[-Math.PI/2, 0, 0]} position={[0, 0.31, 3.0]} frustumCulled={false}>
        <planeGeometry args={[3.0, 1.5]} />
        <meshStandardMaterial
          ref={plateRef}
          color="#a855f7"
          emissive="#a855f7"
          emissiveIntensity={0.3}
          transparent
          opacity={0.5}
        />
      </mesh>

      {/* ── Tower sign ── */}
      <mesh position={[0, 17.2, 0]} castShadow frustumCulled={false}>
        <boxGeometry args={[3.8, 0.55, 0.18]} />
        <meshStandardMaterial color="#1a1a2a" />
      </mesh>
      <Text position={[0, 17.2, 0.12]} fontSize={0.28} color="#c084fc" anchorX="center" anchorY="middle"
        outlineWidth={0.02} outlineColor="#000000">
        Skills Tower
      </Text>
    </group>
  )
}
