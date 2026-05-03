Role: Senior frontend engineer, React + Three.js specialist.
Task: Scaffold a Vite + React 18 project for a 3D portfolio website. This is phase 1 of 6. Do not build any portfolio content yet — only the foundation.
Deliver exactly these files, completely, no abbreviations:
package.json — include these deps:

@react-three/fiber, @react-three/drei, three
zustand
tailwindcss, @tailwindcss/vite
vite, react, react-dom

vite.config.js — standard Vite + React config
tailwind.config.js — configured for /src/**
src/index.css — Tailwind directives + global reset (no scrollbar, overflow: hidden, cursor: crosshair)
src/main.jsx — mounts <App />
src/App.jsx — renders a <Canvas> from R3F with:

Black background
shadows enabled
A <PerspectiveCamera> at position [0, 2, 10]
Ambient light (intensity 0.4, color #b0c4de)
Directional light (intensity 1.2, position [50, 80, 30], castShadow)
<Sky /> from drei with sunPosition={[50, 80, 30]}
<fogExp2> args ['#c9d8e8', 0.015]
A flat green ground plane (200×200, receiveShadow, color #4a7c3f)
A single gray test cube at [0, 0.5, 0] (you'll remove this in phase 2)

src/store/useStore.js — Zustand store with this initial shape:
js{
  isLocked: false,          // pointer lock active?
  activePanel: null,        // 'about' | 'projects' | 'skills' | 'resume' | null
  setLocked: (v) => ...,
  setActivePanel: (v) => ...
}
README.md — install + run instructions
Rules:

No portfolio content
No controls yet
No interaction system yet
Every file complete, no // ... rest
End your response by listing exactly what phase 2 should build on top of this