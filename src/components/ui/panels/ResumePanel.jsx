import { useState } from 'react'
import PanelWrapper from '../PanelWrapper'

const ACCENT = '#22c55e'

const CARD  = '#ede6d8'
const TEXT  = '#1c1610'
const SUB   = '#5a4a3a'
const MUTED = '#8a7868'

const PAGES = ['experience', 'education', 'skills', 'certs']

const EXPERIENCE = [
  {
    role: 'Software Engineering Intern',
    company: 'Ciara Tech',
    period: '2024',
    color: '#3b82f6',
    bullets: [
      'Engineered a production-grade computer vision pipeline converting 2D floor plans into interactive 3D visual insights using OpenCV.',
      'Reduced manual interpretation effort by ~50% through pipeline optimizations and responsive frontend integration.',
      'Deployed and optimized using version control and scalable workflows.',
    ],
  },
  {
    role: 'Web Development Intern',
    company: 'Lean Impeccable Technologies',
    period: '2023',
    color: '#22c55e',
    bullets: [
      'Developed and shipped client-facing websites and dashboards following structured design-to-deployment workflows.',
      'Applied responsive design, version control, and deployment practices to deliver production-ready applications on schedule.',
    ],
  },
]

const SKILLS_SUMMARY = [
  { label: 'Languages', value: 'Python, JavaScript, SQL, HTML, CSS', color: '#2563eb' },
  { label: 'Frontend',  value: 'React.js, Tailwind CSS, Figma, Streamlit', color: '#16a34a' },
  { label: 'Backend',   value: 'Node.js, Supabase, REST APIs, MySQL, PostgreSQL', color: '#d97706' },
  { label: 'AI & ML',   value: 'Scikit-learn, XGBoost, LightGBM, CatBoost, Optuna', color: '#9333ea' },
  { label: 'Vision',    value: 'OpenCV, OCR, Transfer Learning (VGG16)', color: '#dc2626' },
  { label: 'Cloud',     value: 'Git, GitHub, CI/CD, Serverless, Azure', color: '#0891b2' },
]

const CERTIFICATIONS = [
  { text: 'Azure Data Fundamentals — DP900', done: true },
  { text: 'AWS Certified Cloud Practitioner', done: false },
  { text: 'GitHub Foundations', done: false },
]

const PAGE_LABELS = {
  experience: '💼 Experience',
  education:  '🎓 Education',
  skills:     '🛠️ Skills',
  certs:      '📜 Certifications',
}

