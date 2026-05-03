import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import useStore from '../store/useStore'

const SPEED         = 5
const GRAVITY       = -20
const JUMP_VELOCITY = 5
const MIN_Y         = 1.7
const BOB_AMPLITUDE = 0.05
const BOB_FREQUENCY = 8

// Reusable vectors — single player, so module-level is safe
const _forward = new THREE.Vector3()
const _right   = new THREE.Vector3()
const _dir     = new THREE.Vector3()
const _up      = new THREE.Vector3(0, 1, 0)

export default function useMovement(keys, controlsRef) {
  const velocityY  = useRef(0)
  const baseY      = useRef(MIN_Y)
  const bobTime    = useRef(0)
  const hasMoved   = useRef(false)

  useFrame((state, delta) => {
    if (!controlsRef.current?.isLocked) return

    const camera = state.camera

    // ── Horizontal movement ──────────────────────────────────────────────
    camera.getWorldDirection(_forward)
    _forward.y = 0
    _forward.normalize()

    _right.crossVectors(_forward, _up).normalize()

    _dir.set(0, 0, 0)
    if (keys.current.w) _dir.addScaledVector(_forward,  1)
    if (keys.current.s) _dir.addScaledVector(_forward, -1)
    if (keys.current.a) _dir.addScaledVector(_right,   -1)
    if (keys.current.d) _dir.addScaledVector(_right,    1)

    const isMoving = _dir.lengthSq() > 0
    if (isMoving) _dir.normalize()

    camera.position.x += _dir.x * SPEED * delta
    camera.position.z += _dir.z * SPEED * delta

    // First Steps achievement — fires once on the first WASD input
    if (isMoving && !hasMoved.current) {
      hasMoved.current = true
      useStore.getState().unlockAchievement('first_steps')
    }

    // ── Vertical / jump / gravity ────────────────────────────────────────
    const onGround = baseY.current <= MIN_Y + 0.001

    if (onGround && keys.current.space) {
      velocityY.current = JUMP_VELOCITY
    }

    if (!onGround) {
      velocityY.current += GRAVITY * delta
    }

    baseY.current += velocityY.current * delta

    if (baseY.current <= MIN_Y) {
      baseY.current     = MIN_Y
      velocityY.current = 0
    }

    // ── Camera bob (only while moving on ground) ─────────────────────────
    if (isMoving && onGround) {
      bobTime.current += delta * BOB_FREQUENCY
      camera.position.y = baseY.current + Math.sin(bobTime.current) * BOB_AMPLITUDE
    } else {
      if (!isMoving) bobTime.current = 0
      camera.position.y = baseY.current
    }

    // ── Player position → store (read by MiniMap via getState()) ─────────
    useStore.getState().setPlayerPosition([
      camera.position.x,
      camera.position.y,
      camera.position.z,
    ])
  })
}
