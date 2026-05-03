import { useState } from 'react'
import PanelWrapper from '../PanelWrapper'

const ACCENT = '#a855f7'

const GRID_BG = '#ede6d8'
const CELL_EMPTY = '#e0d8cc'
const TEXT  = '#1c1610'
const MUTED = '#8a7868'

const CATEGORIES = {
  Languages:  { color: '#2563eb', icon: '📝' },
  Frontend:   { color: '#16a34a', icon: '🖥️' },
  Backend:    { color: '#d97706', icon: '⚙️' },
  'AI & ML':  { color: '#9333ea', icon: '🤖' },
  Vision:     { color: '#dc2626', icon: '👁️' },
  Cloud:      { color: '#0891b2', icon: '☁️' },
}

const SKILLS = [
  { icon: '🐍', name: 'Python',       category: 'Languages',  level: 5 },
  { icon: '🟨', name: 'JavaScript',   category: 'Languages',  level: 4 },
  { icon: '🗄️', name: 'SQL',          category: 'Languages',  level: 4 },
  { icon: '🌐', name: 'HTML',         category: 'Languages',  level: 5 },
  { icon: '🎨', name: 'CSS',          category: 'Languages',  level: 4 },

  { icon: '⚛️', name: 'React.js',     category: 'Frontend',   level: 4 },
  { icon: '🌊', name: 'Tailwind',     category: 'Frontend',   level: 5 },
  { icon: '📊', name: 'Streamlit',    category: 'Frontend',   level: 4 },
  { icon: '🖼️', name: 'Figma',        category: 'Frontend',   level: 3 },

  { icon: '🟩', name: 'Node.js',      category: 'Backend',    level: 4 },
  { icon: '🔋', name: 'Supabase',     category: 'Backend',    level: 5 },
  { icon: '🔌', name: 'REST APIs',    category: 'Backend',    level: 4 },
  { icon: '🗃️', name: 'MySQL',        category: 'Backend',    level: 4 },
  { icon: '🐘', name: 'PostgreSQL',   category: 'Backend',    level: 4 },

  { icon: '🤖', name: 'Scikit-learn', category: 'AI & ML',    level: 5 },
  { icon: '🚀', name: 'XGBoost',      category: 'AI & ML',    level: 5 },
  { icon: '💡', name: 'LightGBM',     category: 'AI & ML',    level: 4 },
  { icon: '🐱', name: 'CatBoost',     category: 'AI & ML',    level: 4 },
  { icon: '⚡', name: 'Optuna',       category: 'AI & ML',    level: 4 },

  { icon: '👁️', name: 'OpenCV',       category: 'Vision',     level: 4 },
  { icon: '📝', name: 'OCR',          category: 'Vision',     level: 4 },
  { icon: '🧠', name: 'VGG16',        category: 'Vision',     level: 3 },

  { icon: '🔀', name: 'Git',          category: 'Cloud',      level: 5 },
  { icon: '🐙', name: 'GitHub',       category: 'Cloud',      level: 5 },
  { icon: '☁️', name: 'Azure',        category: 'Cloud',      level: 3 },
  { icon: '🔧', name: 'Serverless',   category: 'Cloud',      level: 4 },
  { icon: '⚙️', name: 'CI/CD',        category: 'Cloud',      level: 3 },
]

const COLS = 9
const TOTAL = COLS * 3
const cells = [...SKILLS, ...Array(TOTAL - SKILLS.length).fill(null)]

