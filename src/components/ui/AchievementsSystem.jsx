import { useEffect } from 'react'
import useStore, { ACHIEVEMENTS } from '../../store/useStore'

function Toast({ toast, onDismiss }) {
  const data = ACHIEVEMENTS[toast.achievementId]

  useEffect(() => {
    const timer = setTimeout(() => onDismiss(toast.id), 4000)
    return () => clearTimeout(timer)
  }, [toast.id, onDismiss])

  if (!data) return null

  return (
    <div style={styles.toast}>
      <span style={styles.icon}>{data.icon}</span>
      <div>
        <div style={styles.label}>Achievement Unlocked!</div>
        <div style={styles.title}>{data.title}</div>
        <div style={styles.desc}>{data.description}</div>
      </div>
    </div>
  )
}

export default function AchievementsSystem() {
  const toasts     = useStore((s) => s.toasts)
  const removeToast = useStore((s) => s.removeToast)

  return (
    <>
      <style>{KEYFRAMES}</style>
      <div style={styles.container}>
        {toasts.map((toast) => (
          <Toast key={toast.id} toast={toast} onDismiss={removeToast} />
        ))}
      </div>
    </>
  )
}

// ── Styles ─────────────────────────────────────────────────────────────────

const KEYFRAMES = `
  @keyframes slideInRight {
    from { transform: translateX(110%); opacity: 0; }
    to   { transform: translateX(0);    opacity: 1; }
  }
`

const styles = {
  container: {
    position: 'fixed',
    top: 16,
    right: 16,
    zIndex: 50,
    pointerEvents: 'none',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
  },
  toast: {
    animation: 'slideInRight 0.35s ease-out',
    background: '#111111',
    border: '2px solid #d4af37',
    borderRadius: 3,
    padding: '10px 14px',
    marginBottom: 8,
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    minWidth: 260,
    fontFamily: 'monospace',
    boxShadow: '0 0 14px rgba(212,175,55,0.35)',
  },
  icon:  { fontSize: 26, lineHeight: 1 },
  label: { color: '#d4af37', fontWeight: 'bold', fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase' },
  title: { color: '#ffffff', fontSize: 13, marginTop: 2, fontWeight: 'bold' },
  desc:  { color: '#aaaaaa', fontSize: 11, marginTop: 2 },
}
