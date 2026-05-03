import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text } from '@react-three/drei'
import Block from '../blocks/Block'

const WALL    = '#8B6914'
const ROOF    = '#8B2500'
const FRAME   = '#5a3a0a'
const GLASS   = '#a8d8f0'
const CHIMNEY = '#888888'
const STEP    = '#aa9977'
const FENCE   = '#6B4226'
const ORANGE  = '#f97316'

export default function AboutHouse() {
  const glowRef = useRef()
  const matRef  = useRef()

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (glowRef.current) {
      glowRef.current.position.z = 3.18 + Math.sin(t * 2.2) * 0.03
    }
    if (matRef.current) {
      matRef.current.emissiveIntensity = 0.3 + 0.25 * Math.sin(t * 2.2)
      matRef.current.opacity = 0.28 + 0.18 * Math.sin(t * 2.2)
    }
  })

  return (
    <group position={[-13, 0, -5]}>
      {/* ── Walls ── */}
      <Block position={[0,  2.5, -3]} size={[6,   5,   0.4]} color={WALL} castShadow receiveShadow />
      <Block position={[-3, 2.5,  0]} size={[0.4, 5,   6  ]} color={WALL} castShadow receiveShadow />
      <Block position={[3,  2.5,  0]} size={[0.4, 5,   6  ]} color={WALL} castShadow receiveShadow />
      <Block position={[-1.8, 2.5, 3]} size={[2.4, 5, 0.4]} color={WALL} castShadow receiveShadow />
      <Block position={[1.8,  2.5, 3]} size={[2.4, 5, 0.4]} color={WALL} castShadow receiveShadow />
      <Block position={[0,   3.6, 3]}  size={[1.2, 2.8, 0.4]} color={WALL} castShadow receiveShadow />

      {/* ── Roof layers ── */}
      <Block position={[0, 5.2, 0]}    size={[6.8, 0.4, 6.8]}   color={ROOF} castShadow />
      <Block position={[0, 5.5, 0]}    size={[5.6, 0.35, 5.6]}  color="#7a2000" castShadow />
      <Block position={[0, 5.78, 0]}   size={[4.2, 0.3,  4.2]}  color={ROOF} castShadow />
      <Block position={[0, 5.2, 3.6]}  size={[6.8, 0.25, 0.6]}  color={ROOF} castShadow />
      <Block position={[0, 5.2, -3.6]} size={[6.8, 0.25, 0.6]}  color={ROOF} castShadow />

      {/* ── Chimney ── */}
      <Block position={[1.8, 6.2, -1.5]}  size={[0.65, 2.4, 0.65]} color={CHIMNEY} castShadow />
      <Block position={[1.8, 7.45, -1.5]} size={[0.85, 0.2, 0.85]} color="#666" castShadow />
      <mesh position={[1.8, 7.7, -1.5]}>
        <torusGeometry args={[0.3, 0.06, 6, 8]} />
        <meshStandardMaterial color="#aaa" transparent opacity={0.5} />
      </mesh>

      {/* ── Windows ── */}
      <Block position={[-1.55, 3.0, 3.18]} size={[0.88, 0.88, 0.06]} color={FRAME} />
      <Block position={[-1.55, 3.0, 3.22]} size={[0.72, 0.72, 0.04]} color={GLASS} />
      <Block position={[ 1.55, 3.0, 3.18]} size={[0.88, 0.88, 0.06]} color={FRAME} />
      <Block position={[ 1.55, 3.0, 3.22]} size={[0.72, 0.72, 0.04]} color={GLASS} />
      <mesh position={[-1.55, 3.0, 3.23]} frustumCulled={false}>
        <planeGeometry args={[0.6, 0.6]} />
        <meshStandardMaterial color={GLASS} emissive={GLASS} emissiveIntensity={0.7} transparent opacity={0.75} />
      </mesh>
      <mesh position={[1.55, 3.0, 3.23]} frustumCulled={false}>
        <planeGeometry args={[0.6, 0.6]} />
        <meshStandardMaterial color={GLASS} emissive={GLASS} emissiveIntensity={0.7} transparent opacity={0.75} />
      </mesh>

      {/* Window flower boxes */}
      <mesh position={[-1.55, 2.56, 3.28]} frustumCulled={false}>
        <boxGeometry args={[0.9, 0.2, 0.22]} />
        <meshStandardMaterial color="#6B4226" roughness={0.85} />
      </mesh>
      <mesh position={[1.55, 2.56, 3.28]} frustumCulled={false}>
        <boxGeometry args={[0.9, 0.2, 0.22]} />
        <meshStandardMaterial color="#6B4226" roughness={0.85} />
      </mesh>
      {/* Flower box blooms */}
      {[[-1.85, 2.7, 3.3], [-1.55, 2.72, 3.3], [-1.25, 2.7, 3.3]].map(([x, y, z], i) => (
        <mesh key={`lf${i}`} position={[x, y, z]}>
          <boxGeometry args={[0.18, 0.18, 0.08]} />
          <meshStandardMaterial color={['#ff6b6b','#ffcc00','#ff69b4'][i]} emissive={['#ff6b6b','#ffcc00','#ff69b4'][i]} emissiveIntensity={0.5} />
        </mesh>
      ))}
      {[[1.25, 2.7, 3.3], [1.55, 2.72, 3.3], [1.85, 2.7, 3.3]].map(([x, y, z], i) => (
        <mesh key={`rf${i}`} position={[x, y, z]}>
          <boxGeometry args={[0.18, 0.18, 0.08]} />
          <meshStandardMaterial color={['#ff69b4','#ffcc00','#ff6b6b'][i]} emissive={['#ff69b4','#ffcc00','#ff6b6b'][i]} emissiveIntensity={0.5} />
        </mesh>
      ))}

      {/* Side window */}
      <Block position={[3.18, 2.8, -0.5]} size={[0.06, 0.88, 0.88]} color={FRAME} />
      <Block position={[3.22, 2.8, -0.5]} size={[0.04, 0.72, 0.72]} color={GLASS} />

      {/* ── Front step ── */}
      <Block position={[0, 0.12, 3.65]}  size={[1.8, 0.24, 0.7]} color={STEP} castShadow receiveShadow />
      <Block position={[0, 0.06, 4.2]}   size={[2.4, 0.12, 0.6]} color={STEP} castShadow receiveShadow />

      {/* ── Corner trim ── */}
      <Block position={[-3, 2.5, 3]} size={[0.25, 5, 0.25]} color={FRAME} castShadow />
      <Block position={[ 3, 2.5, 3]} size={[0.25, 5, 0.25]} color={FRAME} castShadow />
      <Block position={[-3, 2.5,-3]} size={[0.25, 5, 0.25]} color={FRAME} castShadow />
      <Block position={[ 3, 2.5,-3]} size={[0.25, 5, 0.25]} color={FRAME} castShadow />

      {/* ── Garden fence ── */}
      {[-4.5, -3, -1.5, 0, 1.5, 3, 4.5].map((x) => (
        <mesh key={x} position={[x, 0.5, 5]}>
          <boxGeometry args={[0.15, 1.0, 0.15]} />
          <meshStandardMaterial color={FENCE} roughness={0.9} />
        </mesh>
      ))}
      <mesh position={[0, 0.8, 5]} frustumCulled={false}>
        <boxGeometry args={[9.2, 0.15, 0.15]} />
        <meshStandardMaterial color={FENCE} roughness={0.9} />
      </mesh>

      {/* Gate posts */}
      <mesh position={[-0.7, 0.9, 5]} castShadow>
        <boxGeometry args={[0.2, 1.8, 0.2]} />
        <meshStandardMaterial color="#4a2a08" roughness={0.85} />
      </mesh>
      <mesh position={[0.7, 0.9, 5]} castShadow>
        <boxGeometry args={[0.2, 1.8, 0.2]} />
        <meshStandardMaterial color="#4a2a08" roughness={0.85} />
      </mesh>

      {/* ── Lantern on post ── */}
      <mesh position={[4, 1.2, 4.8]} castShadow>
        <boxGeometry args={[0.15, 1.4, 0.15]} />
        <meshStandardMaterial color={FENCE} />
      </mesh>
      <mesh position={[4, 2.1, 4.8]}>
        <boxGeometry args={[0.4, 0.45, 0.4]} />
        <meshStandardMaterial color="#333" />
      </mesh>
      <mesh position={[4, 2.1, 4.8]}>
        <boxGeometry args={[0.28, 0.35, 0.28]} />
        <meshStandardMaterial color="#ffcc44" emissive="#ffcc44" emissiveIntensity={1.4} />
      </mesh>
      <pointLight position={[4, 2.1, 4.8]} intensity={0.7} distance={6} color="#ffd080" />

      {/* Second lantern post (left) */}
      <mesh position={[-4, 1.2, 4.8]} castShadow>
        <boxGeometry args={[0.15, 1.4, 0.15]} />
        <meshStandardMaterial color={FENCE} />
      </mesh>
      <mesh position={[-4, 2.1, 4.8]}>
        <boxGeometry args={[0.4, 0.45, 0.4]} />
        <meshStandardMaterial color="#333" />
      </mesh>
      <mesh position={[-4, 2.1, 4.8]}>
        <boxGeometry args={[0.28, 0.35, 0.28]} />
        <meshStandardMaterial color="#ffcc44" emissive="#ffcc44" emissiveIntensity={1.4} />
      </mesh>
      <pointLight position={[-4, 2.1, 4.8]} intensity={0.7} distance={6} color="#ffd080" />

      {/* ── Sign above door ── */}
      <mesh position={[0, 5.8, 3.25]} castShadow frustumCulled={false}>
        <boxGeometry args={[2.8, 0.6, 0.18]} />
        <meshStandardMaterial color="#C8A96E" roughness={0.75} />
      </mesh>
      <Text position={[0, 5.8, 3.35]} fontSize={0.22} color="#2a1a00" anchorX="center" anchorY="middle">
        About Me
      </Text>

      {/* ── INTERACTIVE ENTRANCE — glowing door portal ── */}
      {/* Main clickable door area (large, hard to miss) */}
      <mesh
        ref={glowRef}
        position={[0, 1.1, 3.18]}
        frustumCulled={false}
        userData={{ interactive: true, action: 'about', label: 'About Me' }}
      >
        <planeGeometry args={[1.1, 2.2]} />
        <meshStandardMaterial
          ref={matRef}
          color={ORANGE}
          emissive={ORANGE}
          emissiveIntensity={0.3}
          transparent
          opacity={0.28}
        />
      </mesh>

      {/* Bright door frame highlight */}
      {[[-0.58, 1.1, 3.17], [0.58, 1.1, 3.17]].map(([x, y, z], i) => (
        <mesh key={i} position={[x, y, z]} frustumCulled={false}>
          <boxGeometry args={[0.1, 2.3, 0.06]} />
          <meshStandardMaterial color={ORANGE} emissive={ORANGE} emissiveIntensity={1.2} />
        </mesh>
      ))}
      <mesh position={[0, 2.3, 3.17]} frustumCulled={false}>
        <boxGeometry args={[1.3, 0.1, 0.06]} />
        <meshStandardMaterial color={ORANGE} emissive={ORANGE} emissiveIntensity={1.2} />
      </mesh>

      {/* CLICK prompt sign above door */}
      <mesh position={[0, 3.08, 3.3]} castShadow frustumCulled={false}>
        <boxGeometry args={[2.6, 0.58, 0.16]} />
        <meshStandardMaterial color="#1a0800" />
      </mesh>
      <Text position={[0, 3.08, 3.4]} fontSize={0.18} color={ORANGE} anchorX="center" anchorY="middle"
        outlineWidth={0.02} outlineColor="#000000">
        [ CLICK ] About Me
      </Text>

      {/* Orange welcome mat */}
      <mesh rotation={[-Math.PI/2, 0, 0]} position={[0, 0.02, 3.95]} receiveShadow frustumCulled={false}>
        <planeGeometry args={[1.7, 0.9]} />
        <meshStandardMaterial color={ORANGE} emissive={ORANGE} emissiveIntensity={0.45} />
      </mesh>

      {/* Entry glow light */}
      <pointLight position={[0, 2.2, 3.8]} intensity={1.0} distance={5} color={ORANGE} />

      {/* Mailbox near gate */}
      <mesh position={[3.4, 0.7, 5.2]} castShadow frustumCulled={false}>
        <boxGeometry args={[0.35, 0.28, 0.55]} />
        <meshStandardMaterial color="#c41a1a" roughness={0.7} />
      </mesh>
      <mesh position={[3.4, 0.58, 5.2]} castShadow frustumCulled={false}>
        <boxGeometry args={[0.12, 0.6, 0.12]} />
        <meshStandardMaterial color={FENCE} roughness={0.9} />
      </mesh>
    </group>
  )
}