export default function ResumePanel({ onClose }) {
  const [page, setPage] = useState('experience')

  return (
    <PanelWrapper title="Resume" accent={ACCENT} onClose={onClose}>
      <div className="flex flex-col gap-4">

        {/* Book header */}
        <div
          className="text-center py-3 rounded"
          style={{ background: CARD, border: `1px solid ${ACCENT}44` }}
        >
          <h2 className="text-xl font-bold font-mono" style={{ color: TEXT }}>Vajeeda Shaik</h2>
          <p className="text-sm mt-0.5" style={{ color: SUB }}>Full-Stack &amp; AI Engineer · Product-Focused</p>
          <p className="text-xs mt-1" style={{ color: MUTED }}>
            vajeeda.mastan@gmail.com · +91 9042965067 · Chennai, India
          </p>
          <div className="flex justify-center gap-4 mt-2">
            <a
              href="https://github.com/vajeedashaik"
              target="_blank"
              rel="noreferrer"
              className="text-xs font-mono font-bold hover:underline transition-colors"
              style={{ color: ACCENT }}
            >
              GitHub ↗
            </a>
            <a
              href="https://www.linkedin.com/in/vajeeda-shaik-344774279/"
              target="_blank"
              rel="noreferrer"
              className="text-xs font-mono font-bold hover:underline transition-colors"
              style={{ color: '#2563eb' }}
            >
              LinkedIn ↗
            </a>
          </div>
        </div>

        {/* Tab pages */}
        <div className="flex gap-1.5 flex-wrap">
          {PAGES.map((p) => (
            <button
              key={p}
              onClick={() => setPage(p)}
              className="px-3 py-1.5 rounded font-mono text-xs font-bold transition-all"
              style={{
                background: page === p ? `${ACCENT}22` : CARD,
                border: `1.5px solid ${page === p ? ACCENT : '#c8bfb0'}`,
                color: page === p ? ACCENT : SUB,
              }}
            >
              {PAGE_LABELS[p]}
            </button>
          ))}
        </div>

        {/* Page content */}
        {page === 'experience' && (
          <div className="flex flex-col gap-4">
            {EXPERIENCE.map((job) => (
              <div
                key={job.role}
                className="rounded p-4"
                style={{ background: CARD, border: `1px solid ${job.color}44` }}
              >
                <div className="flex items-start justify-between gap-2 mb-1">
                  <span className="font-mono font-bold text-sm" style={{ color: TEXT }}>{job.role}</span>
                  <span
                    className="font-mono text-xs shrink-0 px-2 py-0.5 rounded font-bold"
                    style={{ background: `${job.color}22`, color: job.color }}
                  >
                    {job.period}
                  </span>
                </div>
                <p className="text-xs font-semibold mb-2" style={{ color: job.color }}>{job.company}</p>
                <ul className="flex flex-col gap-1.5">
                  {job.bullets.map((b) => (
                    <li key={b} className="flex gap-2 text-xs leading-relaxed">
                      <span style={{ color: job.color }} className="shrink-0 mt-0.5">▸</span>
                      <span style={{ color: SUB }}>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        {page === 'education' && (
          <div
            className="rounded p-5"
            style={{ background: CARD, border: `1px solid ${ACCENT}44` }}
          >
            <div className="flex items-start justify-between gap-2 mb-2">
              <span className="font-mono font-bold text-sm" style={{ color: TEXT }}>
                B.Tech — Computer Science Engineering (Cloud Computing)
              </span>
              <span
                className="font-mono text-xs shrink-0 px-2 py-0.5 rounded font-bold"
                style={{ background: `${ACCENT}22`, color: ACCENT }}
              >
                2023 – Present
              </span>
            </div>
            <p className="text-xs font-semibold mb-1" style={{ color: ACCENT }}>
              SRM Institute of Science and Technology (KTR)
            </p>
            <p className="text-xs" style={{ color: MUTED }}>
              Cloud Computing · Machine Learning · Web Technologies
            </p>
          </div>
        )}

        {page === 'skills' && (
          <div className="flex flex-col gap-2">
            {SKILLS_SUMMARY.map(({ label, value, color }) => (
              <div
                key={label}
                className="rounded p-3 flex gap-3 items-start"
                style={{ background: CARD, border: `1px solid ${color}33` }}
              >
                <span className="font-mono text-xs font-bold shrink-0 w-20" style={{ color }}>{label}</span>
                <span className="text-xs leading-relaxed" style={{ color: SUB }}>{value}</span>
              </div>
            ))}
          </div>
        )}

        {page === 'certs' && (
          <div className="flex flex-col gap-2">
            {CERTIFICATIONS.map(({ text, done }) => (
              <div
                key={text}
                className="flex items-center gap-3 rounded p-3"
                style={{ background: CARD, border: `1px solid ${done ? ACCENT + '55' : '#c8bfb0'}` }}
              >
                <span className="text-base">{done ? '✅' : '⏳'}</span>
                <span className="text-xs font-semibold" style={{ color: done ? ACCENT : MUTED }}>{text}</span>
              </div>
            ))}
          </div>
        )}

        {/* Download button */}
        <a
          href="https://github.com/vajeedashaik"
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-center gap-2 py-2.5 rounded font-mono text-sm font-bold transition-all hover:opacity-90"
          style={{
            background: `linear-gradient(90deg, ${ACCENT}28 0%, ${ACCENT}18 100%)`,
            border: `1.5px solid ${ACCENT}66`,
            color: ACCENT,
          }}
        >
          📄 View Full Resume / GitHub
        </a>

      </div>
    </PanelWrapper>
  )
}
