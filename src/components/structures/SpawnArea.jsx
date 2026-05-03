import { Text } from '@react-three/drei'
import InstancedBlocks from '../blocks/InstancedBlocks'

function pathLine(start, end, step = 1.8) {
  const dx = end[0] - start[0]
  const dz = end[2] - start[2]
  const dist = Math.sqrt(dx * dx + dz * dz)
  const count = Math.floor(dist / step)
  const positions = []
  for (let i = 1; i <= count; i++) {
    const t = i / count
    positions.push([start[0] + dx * t, start[1], start[2] + dz * t])
  }
  return positions
}

// Group sits at world [0, 0, 8].
// New structure world positions → subtract group offset:
//   AboutHouse  [-13, 0, -5]  → local [-13, 0.05, -13]
//   ProjectsLab [ 13, 0, -5]  → local [ 13, 0.05, -13]
//   SkillsTower [ -2, 0, -17] → local [ -2, 0.05, -25]
//   ResumePortal[  2, 0, -26] → local [  2, 0.05, -34]
const PATH_STONES = [
  ...pathLine([0, 0.05, -1], [-13, 0.05, -13]),
  ...pathLine([0, 0.05, -1], [ 13, 0.05, -13]),
  ...pathLine([0, 0.05, -1], [ -2, 0.05, -25]),
  ...pathLine([0, 0.05, -1], [  2, 0.05, -34]),
]

const SIGN_POSTS = [
  { pos: [-1.6, 0, -0.8], rot: 0.4,  label: '← About',    color: '#f97316' },
  { pos: [ 1.6, 0, -0.8], rot: -0.4, label: 'Projects →', color: '#3b82f6' },
  { pos: [-0.8, 0, -2.2], rot: 0.15, label: '↑ Skills',   color: '#a855f7' },
  { pos: [ 0.8, 0, -2.2], rot: -0.15, label: '↑ Resume',  color: '#22c55e' },
]

export default function SpawnArea() {
  return (
    <group position={[0, 0, 8]}>
      {/* ── Central welcome sign ── */}
      <mesh position={[0, 1.5, 0.5]} castShadow>
        <cylinderGeometry args={[0.09, 0.09, 3, 6]} />
        <meshStandardMaterial color="#6B4226" />
      </mesh>
      <mesh position={[0, 3.2, 0.5]} castShadow>
        <boxGeometry args={[3.6, 0.9, 0.24]} />
        <meshStandardMaterial color="#C8A96E" roughness={0.75} />
      </mesh>
      <Text position={[0, 3.28, 0.63]} fontSize={0.22} color="#2a1a00" anchorX="center" anchorY="middle">
        Vajeeda's Portfolio
      </Text>
      <Text position={[0, 2.95, 0.63]} fontSize={0.14} color="#5a3a0a" anchorX="center" anchorY="middle">
        Explore to discover!
      </Text>

      {/* ── Directional sign posts ── */}
      {SIGN_POSTS.map(({ pos, rot, label, color }) => (
        <group key={label} position={pos} rotation={[0, rot, 0]}>
          <mesh position={[0, 0.9, 0]} castShadow>
            <cylinderGeometry args={[0.06, 0.07, 1.8, 5]} />
            <meshStandardMaterial color="#6B4226" roughness={0.9} />
          </mesh>
          <mesh position={[0, 1.95, 0]} castShadow>
            <boxGeometry args={[1.4, 0.42, 0.16]} />
            <meshStandardMaterial color="#C8A96E" roughness={0.75} />
          </mesh>
          <Text position={[0, 1.95, 0.1]} fontSize={0.14} color={color} anchorX="center" anchorY="middle">
            {label}
          </Text>
        </group>
      ))}

      {/* ── Spawn lanterns (pair) ── */}
      {[-2.5, 2.5].map((x) => (
        <group key={x} position={[x, 0, 0.8]}>
          <mesh position={[0, 0.75, 0]} castShadow>
            <cylinderGeometry args={[0.06, 0.07, 1.5, 5]} />
            <meshStandardMaterial color="#6B4226" roughness={0.9} />
          </mesh>
          <mesh position={[0, 1.6, 0]} castShadow>
            <boxGeometry args={[0.35, 0.42, 0.35]} />
            <meshStandardMaterial color="#333" roughness={0.6} />
          </mesh>
          <mesh position={[0, 1.6, 0]}>
            <boxGeometry args={[0.22, 0.3, 0.22]} />
            <meshStandardMaterial color="#ffcc44" emissive="#ffcc44" emissiveIntensity={1.5} />
          </mesh>
          <pointLight position={[0, 1.6, 0]} intensity={0.5} distance={5} color="#ffd080" />
        </group>
      ))}

      {/* ── Stone paths toward each structure ── */}
      <InstancedBlocks positions={PATH_STONES} color="#888899" blockSize={[0.8, 0.06, 0.8]} />
    </group>
  )
}
