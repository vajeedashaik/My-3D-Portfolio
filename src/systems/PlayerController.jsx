import { useRef } from 'react'
import { PointerLockControls } from '@react-three/drei'
import useStore from '../store/useStore'
import useControls from './useControls'
import useMovement from './useMovement'

export default function PlayerController() {
  const controlsRef  = useRef()
  const setLocked    = useStore((s) => s.setLocked)
  const setHasStarted = useStore((s) => s.setHasStarted)
  const setMenuOpen  = useStore((s) => s.setMenuOpen)
  const keys         = useControls()
  useMovement(keys, controlsRef)

  function handleLock() {
    setLocked(true)
    setHasStarted()
  }

  function handleUnlock() {
    setLocked(false)
    const state = useStore.getState()
    // If a panel is opening (triggered by interact()), skip the menu
    if (state.panelJustOpened) {
      useStore.getState().setPanelJustOpened(false)
      return
    }
    if (state.hasStarted && !state.activePanel) setMenuOpen(true)
  }

  return (
    <PointerLockControls
      ref={controlsRef}
      onLock={handleLock}
      onUnlock={handleUnlock}
    />
  )
}
