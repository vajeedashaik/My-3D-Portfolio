import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text } from '@react-three/drei'
import Block from '../blocks/Block'

const WALL   = '#3a3a50'
const ACCENT = '#1a8bff'
const SCREEN = '#050514'
const DARK   = '#252535'
const TRIM   = '#5a5a7a'

const SCREEN_X = [-3, 0, 3]

export default function ProjectsLab() {
  const pulseRefs = useRef([null, null, null])
  const btnRef = useRef()

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    pulseRefs.current.forEach((mat, i) => {
      if (mat) {
        mat.emissiveIntensity = 0.9 + 0.7 * Math.sin(t * 1.8 + i * 1.1)
        mat.opacity = 0.25 + 0.15 * Math.sin(t * 1.8 + i * 1.1)
      }
    })
    if (btnRef.current) {
      btnRef.current.emissiveIntensity = 0.7 + 0.5 * Math.sin(t * 2.0)
    }
  })

  const screens = useMemo(() => SCREEN_X.map((x, idx) => (
    <mesh
      key={x}
      position={[x, 2.2, 4.28]}
      frustumCulled={false}
      userData={{ interactive: true, action: 'projects', label: 'Projects' }}
    >
      <planeGeometry args={[2.1, 1.8]} />
      <meshStandardMaterial color={SCREEN} emissive="#0a2560" emissiveIntensity={1.2} />
    </mesh>
  )), [])

  return (
    <group position={[13, 0, -5]}>
      {/* ── Main walls ── */}
      <Block position={[0,  2.2, -4.2]} size={[10, 4.4, 0.4]} color={WALL} castShadow receiveShadow />
      <Block position={[-5, 2.2,  0]}   size={[0.4, 4.4, 8.4]} color={WALL} castShadow receiveShadow />
      <Block position={[5,  2.2,  0]}   size={[0.4, 4.4, 8.4]} color={WALL} castShadow receiveShadow />
      <Block position={[0,  2.2,  4.2]} size={[10, 4.4, 0.4]}  color={WALL} castShadow receiveShadow />

      {/* ── Roof ── */}
      <Block position={[0, 4.6, 0]} size={[10.6, 0.4, 8.8]} color={DARK} castShadow receiveShadow />

      {/* ── Accent stripes ── */}
      <Block position={[0, 4.45, 4.35]}  size={[10.6, 0.35, 0.12]} color={ACCENT} />
      <Block position={[0, 4.45, -4.35]} size={[10.6, 0.35, 0.12]} color={ACCENT} />
      <Block position={[-5.2, 4.45, 0]}  size={[0.12, 0.35, 8.8]}  color={ACCENT} />
      <Block position={[5.2,  4.45, 0]}  size={[0.12, 0.35, 8.8]}  color={ACCENT} />

      {/* ── Glowing floor lines ── */}
      {[-3, 0, 3].map((x) => (
        <mesh key={x} rotation={[-Math.PI / 2, 0, 0]} position={[x, 0.015, 0]} frustumCulled={false}>
          <planeGeometry args={[0.1, 7.6]} />
          <meshStandardMaterial color={ACCENT} emissive={ACCENT} emissiveIntensity={0.6} transparent opacity={0.7} />
        </mesh>
      ))}

      {/* ── Floor accent ── */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]} receiveShadow frustumCulled={false}>
        <planeGeometry args={[9.6, 8]} />
        <meshStandardMaterial color="#1e1e2e" roughness={0.9} />
      </mesh>

      {/* ── Antenna tower on roof ── */}
      <mesh position={[0, 5.2, -2]} castShadow frustumCulled={false}>
        <cylinderGeometry args={[0.05, 0.08, 1.6, 6]} />
        <meshStandardMaterial color={TRIM} metalness={0.6} roughness={0.4} />
      </mesh>
      <mesh position={[0, 6.1, -2]} frustumCulled={false}>
        <sphereGeometry args={[0.14, 8, 8]} />
        <meshStandardMaterial color={ACCENT} emissive={ACCENT} emissiveIntensity={2.0} />
      </mesh>
      <pointLight position={[0, 6.1, -2]} intensity={0.6} distance={5} color={ACCENT} />

      {/* ── Corner pillars ── */}
      {[[-4.8, -3.9], [4.8, -3.9], [-4.8, 3.9], [4.8, 3.9]].map(([x, z], i) => (
        <mesh key={i} position={[x, 2.2, z]} castShadow frustumCulled={false}>
          <boxGeometry args={[0.4, 4.6, 0.4]} />
          <meshStandardMaterial color={TRIM} metalness={0.4} roughness={0.5} />
        </mesh>
      ))}

      {/* ── Screens (interactive) ── */}
      {screens}

      {/* ── Screen frames, glows & CLICK labels ── */}
      {SCREEN_X.map((x, idx) => (
        <group key={x}>
          <mesh position={[x, 2.2, 4.22]} frustumCulled={false}>
            <boxGeometry args={[2.35, 2.05, 0.08]} />
            <meshStandardMaterial color={TRIM} metalness={0.5} roughness={0.4} />
          </mesh>
          {/* Bright screen overlay */}
          <mesh position={[x, 2.2, 4.32]} frustumCulled={false}>
            <planeGeometry args={[2.0, 1.72]} />
            <meshStandardMaterial
              ref={(el) => (pulseRefs.current[idx] = el)}
              color={ACCENT}
              emissive={ACCENT}
              emissiveIntensity={0.9}
              transparent
              opacity={0.25}
            />
          </mesh>
          {/* CLICK label on each screen */}
          <Text position={[x, 2.2, 4.38]} fontSize={0.2} color="#ffffff" anchorX="center" anchorY="middle"
            outlineWidth={0.025} outlineColor="#000033">
            [ CLICK ]
          </Text>
          <pointLight position={[x, 2.2, 5.5]} intensity={0.5} distance={4} color={ACCENT} />
        </group>
      ))}

      {/* ── Entry sign ── */}
      <mesh position={[0, 4.9, 4.28]} castShadow frustumCulled={false}>
        <boxGeometry args={[5.5, 0.55, 0.15]} />
        <meshStandardMaterial color={DARK} />
      </mesh>
      <Text position={[0, 4.9, 4.38]} fontSize={0.26} color={ACCENT} anchorX="center" anchorY="middle"
        outlineWidth={0.02} outlineColor="#000022">
        Projects Lab
      </Text>

      {/* ── Bright interactive "Enter" button at entrance ── */}
      <mesh position={[0, 0.5, 4.5]} frustumCulled={false}
        userData={{ interactive: true, action: 'projects', label: 'Projects' }}>
        <boxGeometry args={[2.8, 1.0, 0.15]} />
        <meshStandardMaterial
          ref={btnRef}
          color={ACCENT}
          emissive={ACCENT}
          emissiveIntensity={0.7}
          transparent
          opacity={0.55}
        />
      </mesh>
      <Text position={[0, 0.5, 4.6]} fontSize={0.2} color="#ffffff" anchorX="center" anchorY="middle"
        outlineWidth={0.025} outlineColor="#000033">
        Enter Projects Lab
      </Text>
      <pointLight position={[0, 1.5, 4.8]} intensity={1.0} distance={5} color={ACCENT} />

      {/* Circuit-board wall decals (back wall) */}
      {[[-3.5, 1.5], [3.5, 1.5], [-3.5, 3.2], [3.5, 3.2]].map(([x, y], i) => (
        <mesh key={i} position={[x, y, -4.15]} frustumCulled={false}>
          <planeGeometry args={[1.2, 0.8]} />
          <meshStandardMaterial color={ACCENT} emissive={ACCENT} emissiveIntensity={0.25} transparent opacity={0.4} />
        </mesh>
      ))}
    </group>
  )
}
