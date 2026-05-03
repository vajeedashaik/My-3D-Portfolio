import { useRef, useEffect } from 'react'
import { Matrix4 } from 'three'

export default function InstancedBlocks({ positions, color, blockSize = [1, 1, 1] }) {
  const ref = useRef()

  useEffect(() => {
    if (!ref.current) return
    const m = new Matrix4()
    positions.forEach((pos, i) => {
      m.setPosition(pos[0], pos[1], pos[2])
      ref.current.setMatrixAt(i, m)
    })
    ref.current.instanceMatrix.needsUpdate = true
  }, [positions])

  return (
    <instancedMesh ref={ref} args={[null, null, positions.length]}>
      <boxGeometry args={blockSize} />
      <meshStandardMaterial color={color} />
    </instancedMesh>
  )
}
