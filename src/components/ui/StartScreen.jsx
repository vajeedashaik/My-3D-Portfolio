import useStore from '../../store/useStore'

const CONTROLS = [
  { key: 'WASD',  action: 'Move'     },
  { key: 'Mouse', action: 'Look'     },
  { key: 'Space', action: 'Jump'     },
  { key: 'E',     action: 'Interact' },
]

export default function StartScreen() {
  const isLocked   = useStore((s) => s.isLocked)
  const hasStarted = useStore((s) => s.hasStarted)

  // Only show on initial load — once the player has entered, ESC shows MenuOverlay instead
  if (isLocked || hasStarted) return null

  const handleEnter = () => {
    document.querySelector('canvas')?.requestPointerLock()
  }

  return (
    <div className="fixed inset-0 z-10 flex flex-col items-center justify-center bg-black/80 font-mono select-none">
      <h1 className="text-white text-5xl font-bold tracking-widest uppercase mb-1">
        Click to Enter
      </h1>
      <p className="text-gray-500 text-sm mb-10 tracking-widest uppercase">
        3D Portfolio
      </p>

      <div className="mb-10 space-y-2 text-sm text-center">
        {CONTROLS.map(({ key, action }) => (
          <p key={key}>
            <span className="inline-block w-20 text-right text-green-400 font-bold mr-3">
              {key}
            </span>
            <span className="text-gray-300">{action}</span>
          </p>
        ))}
      </div>

      <button
        onClick={handleEnter}
        className="px-10 py-3 bg-green-800 hover:bg-green-600 active:bg-green-900 text-white font-bold text-base uppercase tracking-widest border-2 border-green-500 transition-colors duration-100"
      >
        Enter World
      </button>
    </div>
  )
}
