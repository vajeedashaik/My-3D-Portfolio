Role: Senior frontend engineer, React + Three.js specialist.
Context: Phases 1–5 done. The full portfolio is functional — 3D world, controls, interaction, all 4 panels. This is the final polish phase. No new features. Only refinement, optimization, and bonus additions.
Deliver these files completely:
src/systems/useDayNightCycle.js:

A hook used inside Canvas
Cycles sun position over 120 seconds (full day)
Updates directional light position + intensity
Updates <Sky> sunPosition via a ref
Dawn/dusk: warm orange tint (#ff8c42), noon: white, night: dim blue (#1a1a3e)
Subtle ambient light shift to match

src/components/ui/MiniMap.jsx:

Fixed bottom-right corner, 160×160px
Top-down 2D canvas drawing of the map
Shows zone dots (color-coded) + player position as a white triangle
Updates every frame via useEffect reading player position from store
Add playerPosition: [0,0,0] + setPlayerPosition to Zustand store
Update useMovement.js to call setPlayerPosition every frame

src/components/ui/AchievementsSystem.jsx:

Zustand slice: achievements: [], unlockAchievement(id)
Define 5 achievements:

first_steps — triggered on first movement
explorer — triggered when visiting all 4 zones
curious — triggered on first interaction
night_owl — triggered when time is night in day/night cycle
speedrunner — triggered if all 4 panels opened within 3 minutes


Toast notification: slides in from top-right, shows icon + title + description, auto-dismisses after 4s
Style: dark background, gold border, pixel font

src/components/ui/MenuOverlay.jsx:

Accessible via "Menu" button (top-right, always visible)
Opens when ESC pressed while no panel is active
Shows: Resume World button, direct links to each section, achievements list, controls reference
Exits pointer lock while open

Performance audit — update these files:
src/scenes/World.jsx:

Audit and confirm all repeated blocks use InstancedBlocks
Wrap in React.memo

All structure files (AboutHouse, ProjectsLab, SkillsTower, ResumePortal):

Wrap geometry in useMemo
Add castShadow / receiveShadow only on large surfaces, not decorative details

src/App.jsx (final version):

Add <Stats /> from drei in dev mode only (import.meta.env.DEV)
Confirm <React.StrictMode> is removed (causes double renders in R3F)
Deliver the complete final App.jsx

README.md (final):

Full setup guide
How to replace placeholder content (name, projects, resume)
How to add a new zone
Deployment guide (Vercel + GitHub Pages)
Known limitations

Rules:

No new zones or panels
Every bonus feature must degrade gracefully (if minimap canvas fails, hide it silently)
Deliver phases in order: day/night → minimap → achievements → menu → performance → README
End with a checklist confirming every feature from all 6 phases is present