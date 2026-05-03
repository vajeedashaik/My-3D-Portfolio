import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Sky, PerspectiveCamera, Stats } from '@react-three/drei'
import PlayerController from './systems/PlayerController'
import InteractionManager from './systems/InteractionManager'
import StartScreen from './components/ui/StartScreen'
import Crosshair from './components/ui/Crosshair'
import InteractionHint from './components/ui/InteractionHint'
import PanelRouter from './components/ui/PanelRouter'
import AchievementsSystem from './components/ui/AchievementsSystem'
import World from './scenes/World'

const SUN = [50, 90, 30]

function SceneLighting() {
  return (
    <>
      <ambientLight intensity={0.55} color="#e8f4ff" />
      <directionalLight
        intensity={1.9}
        position={SUN}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={160}
        shadow-camera-left={-80}
        shadow-camera-right={80}
        shadow-camera-top={80}
        shadow-camera-bottom={-80}
      />
      <Sky sunPosition={SUN} turbidity={8} rayleigh={0.5} />
    </>
  )
}

// StrictMode intentionally omitted — it causes double-renders in React Three Fiber
export default function App() {
  return (
    <>
      <Canvas
        shadows
        style={{ background: '#87CEEB', width: '100vw', height: '100vh' }}
      >
        <PerspectiveCamera makeDefault position={[0, 1.7, 16]} fov={75} />

        <SceneLighting />

        <fogExp2 attach="fog" args={['#c9dff0', 0.007]} />

        <Suspense fallback={null}>
          <World />
        </Suspense>

        <PlayerController />
        <InteractionManager />

        {import.meta.env.DEV && <Stats />}
      </Canvas>

      {/* DOM overlays — rendered outside Canvas */}
      <StartScreen />
      <Crosshair />
      <InteractionHint />
      <PanelRouter />
      <AchievementsSystem />
    </>
  )
}
