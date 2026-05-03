import { useState } from 'react'
import PanelWrapper from '../PanelWrapper'

const ACCENT = '#3b82f6'

const CARD  = '#ede6d8'
const TEXT  = '#1c1610'
const SUB   = '#5a4a3a'
const MUTED = '#8a7868'

const PROJECTS = [
  {
    title: 'ReNotify — Smart Bill Reminder & OCR',
    year: '2025',
    color: '#3b82f6',
    icon: '🧾',
    desc: 'Production-ready OCR-driven system extracting structured bill data and automating reminders. Reduced manual setup by ~70% for active users.',
    tags: ['OCR', 'Supabase', 'Edge Functions', 'OAuth', 'Gmail API'],
    github: 'https://github.com/vajeedashaik',
  },
  {
    title: 'Urban Traffic Intelligence System',
    year: '2024',
    color: '#22c55e',
    icon: '🚦',
    desc: '4-agent AI platform achieving 93.7% accuracy on 48K+ records with 27 engineered features. Streamlit platform with 18+ visualizations and 1–3ms inference latency.',
    tags: ['Python', 'Streamlit', 'XGBoost', 'Multi-Agent', 'Temporal Modeling'],
    github: 'https://github.com/vajeedashaik',
  },
  {
    title: 'Zillow Zestimate Error Prediction',
    year: '2024',
    color: '#f59e0b',
    icon: '🏠',
    desc: 'Ensemble ML pipeline on 2.9M+ records with feature engineering and spatial clustering. Applied Optuna tuning and stacking (XGBoost, LightGBM, CatBoost).',
    tags: ['XGBoost', 'LightGBM', 'CatBoost', 'Optuna', 'Ensemble'],
    github: 'https://github.com/vajeedashaik',
  },
  {
    title: 'Bovine Breed Classification — SIH',
    year: '2024',
    color: '#ec4899',
    icon: '🐄',
    desc: 'Smart India Hackathon deep learning model using VGG16 transfer learning for multi-class image classification. Applied augmentation, early stopping, and dropout.',
    tags: ['VGG16', 'Transfer Learning', 'OpenCV', 'Python', 'Deep Learning'],
    github: 'https://github.com/vajeedashaik',
  },
]

const HACKATHONS = [
  {
    icon: '🤖',
    title: 'Meta × HuggingFace × PyTorch — Finalist',
    desc: 'Multi-agent RL environment training an LLM via GRPO to arbitrate adversarial script debates for 80M+ Indian creators. Self-escalating critic curriculum with 5 reward functions.',
  },
  {
    icon: '⚡',
    title: 'SRM Internal Hackathons (3+)',
    desc: 'Rapid 24–36 hour builds: real-time data processing, ML integration, and scalable web architectures.',
  },
]

export default function ProjectsPanel({ onClose }) {
  const [hovered, setHovered] = useState(null)

  return (
    <PanelWrapper title="Projects" accent={ACCENT} onClose={onClose}>
      <div className="flex flex-col gap-5">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {PROJECTS.map((p, i) => (
            <div
              key={p.title}
              className="flex flex-col gap-3 rounded p-4 cursor-default transition-all duration-150"
              style={{
                background: hovered === i ? `${p.color}22` : CARD,
                border: `1px solid ${hovered === i ? p.color + '77' : p.color + '33'}`,
                boxShadow: hovered === i ? `0 0 20px ${p.color}28` : 'none',
              }}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{p.icon}</span>
                  <h3 className="font-mono font-bold text-sm leading-snug" style={{ color: TEXT }}>
                    {p.title}
                  </h3>
                </div>
                <span
                  className="font-mono text-xs shrink-0 px-1.5 py-0.5 rounded font-bold"
                  style={{ background: `${p.color}28`, color: p.color }}
                >
                  {p.year}
                </span>
              </div>
              <p className="text-xs leading-relaxed flex-1" style={{ color: SUB }}>{p.desc}</p>
              <div className="flex flex-wrap gap-1">
                {p.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-mono px-1.5 py-0.5 rounded font-semibold"
                    style={{ background: `${p.color}22`, color: p.color, border: `1px solid ${p.color}55` }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <a
                href={p.github}
                target="_blank"
                rel="noreferrer"
                className="text-center text-xs font-mono py-1.5 rounded transition-all font-bold hover:opacity-80"
                style={{
                  border: `1.5px solid ${p.color}77`,
                  color: p.color,
                  background: `${p.color}18`,
                }}
              >
                View on GitHub ↗
              </a>
            </div>
          ))}
        </div>

        {/* Hackathons */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span>🏆</span>
            <h3 className="font-mono text-xs font-bold uppercase tracking-widest" style={{ color: MUTED }}>
              Hackathons
            </h3>
          </div>
          <div className="flex flex-col gap-2">
            {HACKATHONS.map((h) => (
              <div
                key={h.title}
                className="flex gap-3 rounded p-3"
                style={{ background: CARD, border: '1px solid #d4c8b8' }}
              >
                <span className="text-xl shrink-0">{h.icon}</span>
                <div>
                  <p className="font-mono text-sm font-bold mb-1" style={{ color: '#d97706' }}>
                    {h.title}
                  </p>
                  <p className="text-xs leading-relaxed" style={{ color: SUB }}>{h.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </PanelWrapper>
  )
}
