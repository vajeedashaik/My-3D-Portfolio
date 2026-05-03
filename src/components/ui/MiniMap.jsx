import { useEffect, useRef } from 'react'
import useStore from '../../store/useStore'

const MAP_SIZE = 160

// World bounds shown on the minimap
const W = { minX: -50, maxX: 50, minZ: -50, maxZ: 35 }

const ZONES = [
  { name: 'About',    wx: -20, wz: -10, color: '#f97316' },
  { name: 'Projects', wx:  15, wz:  -5, color: '#3b82f6' },
  { name: 'Skills',   wx:  -5, wz: -25, color: '#22c55e' },
  { name: 'Resume',   wx:   5, wz: -30, color: '#7c3aed' },
]

function worldToCanvas(wx, wz) {
  const cx = (wx - W.minX) / (W.maxX - W.minX) * MAP_SIZE
  const cy = (wz - W.minZ) / (W.maxZ - W.minZ) * MAP_SIZE
  return [cx, cy]
}

export default function MiniMap() {
  const canvasRef  = useRef()
  const hasStarted = useStore((s) => s.hasStarted)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    let ctx
    try {
      ctx = canvas.getContext('2d')
    } catch (_) {
      return
    }
    if (!ctx) return

    let raf

    function draw() {
      try {
        const [px, , pz] = useStore.getState().playerPosition

        ctx.clearRect(0, 0, MAP_SIZE, MAP_SIZE)

        // Background
        ctx.fillStyle = 'rgba(0,0,0,0.78)'
        ctx.fillRect(0, 0, MAP_SIZE, MAP_SIZE)

        // Green border
        ctx.strokeStyle = '#4a7c3f'
        ctx.lineWidth = 2
        ctx.strokeRect(1, 1, MAP_SIZE - 2, MAP_SIZE - 2)

        // Zone dots + labels
        ZONES.forEach(({ wx, wz, color, name }) => {
          const [cx, cy] = worldToCanvas(wx, wz)

          ctx.beginPath()
          ctx.arc(cx, cy, 5, 0, Math.PI * 2)
          ctx.fillStyle = color
          ctx.fill()

          ctx.fillStyle = '#ffffff'
          ctx.font = '8px monospace'
          ctx.textAlign = 'center'
          ctx.fillText(name, cx, cy - 9)
        })

        // Player — white triangle pointing "north" (–Z = up on map)
        const [pcx, pcy] = worldToCanvas(px, pz)
        ctx.save()
        ctx.translate(pcx, pcy)
        ctx.beginPath()
        ctx.moveTo(0, -6)
        ctx.lineTo(4, 5)
        ctx.lineTo(-4, 5)
        ctx.closePath()
        ctx.fillStyle = '#ffffff'
        ctx.fill()
        ctx.restore()
      } catch (_) {
        // degrade silently if canvas context becomes unavailable
      }

      raf = requestAnimationFrame(draw)
    }

    raf = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(raf)
  }, [])

  if (!hasStarted) return null

  return (
    <div
      style={{
        position: 'fixed',
        bottom: 16,
        right: 16,
        zIndex: 20,
        borderRadius: 3,
        overflow: 'hidden',
        pointerEvents: 'none',
        boxShadow: '0 2px 12px rgba(0,0,0,0.6)',
      }}
    >
      <canvas ref={canvasRef} width={MAP_SIZE} height={MAP_SIZE} />
    </div>
  )
}
