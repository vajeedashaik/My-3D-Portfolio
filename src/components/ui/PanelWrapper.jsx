import { useEffect } from 'react'
import useStore from '../../store/useStore'

export default function PanelWrapper({ title, accent = '#4ade80', children, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        onClose()
        setTimeout(() => {
          if (!useStore.getState().activePanel) useStore.getState().setMenuOpen(true)
        }, 32)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  const handleClose = () => {
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ background: 'rgba(0,0,0,0.60)', backdropFilter: 'blur(6px)' }}
    >
      <div
        className="relative w-full max-w-4xl mx-4 max-h-[90vh] flex flex-col"
        style={{
          background: 'linear-gradient(180deg, #fefcf8 0%, #f5ede0 100%)',
          border: `2px solid ${accent}88`,
          boxShadow: `0 0 0 1px ${accent}22, 0 0 50px ${accent}28, 0 24px 64px rgba(0,0,0,0.55)`,
          borderRadius: '4px',
        }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-5 py-3 shrink-0"
          style={{
            background: `linear-gradient(90deg, ${accent}28 0%, ${accent}08 100%)`,
            borderBottom: `2px solid ${accent}55`,
          }}
        >
          <div className="flex items-center gap-3">
            <div style={{ width: 4, height: 22, background: accent, borderRadius: 2 }} />
            <h2
              className="font-mono text-lg font-bold tracking-widest uppercase"
              style={{ color: accent }}
            >
              {title}
            </h2>
          </div>
          <button
            onClick={handleClose}
            className="font-mono text-lg leading-none transition-opacity hover:opacity-100"
            style={{ color: accent, opacity: 0.7 }}
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        {/* Scrollable content */}
        <div className="overflow-y-auto flex-1 p-5">
          {children}
        </div>

        {/* Footer hint */}
        <div
          className="px-5 py-2 shrink-0 flex items-center gap-2"
          style={{ borderTop: `1px solid ${accent}33` }}
        >
          <span
            className="font-mono text-xs px-1.5 py-0.5 rounded"
            style={{ background: 'rgba(0,0,0,0.08)', color: '#6b5e50' }}
          >
            ESC
          </span>
          <span className="font-mono text-xs" style={{ color: '#8a7864' }}>to close</span>
        </div>
      </div>
    </div>
  )
}
