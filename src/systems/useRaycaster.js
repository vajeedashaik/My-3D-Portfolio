import { useRef, useState } from 'react'
import { useThree, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const CENTER = new THREE.Vector2(0, 0)

export default function useRaycaster() {
  const { camera, scene } = useThree()
  const raycaster = useRef(new THREE.Raycaster())
  const prevHit = useRef(null)
  const [hoveredObject, setHoveredObject] = useState(null)

  useFrame(() => {
    const rc = raycaster.current
    rc.setFromCamera(CENTER, camera)
    rc.far = 5

    const interactives = []
    scene.traverse((obj) => {
      if (obj.isMesh && obj.userData.interactive === true) interactives.push(obj)
    })

    const hits = rc.intersectObjects(interactives, false)
    const hit = hits.length > 0 ? hits[0].object : null

    if (hit !== prevHit.current) {
      prevHit.current = hit
      setHoveredObject(hit)
    }
  })

  return hoveredObject
}