export default function SkillsPanel({ onClose }) {
  const [tooltip, setTooltip] = useState(null)
  const [activeCategory, setActiveCategory] = useState(null)

  const visibleCells = activeCategory
    ? cells.map((s) => (s && s.category === activeCategory ? s : null))
    : cells

  return (
    <PanelWrapper title="Skills — Inventory" accent={ACCENT} onClose={onClose}>
      <div className="flex flex-col gap-4">

        {/* Category filters */}
        <div className="flex flex-wrap gap-2">
          {Object.entries(CATEGORIES).map(([cat, { color, icon }]) => {
            const active = activeCategory === cat
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(active ? null : cat)}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded font-mono text-xs font-bold transition-all"
                style={{
                  background: active ? `${color}22` : '#ede6d8',
                  border: `1.5px solid ${active ? color : '#c8bfb0'}`,
                  color: active ? color : '#5a4a3a',
                  boxShadow: active ? `0 0 10px ${color}33` : 'none',
                }}
              >
                <span>{icon}</span>
                {cat}
              </button>
            )
          })}
        </div>

        {/* Inventory grid */}
        <div
          className="p-2 rounded"
          style={{ background: GRID_BG, border: '2px solid #c8bfb0' }}
        >
          <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${COLS}, 1fr)` }}>
            {visibleCells.map((skill, i) => {
              const cat = skill ? CATEGORIES[skill.category] : null
              return (
                <div
                  key={i}
                  className="relative aspect-square rounded flex flex-col items-center justify-center cursor-default select-none transition-all duration-100"
                  style={{
                    background: skill ? `${cat.color}18` : CELL_EMPTY,
                    border: `1.5px solid ${skill ? cat.color + '55' : '#c8bfb0'}`,
                    boxShadow: tooltip === i && skill ? `0 0 10px ${cat.color}44` : 'none',
                  }}
                  onMouseEnter={() => skill && setTooltip(i)}
                  onMouseLeave={() => setTooltip(null)}
                >
                  {skill ? (
                    <>
                      <span className="text-sm leading-none">{skill.icon}</span>
                      <span
                        className="leading-none mt-0.5 text-center px-0.5 truncate w-full font-semibold"
                        style={{ fontSize: '8px', color: cat.color }}
                      >
                        {skill.name}
                      </span>
                      {/* Level dots */}
                      <div className="flex gap-px mt-0.5">
                        {[1,2,3,4,5].map((d) => (
                          <div
                            key={d}
                            style={{
                              width: 3, height: 3, borderRadius: 1,
                              background: d <= skill.level ? cat.color : '#c8bfb0',
                            }}
                          />
                        ))}
                      </div>

                      {tooltip === i && (
                        <div
                          className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 z-20 pointer-events-none"
                          style={{ minWidth: 110 }}
                        >
                          <div
                            className="rounded px-2 py-1.5 font-mono"
                            style={{
                              background: '#fefcf8',
                              border: `1.5px solid ${cat.color}66`,
                              boxShadow: `0 4px 16px rgba(0,0,0,0.18), 0 0 8px ${cat.color}22`,
                              whiteSpace: 'nowrap',
                            }}
                          >
                            <div className="font-bold" style={{ fontSize: 11, color: TEXT }}>{skill.name}</div>
                            <div style={{ fontSize: 10, color: cat.color }}>{skill.category}</div>
                            <div className="flex gap-0.5 mt-1">
                              {[1,2,3,4,5].map((d) => (
                                <div
                                  key={d}
                                  style={{
                                    width: 10, height: 4, borderRadius: 1,
                                    background: d <= skill.level ? cat.color : '#c8bfb0',
                                  }}
                                />
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                    </>
                  ) : (
                    <span style={{ color: '#c8bfb0', fontSize: 10 }}>·</span>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap gap-x-4 gap-y-1">
          {Object.entries(CATEGORIES).map(([cat, { color }]) => {
            const count = SKILLS.filter((s) => s.category === cat).length
            return (
              <span key={cat} className="font-mono text-xs flex items-center gap-1.5 font-semibold" style={{ color }}>
                <span style={{ width: 8, height: 8, borderRadius: 2, background: color, display: 'inline-block' }} />
                {cat} ({count})
              </span>
            )
          })}
        </div>

      </div>
    </PanelWrapper>
  )
}
