import { create } from 'zustand'

export const ACHIEVEMENTS = {
  first_steps: { icon: '👟', title: 'First Steps',  description: 'Took your first steps in this world.' },
  explorer:    { icon: '🗺️', title: 'Explorer',     description: 'Visited all 4 zones.' },
  curious:     { icon: '🔍', title: 'Curious',      description: 'Interacted with the world for the first time.' },
  speedrunner: { icon: '⚡', title: 'Speedrunner',  description: 'Opened all 4 panels in under 3 minutes.' },
}

const ALL_PANELS = ['about', 'projects', 'skills', 'resume']

const useStore = create((set, get) => ({
  // ── Pointer lock / navigation ──
  isLocked:          false,
  hasStarted:        false,
  menuOpen:          false,
  panelJustOpened:   false,
  setLocked:         (v) => set({ isLocked: v }),
  setHasStarted:     ()  => set({ hasStarted: true }),
  setMenuOpen:       (v) => set({ menuOpen: v }),
  setPanelJustOpened:(v) => set({ panelJustOpened: v }),

  // ── Active panel & hover label ──
  activePanel:     null,
  hoveredLabel:    null,
  setActivePanel:  (v) => set({ activePanel: v }),
  setHoveredLabel: (v) => set({ hoveredLabel: v }),

  // ── Player position (for minimap — read via getState(), not selector) ──
  playerPosition:    [0, 0, 0],
  setPlayerPosition: (v) => set({ playerPosition: v }),

  // ── Achievements ──
  achievements: [],
  unlockAchievement: (id) => set((state) => {
    if (state.achievements.includes(id)) return {}
    return {
      achievements: [...state.achievements, id],
      toasts: [...state.toasts, { id: `${id}_${Date.now()}`, achievementId: id }],
    }
  }),

  // ── Toast queue ──
  toasts:      [],
  removeToast: (id) => set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) })),

  // ── Panel tracking (curious / explorer / speedrunner) ──
  openedPanels:    [],
  firstPanelTime:  null,
  recordPanelOpen: (panel) => {
    const state = get()
    if (state.openedPanels.includes(panel)) return

    const now       = Date.now()
    const isFirst   = state.openedPanels.length === 0
    const firstTime = isFirst ? now : state.firstPanelTime
    const newPanels = [...state.openedPanels, panel]

    set({ openedPanels: newPanels, firstPanelTime: firstTime })

    if (isFirst) get().unlockAchievement('curious')

    if (newPanels.length === ALL_PANELS.length) {
      get().unlockAchievement('explorer')
      if (now - firstTime <= 180_000) get().unlockAchievement('speedrunner')
    }
  },
}))

export default useStore
