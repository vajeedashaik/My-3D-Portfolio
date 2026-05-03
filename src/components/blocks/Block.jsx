import { useMemo } from 'react'
import { BoxGeometry } from 'three'

export default function Block({ position, size = [1, 1, 1], color, castShadow = false, receiveShadow = false, userData }) {
  const geometry = useMemo(
    () => new BoxGeometry(size[0], size[1], size[2]),
    [size[0], size[1], size[2]]
  )

  return (
    <mesh position={position} castShadow={castShadow} receiveShadow={receiveShadow} userData={userData} geometry={geometry}>
      <meshStandardMaterial color={color} />
    </mesh>
  )
}
