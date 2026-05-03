import { memo, Suspense, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useTexture, Text } from '@react-three/drei'
import AboutHouse from '../components/structures/AboutHouse'
import ProjectsLab from '../components/structures/ProjectsLab'
import SkillsTower from '../components/structures/SkillsTower'
import ResumePortal from '../components/structures/ResumePortal'
import SpawnArea from '../components/structures/SpawnArea'

const TREE_CONFIGS = [
  { pos: [-18, 0, -2],  h: 2.5, s: 2.6, c: '#1a6b1a' },
  { pos: [-19, 0, -9],  h: 2.1, s: 2.1, c: '#2d7a2d' },
  { pos: [-17, 0, -13], h: 2.8, s: 2.3, c: '#145214' },
  { pos: [18,  0, -2],  h: 2.3, s: 2.4, c: '#1a6b1a' },
  { pos: [19,  0, -9],  h: 2.6, s: 2.1, c: '#2d7a2d' },
  { pos: [17,  0, -13], h: 2.0, s: 2.0, c: '#1a7a1a' },
  { pos: [-7,  0, -13], h: 2.4, s: 2.0, c: '#145214' },
  { pos: [7,   0, -13], h: 2.2, s: 2.2, c: '#1a6b1a' },
  { pos: [-8,  0, -20], h: 2.8, s: 2.6, c: '#0f5c0f' },
  { pos: [8,   0, -20], h: 2.5, s: 2.3, c: '#2d7a2d' },
  { pos: [-5,  0, 6],   h: 2.0, s: 2.0, c: '#1a7a1a' },
  { pos: [5,   0, 6],   h: 2.2, s: 1.9, c: '#1a6b1a' },
  { pos: [-5,  0, -30], h: 3.0, s: 2.8, c: '#0f5c0f' },
  { pos: [5,   0, -30], h: 2.8, s: 2.6, c: '#145214' },
]

const ROCKS = [
  [-18, 0, -4],
  [ 18, 0, -4],
  [ -5, 0, -14],
  [  5, 0, -14],
  [  0, 0, -24],
]

const FLOWERS = [
  { pos: [4,   0, 4],   colors: ['#ff6b6b', '#ffcc00', '#ff69b4'] },
  { pos: [-5,  0, 3],   colors: ['#ffcc00', '#ff6b6b', '#ffffff'] },
  { pos: [9,   0, 1],   colors: ['#ff69b4', '#ff4500', '#ffcc00'] },
  { pos: [-14, 0, -7],  colors: ['#ffffff', '#ff69b4', '#ffcc00'] },
  { pos: [14,  0, -7],  colors: ['#ff6b6b', '#ffffff', '#ff69b4'] },
  { pos: [2,   0, -12], colors: ['#ffcc00', '#ff6b6b', '#ff69b4'] },
  { pos: [-3,  0, -22], colors: ['#ff69b4', '#ffffff', '#ff4500'] },
]

// Bigger banners at clearly visible positions flanking each zone
const IMAGE_FRAMES = [
  { src: '/img1.png', pos: [-6,   3.8, 10],  rot: [0,  0.30, 0] },
  { src: '/img6.png', pos: [ 6,   3.8, 10],  rot: [0, -0.30, 0] },
  { src: '/img2.png', pos: [-14,  3.8,  2],  rot: [0,  0.20, 0] },
  { src: '/img3.png', pos: [ 14,  3.8,  2],  rot: [0, -0.20, 0] },
  { src: '/img4.png', pos: [ -3,  3.8, -13], rot: [0,  0,    0] },
  { src: '/img5.png', pos: [  3,  3.8, -21], rot: [0,  0.10, 0] },
]

function Tree({ position, h = 2.5, s = 2.5, c = '#1a6b1a' }) {
  return (
    <group position={position} frustumCulled={false}>
      <mesh position={[0, h / 2, 0]} castShadow frustumCulled={false}>
        <cylinderGeometry args={[0.2, 0.32, h, 7]} />
        <meshStandardMaterial color="#5C3A1E" roughness={0.95} />
      </mesh>
      <mesh position={[0, h + 0.55, 0]} castShadow receiveShadow frustumCulled={false}>
        <boxGeometry args={[s + 0.9, s * 0.5, s + 0.9]} />
        <meshStandardMaterial color={c} roughness={0.88} />
      </mesh>
      <mesh position={[0, h + 1.35, 0]} castShadow receiveShadow frustumCulled={false}>
        <boxGeometry args={[s, s * 0.48, s]} />
        <meshStandardMaterial color={c} roughness={0.88} />
      </mesh>
      <mesh position={[0, h + 2.05, 0]} castShadow receiveShadow frustumCulled={false}>
        <boxGeometry args={[s * 0.52, s * 0.44, s * 0.52]} />
        <meshStandardMaterial color={c} roughness={0.88} />
      </mesh>
    </group>
  )
}

