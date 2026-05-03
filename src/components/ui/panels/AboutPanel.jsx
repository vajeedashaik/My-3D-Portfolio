import PanelWrapper from '../PanelWrapper'

const ACCENT = '#f97316'

// Light theme tokens
const CARD  = '#ede6d8'
const CARD2 = '#e5ddd0'
const TEXT  = '#1c1610'
const SUB   = '#5a4a3a'
const MUTED = '#8a7868'

const STATS = [
  { value: '2',   label: 'Internships',        icon: '💼' },
  { value: '4+',  label: 'Projects Built',     icon: '🚀' },
  { value: 'SIH', label: 'Hackathon Finalist', icon: '🏆' },
]

const ACTIVITIES = [
  { icon: '⚖️', text: 'HR Officer — Youth United Council of India (YUCI)' },
  { icon: '💻', text: 'Tech Member — NWC Club, SRMIST' },
  { icon: '🤝', text: 'Management Team — ACM SIGAPP, SRMIST' },
  { icon: '📡', text: 'Tech Member — IoT Alliance, SRMIST' },
  { icon: '🎤', text: 'Co-Speaker at Agile Network India' },
]

export default function AboutPanel({ onClose }) {
  return (
    <PanelWrapper title="About Me" accent={ACCENT} onClose={onClose}>
      <div className="flex flex-col gap-5">

        {/* Profile hero */}
        <div
          className="flex flex-col sm:flex-row gap-5 items-start p-4 rounded"
          style={{ background: `${ACCENT}18`, border: `1px solid ${ACCENT}44` }}
        >
          {/* Pixel avatar */}
          <div
            className="shrink-0 w-20 h-20 rounded flex items-center justify-center font-mono text-3xl font-black select-none"
            style={{
              background: `linear-gradient(135deg, ${ACCENT}44 0%, ${ACCENT}22 100%)`,
              border: `2px solid ${ACCENT}77`,
              color: ACCENT,
              boxShadow: `0 0 20px ${ACCENT}33`,
            }}
          >
            VS
          </div>

          <div className="flex-1 flex flex-col gap-1.5">
            <h3 className="font-mono text-xl font-bold tracking-wide" style={{ color: TEXT }}>
              Vajeeda Shaik
            </h3>
            <p className="font-mono text-sm font-semibold" style={{ color: ACCENT }}>
              Full-Stack &amp; AI Engineer · Product-Focused
            </p>
            <p className="text-sm leading-relaxed" style={{ color: SUB }}>
              CS undergraduate specializing in cloud computing, building production-ready
              full-stack and AI-driven systems. Strong in JavaScript, Node.js, React, Supabase, ML.
            </p>
            <div className="flex flex-wrap gap-3 mt-1 text-xs">
              <span style={{ color: MUTED }}>📍 Chennai, India</span>
              <a
                href="mailto:vajeeda.mastan@gmail.com"
                className="hover:underline transition-colors font-semibold"
                style={{ color: ACCENT }}
              >
                vajeeda.mastan@gmail.com
              </a>
              <a
                href="https://github.com/vajeedashaik"
                target="_blank"
                rel="noreferrer"
                className="hover:underline transition-colors"
                style={{ color: '#2563eb' }}
              >
                GitHub ↗
              </a>
              <a
                href="https://www.linkedin.com/in/vajeeda-shaik-344774279/"
                target="_blank"
                rel="noreferrer"
                className="hover:underline transition-colors"
                style={{ color: '#2563eb' }}
              >
                LinkedIn ↗
              </a>
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-3">
          {STATS.map(({ value, label, icon }) => (
            <div
              key={label}
              className="flex flex-col items-center justify-center p-3 rounded text-center"
              style={{ background: CARD, border: `1px solid ${ACCENT}33` }}
            >
              <span className="text-xl mb-1">{icon}</span>
              <span className="font-mono text-2xl font-black" style={{ color: ACCENT }}>{value}</span>
              <span className="font-mono text-xs mt-0.5" style={{ color: MUTED }}>{label}</span>
            </div>
          ))}
        </div>

        {/* Education */}
        <div className="rounded p-4" style={{ background: CARD, border: `1px solid ${ACCENT}33` }}>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-base">🎓</span>
            <h4 className="font-mono text-xs font-bold uppercase tracking-widest" style={{ color: MUTED }}>
              Education
            </h4>
          </div>
          <p className="text-sm font-semibold" style={{ color: TEXT }}>
            B.Tech — Computer Science Engineering (Cloud Computing)
          </p>
          <p className="text-xs mt-0.5" style={{ color: MUTED }}>
            SRM Institute of Science and Technology (KTR) · 2023 – Present
          </p>
          <p className="text-xs mt-1" style={{ color: '#7a6a58' }}>
            Cloud Computing · Machine Learning · Web Technologies
          </p>
        </div>

        {/* Activities */}
        <div className="rounded p-4" style={{ background: CARD, border: `1px solid ${ACCENT}33` }}>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-base">🌟</span>
            <h4 className="font-mono text-xs font-bold uppercase tracking-widest" style={{ color: MUTED }}>
              Leadership &amp; Activities
            </h4>
          </div>
          <div className="flex flex-col gap-2">
            {ACTIVITIES.map(({ icon, text }) => (
              <div key={text} className="flex items-start gap-2">
                <span className="text-sm shrink-0 mt-0.5">{icon}</span>
                <span className="text-xs leading-relaxed" style={{ color: SUB }}>{text}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </PanelWrapper>
  )
}
