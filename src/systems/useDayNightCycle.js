import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import useStore from '../store/useStore'

const CYCLE_DURATION = 120 // seconds for a full day

// Reusable objects — avoids per-frame allocation
const _sunPos = new THREE.Vector3()
const _color  = new THREE.Color()

export default function useDayNightCycle() {
  const ambientRef     = useRef()
  const directionalRef = useRef()
  const skyRef         = useRef()
  // Prevents calling unlockAchievement every frame while night
  const nightTriggered = useRef(false)

  useFrame(({ clock }) => {
    const t = (clock.elapsedTime % CYCLE_DURATION) / CYCLE_DURATION // 0 → 1

    // angle 0 = dawn (east), π/2 = noon (zenith), π = dusk (west), 3π/2 = midnight
    const angle = t * Math.PI * 2
    const sunX  = Math.cos(angle - Math.PI / 2) * 100
    const sunY  = Math.sin(angle - Math.PI / 2) * 80
    const sunZ  = 30
    _sunPos.set(sunX, sunY, sunZ)

    // ── Directional light ──────────────────────────────────────────────────
    if (directionalRef.current) {
      directionalRef.current.position.copy(_sunPos)

      if (sunY <= 0) {
        directionalRef.current.intensity = 0
      } else {
        const h = sunY / 80 // 0 at horizon, 1 at zenith

        // Intensity: dim at horizon, bright at noon
        directionalRef.current.intensity = 0.3 + h * 1.1

        // Color: warm orange at dawn/dusk (#ff8c42 ≈ 1.0, 0.55, 0.26),
        //        white at noon (h=1)
        const warmth = 1 - h
        _color.setRGB(1, 1 - warmth * 0.45, 1 - warmth * 0.74)
        directionalRef.current.color.copy(_color)
      }
    }

    // ── Ambient light ──────────────────────────────────────────────────────
    if (ambientRef.current) {
      if (sunY <= 0) {
        // Night: dim blue
        ambientRef.current.color.set('#1a1a3e')
        ambientRef.current.intensity = 0.12
      } else {
        const h = sunY / 80
        // Blend from night-blue toward daylight-white as sun rises
        _color.setRGB(0.1 + h * 0.6, 0.1 + h * 0.66, 0.24 + h * 0.52)
        ambientRef.current.color.copy(_color)
        ambientRef.current.intensity = 0.15 + h * 0.4
      }
    }

    // ── Sky shader ─────────────────────────────────────────────────────────
    if (skyRef.current?.material?.uniforms?.sunPosition) {
      skyRef.current.material.uniforms.sunPosition.value.copy(_sunPos)
    }

    // ── Night Owl achievement ──────────────────────────────────────────────
    const isNight = sunY < -10
    if (isNight && !nightTriggered.current) {
      nightTriggered.current = true
      useStore.getState().unlockAchievement('night_owl')
    } else if (!isNight) {
      // Reset so achievement can re-fire next session (store guard prevents double-toast)
      nightTriggered.current = false
    }
  })

  return { ambientRef, directionalRef, skyRef }
}
