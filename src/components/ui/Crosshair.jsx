import useStore from '../../store/useStore'

export default function Crosshair() {
  const isLocked = useStore((s) => s.isLocked)

  return (
    <div
      className={`fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 pointer-events-none ${!isLocked ? 'invisible' : ''}`}
    >
      <div className="absolute top-1/2 left-0 w-full h-px bg-white -translate-y-1/2" />
      <div className="absolute top-0 left-1/2 w-px h-full bg-white -translate-x-1/2" />
    </div>
  )
}
