import useStore, { ACHIEVEMENTS } from '../../store/useStore'

const CONTROLS = [
  { key: 'WASD',       action: 'Move'     },
  { key: 'Mouse',      action: 'Look'     },
  { key: 'Space',      action: 'Jump'     },
  { key: 'E / Click',  action: 'Interact' },
  { key: 'ESC',        action: 'Menu'     },
]

const SECTIONS = [
  { id: 'about',    label: 'About Me',  color: '#f97316' },
  { id: 'projects', label: 'Projects',  color: '#3b82f6' },
  { id: 'skills',   label: 'Skills',    color: '#22c55e' },
  { id: 'resume',   label: 'Resume',    color: '#7c3aed' },
]

export default function MenuOverlay() {
  const menuOpen       = useStore((s) => s.menuOpen)
  const achievements   = useStore((s) => s.achievements)
  const setMenuOpen    = useStore((s) => s.setMenuOpen)
  const setActivePanel = useStore((s) => s.setActivePanel)
  const recordPanelOpen = useStore((s) => s.recordPanelOpen)

  if (!menuOpen) return null

  function resume() {
    setMenuOpen(false)
    // Small delay so the overlay unmounts before requestPointerLock fires
    setTimeout(() => document.querySelector('canvas')?.requestPointerLock(), 80)
  }

  function openSection(id) {
    setMenuOpen(false)
    setActivePanel(id)
    recordPanelOpen(id)
  }

  const total = Object.keys(ACHIEVEMENTS).length

  return (
    <div className="fixed inset-0 z-30 flex items-center justify-center bg-black/85 font-mono">
      <div className="bg-[#111] border-2 border-green-700 p-8 max-w-lg w-full mx-4 max-h-[90vh] overflow-y-auto">

        <h2 className="text-green-400 text-2xl font-bold tracking-widest uppercase mb-6 text-center">
          ☰ Menu
        </h2>

        {/* Resume World */}
        <button
          onClick={resume}
          className="w-full py-3 mb-6 bg-green-800 hover:bg-green-600 active:bg-green-900 text-white font-bold uppercase tracking-widest border-2 border-green-500 transition-colors duration-100"
        >
          ▶ Resume World
        </button>

        {/* Sections */}
        <div className="mb-6">
          <h3 className="text-gray-400 text-xs uppercase tracking-widest mb-3">Sections</h3>
          <div className="grid grid-cols-2 gap-2">
            {SECTIONS.map(({ id, label, color }) => (
              <button
                key={id}
                onClick={() => openSection(id)}
                className="py-2 px-3 text-sm font-bold uppercase tracking-wider border transition-all hover:brightness-125"
                style={{ borderColor: color, color, background: color + '22' }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div className="mb-6">
          <h3 className="text-gray-400 text-xs uppercase tracking-widest mb-3">
            Achievements ({achievements.length}/{total})
          </h3>
          <div className="space-y-1">
            {Object.entries(ACHIEVEMENTS).map(([id, data]) => {
              const unlocked = achievements.includes(id)
              return (
                <div
                  key={id}
                  className="flex items-center gap-3 py-2 px-3 border border-white/10"
                  style={{ opacity: unlocked ? 1 : 0.45 }}
                >
                  <span className="text-xl">{unlocked ? data.icon : '🔒'}</span>
                  <div>
                    <div
                      className="text-xs font-bold tracking-wide"
                      style={{ color: unlocked ? '#d4af37' : '#666' }}
                    >
                      {data.title}
                    </div>
                    <div className="text-xs text-gray-500">{data.description}</div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Controls reference */}
        <div>
          <h3 className="text-gray-400 text-xs uppercase tracking-widest mb-3">Controls</h3>
          <div className="space-y-1.5">
            {CONTROLS.map(({ key, action }) => (
              <div key={key} className="flex justify-between items-center text-xs">
                <span className="text-green-400 font-bold">{key}</span>
                <span className="text-gray-300">{action}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}