function Rock({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.35, 0]} castShadow receiveShadow frustumCulled={false}>
        <boxGeometry args={[1.3, 0.7, 1.1]} />
        <meshStandardMaterial color="#787878" roughness={0.97} />
      </mesh>
      <mesh position={[0.28, 0.65, 0.1]} castShadow frustumCulled={false}>
        <boxGeometry args={[0.75, 0.48, 0.58]} />
        <meshStandardMaterial color="#888" roughness={0.97} />
      </mesh>
    </group>
  )
}

function FlowerPatch({ pos, colors }) {
  return (
    <group position={pos}>
      {colors.map((color, i) => (
        <group key={i} position={[Math.cos(i * 2.1) * 0.75, 0, Math.sin(i * 2.1) * 0.75]}>
          <mesh position={[0, 0.13, 0]}>
            <cylinderGeometry args={[0.03, 0.03, 0.27, 4]} />
            <meshStandardMaterial color="#3a7a20" />
          </mesh>
          <mesh position={[0, 0.3, 0]}>
            <boxGeometry args={[0.2, 0.04, 0.2]} />
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.35} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

function ImageFrame({ src, pos, rot }) {
  const texture = useTexture(src)
  const W = 4.5
  const H = 3.0
  return (
    <group position={pos} rotation={rot} frustumCulled={false}>
      {/* Taller support post */}
      <mesh position={[0, -2.2, 0]} castShadow frustumCulled={false}>
        <cylinderGeometry args={[0.09, 0.13, 3.4, 6]} />
        <meshStandardMaterial color="#6B4226" roughness={0.92} />
      </mesh>
      {/* Outer wooden frame */}
      <mesh castShadow frustumCulled={false}>
        <boxGeometry args={[W + 0.38, H + 0.38, 0.15]} />
        <meshStandardMaterial color="#7a4e28" roughness={0.82} />
      </mesh>
      {/* Inner dark matting border */}
      <mesh position={[0, 0, 0.07]} frustumCulled={false}>
        <boxGeometry args={[W + 0.12, H + 0.12, 0.06]} />
        <meshStandardMaterial color="#3a2010" roughness={0.7} />
      </mesh>
      {/* Image with emissive for lighter/brighter tone */}
      <mesh position={[0, 0, 0.11]} frustumCulled={false}>
        <planeGeometry args={[W, H]} />
        <meshStandardMaterial map={texture} emissive="#ffffff" emissiveIntensity={0.22} />
      </mesh>
      {/* Warm front light for extra brightness */}
      <pointLight position={[0, 0, 1.8]} intensity={0.55} distance={5} color="#fff4e0" />
    </group>
  )
}

// "Hi I Am Vajeeda" hovering in the sky with Minecraft pixel font
function SkyText() {
  const groupRef = useRef()
  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.position.y = 28 + Math.sin(clock.elapsedTime * 0.7) * 1.3
    }
  })
  return (
    <group ref={groupRef} position={[0, 28, 4]}>
      <Text
        fontSize={2.8}
        color="#FFE033"
        anchorX="center"
        anchorY="middle"
        font="/PressStart2P.ttf"
        outlineWidth={0.14}
        outlineColor="#7B3F00"
        frustumCulled={false}
      >
        Hi I Am Vajeeda
      </Text>
    </group>
  )
}

function World() {
  return (
    <>
      {/* Base ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow frustumCulled={false}>
        <planeGeometry args={[120, 120]} />
        <meshStandardMaterial color="#4a7c3f" roughness={0.97} />
      </mesh>

      {/* Spawn clearing — brighter grass */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.003, 10]} receiveShadow frustumCulled={false}>
        <planeGeometry args={[18, 14]} />
        <meshStandardMaterial color="#56885a" roughness={0.96} />
      </mesh>

      {/* Path accent near About (west) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-13, 0.002, -5]} receiveShadow frustumCulled={false}>
        <planeGeometry args={[10, 10]} />
        <meshStandardMaterial color="#3d6635" roughness={0.97} />
      </mesh>

      {/* Path accent near Projects (east) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[13, 0.002, -5]} receiveShadow frustumCulled={false}>
        <planeGeometry args={[10, 10]} />
        <meshStandardMaterial color="#3d6635" roughness={0.97} />
      </mesh>

      <AboutHouse />
      <ProjectsLab />
      <SkillsTower />
      <ResumePortal />
      <SpawnArea />

      <SkyText />

      {TREE_CONFIGS.map((t, i) => (
        <Tree key={i} position={t.pos} h={t.h} s={t.s} c={t.c} />
      ))}

      {ROCKS.map((pos, i) => (
        <Rock key={i} position={pos} />
      ))}

      {FLOWERS.map((f, i) => (
        <FlowerPatch key={i} pos={f.pos} colors={f.colors} />
      ))}

      {IMAGE_FRAMES.map((f, i) => (
        <Suspense key={i} fallback={null}>
          <ImageFrame src={f.src} pos={f.pos} rot={f.rot} />
        </Suspense>
      ))}
    </>
  )
}

export default memo(World)
