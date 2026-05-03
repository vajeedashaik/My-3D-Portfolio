import { lazy, Suspense } from 'react'
import useStore from '../../store/useStore'

const AboutPanel    = lazy(() => import('./panels/AboutPanel'))
const ProjectsPanel = lazy(() => import('./panels/ProjectsPanel'))
const SkillsPanel   = lazy(() => import('./panels/SkillsPanel'))
const ResumePanel   = lazy(() => import('./panels/ResumePanel'))

export default function PanelRouter() {
  const activePanel    = useStore((s) => s.activePanel)
  const setActivePanel = useStore((s) => s.setActivePanel)

  if (!activePanel) return null

  const onClose = () => {
    setActivePanel(null)
    // Attempt re-lock after X-button close (fresh click gesture — should work)
    setTimeout(() => document.querySelector('canvas')?.requestPointerLock(), 80)
  }

  return (
    <Suspense fallback={null}>
      {activePanel === 'about'    && <AboutPanel    onClose={onClose} />}
      {activePanel === 'projects' && <ProjectsPanel onClose={onClose} />}
      {activePanel === 'skills'   && <SkillsPanel   onClose={onClose} />}
      {activePanel === 'resume'   && <ResumePanel   onClose={onClose} />}
    </Suspense>
  )
}
