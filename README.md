# Minecraft Portfolio

A first-person 3D portfolio built with React Three Fiber, inspired by Minecraft. Walk through a pixelated world and interact with structures to explore different sections.

---

## Tech Stack

| Tool | Version | Purpose |
|------|---------|---------|
| React | 18 | UI framework |
| Vite | 5 | Build tool & dev server |
| React Three Fiber | 8 | React renderer for Three.js |
| @react-three/drei | 9 | R3F helpers (Sky, Stats, PointerLockControls) |
| Three.js | 0.167 | 3D engine |
| Zustand | 4 | Global state |
| Tailwind CSS | 4 | DOM overlay styling |

---

## Setup

```bash
# 1. Install dependencies
npm install

# 2. Start dev server (opens at http://localhost:5173)
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build locally
npm run preview
```

Requires Node 18+.

---

## Controls

| Key | Action |
|-----|--------|
| WASD | Move |
| Mouse | Look around |
| Space | Jump |
| E / Click | Interact with highlighted object |
| ESC | Open menu |

---

## How to Replace Placeholder Content

### Name & bio (About panel)
Edit `src/components/ui/panels/AboutPanel.jsx`. Replace the name, title, and bio text directly in the JSX.

### Projects
Edit `src/components/ui/panels/ProjectsPanel.jsx`. Each project card is an object in the `PROJECTS` array at the top of the file — update `title`, `description`, `tech`, and `link`.

### Resume
Edit `src/components/ui/panels/ResumePanel.jsx`. Update the experience entries, the LinkedIn URL, and replace the resume PDF download link with your own hosted file.

### Skills
Edit `src/components/ui/panels/SkillsPanel.jsx`. The `SKILLS` array contains `{ name, color }` objects — add, remove, or rename as needed.

---

## How to Add a New Zone

1. **Create the structure component** in `src/components/structures/MyZone.jsx`. Give at least one `<mesh>` the userData `{ interactive: true, action: 'myzone', label: 'My Zone' }`.

2. **Add it to the world** in `src/scenes/World.jsx`:
   ```jsx
   import MyZone from '../components/structures/MyZone'
   // inside the JSX:
   <MyZone />
   ```

3. **Create the panel** in `src/components/ui/panels/MyZonePanel.jsx`. It receives an `onClose` prop — call it to close the panel.

4. **Register the panel** in `src/components/ui/PanelRouter.jsx`:
   ```jsx
   const MyZonePanel = lazy(() => import('./panels/MyZonePanel'))
   // inside the JSX:
   {activePanel === 'myzone' && <MyZonePanel onClose={onClose} />}
   ```

5. **Add a minimap dot** in `src/components/ui/MiniMap.jsx` — append to the `ZONES` array:
   ```js
   { name: 'My Zone', wx: X, wz: Z, color: '#hexcolor' }
   ```

6. **Add a menu link** in `src/components/ui/MenuOverlay.jsx` — append to `SECTIONS`.

---

## Day / Night Cycle

The cycle runs continuously over **120 seconds**. Colours:

| Time | Sky | Light |
|------|-----|-------|
| Dawn / dusk | Warm orange gradient | Warm orange `#ff8c42` |
| Noon | Bright blue | White |
| Night | Dark | Dim blue `#1a1a3e` |

The **Night Owl** achievement fires the first time the sun dips below the horizon.

---

## Achievements

| ID | Trigger |
|----|---------|
| `first_steps` | First WASD movement |
| `curious` | First panel opened |
| `explorer` | All 4 panels opened at least once |
| `night_owl` | Night phase reached in day/night cycle |
| `speedrunner` | All 4 panels opened within 3 minutes |

Achievements are stored in Zustand (in-memory, reset on page reload). To persist them add `localStorage` middleware to the store.

---

## Deployment

### Vercel (recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Vercel auto-detects Vite. No extra configuration needed.

### GitHub Pages

1. Install the `gh-pages` package:
   ```bash
   npm install --save-dev gh-pages
   ```

2. Add to `vite.config.js`:
   ```js
   export default defineConfig({
     base: '/your-repo-name/',
     // ...
   })
   ```

3. Add to `package.json` scripts:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d dist"
   ```

4. Deploy:
   ```bash
   npm run deploy
   ```

---

## Known Limitations

- **No collision detection** — the player can walk through structures.
- **Achievements reset on reload** — Zustand store is in-memory only.
- **Pointer Lock on mobile** — Pointer Lock API is desktop-only; mobile visitors see the 3D scene but cannot navigate it.
- **Shadow map coverage** — the shadow camera covers the spawn area; structures very far from origin may lose shadow detail.
- **Sky at night** — the Three.js Sky shader does not render stars; the night sky appears as a flat dark gradient.
- **Stats panel** — visible only in development (`import.meta.env.DEV`), hidden in production builds.
