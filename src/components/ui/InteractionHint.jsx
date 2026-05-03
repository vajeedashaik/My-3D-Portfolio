import useStore from '../../store/useStore'

export default function InteractionHint() {
  const isLocked = useStore((s) => s.isLocked)
  const hoveredLabel = useStore((s) => s.hoveredLabel)
  const visible = isLocked && !!hoveredLabel

  return (
    <div
      className={`fixed bottom-12 left-1/2 -translate-x-1/2 px-3 py-1.5 bg-black/60 text-white text-sm rounded pointer-events-none transition-opacity duration-200 ${visible ? 'opacity-100' : 'opacity-0'}`}
    >
      Press E — {hoveredLabel}
    </div>
  )
}
