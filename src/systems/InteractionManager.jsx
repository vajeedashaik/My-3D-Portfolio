import { useEffect, useRef } from 'react'
import useRaycaster from './useRaycaster'
import useStore from '../store/useStore'

export default function InteractionManager() {
  const hoveredObject  = useRaycaster()
  const prevHovered    = useRef(null)
  const hoveredRef     = useRef(null)

  const setActivePanel  = useStore((s) => s.setActivePanel)
  const setHoveredLabel = useStore((s) => s.setHoveredLabel)
  const recordPanelOpen = useStore((s) => s.recordPanelOpen)

  // Keep ref current so event handlers always see latest value without stale closure
  hoveredRef.current = hoveredObject

  useEffect(() => {
    const prev = prevHovered.current

    if (prev && prev !== hoveredObject && prev.material) {
      prev.material.emissive.set('#000000')
      prev.material.emissiveIntensity = 0
    }

    if (hoveredObject && hoveredObject.material) {
      hoveredObject.material.emissive.set('#ffffff')
      hoveredObject.material.emissiveIntensity = 0.3
      document.body.style.cursor = 'pointer'
      setHoveredLabel(hoveredObject.userData.label ?? null)
    } else {
      document.body.style.cursor = 'crosshair'
      setHoveredLabel(null)
    }

    prevHovered.current = hoveredObject
  }, [hoveredObject, setHoveredLabel])

  useEffect(() => {
    function interact() {
      const { isLocked } = useStore.getState()
      const hovered = hoveredRef.current
      if (!isLocked || !hovered) return

      const action = hovered.userData.action
      useStore.getState().setPanelJustOpened(true)
      setActivePanel(action)
      recordPanelOpen(action)   // tracks curious / explorer / speedrunner
      document.exitPointerLock()
    }

    function handleKeyDown(e) {
      if (e.code === 'KeyE') interact()
    }

    window.addEventListener('click', interact)
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('click', interact)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [setActivePanel, recordPanelOpen])

  return null
}
