Role: Senior frontend engineer, React + Three.js specialist.
Context: Phases 1–4 done. Interaction system is wired — clicking objects sets activePanel in Zustand ('about' | 'projects' | 'skills' | 'resume' | null). Now build all 4 UI panels. These are 2D React overlays, not 3D objects.
All panels share these rules:

Full-screen fixed overlay, z-index: 50
Background: rgba(0,0,0,0.85) with a subtle dark border
Closes on ESC key or ✕ button → calls setActivePanel(null) then re-engages pointer lock
Fade-in animation (Tailwind animate-fadeIn — define in tailwind.config.js)
Monospace or pixel-feel font for headings, clean sans for body
Scrollable content area, fixed header with close button

Deliver these files completely:
src/components/ui/PanelWrapper.jsx — shared wrapper:

Props: title, children, onClose
Renders: dark overlay, panel box (max-w-4xl, centered), title bar with ✕ button, scrollable body
Handles ESC keydown → calls onClose

src/components/ui/panels/AboutPanel.jsx:

Avatar: gray placeholder circle with initials
Name, title, 2-line bio (placeholder text)
Location + GitHub + LinkedIn (placeholder links)
3 stat blocks: Years coding, Projects shipped, Coffees consumed
Wrapped in <PanelWrapper title="About Me">

src/components/ui/panels/ProjectsPanel.jsx:

3-column responsive grid (Tailwind grid-cols-1 md:grid-cols-3)
6 hardcoded placeholder project cards
Each card: title, 1-line description, 3 tech tag pills, GitHub button, Live button
Cards have a dark background + green border on hover
Wrapped in <PanelWrapper title="Projects">

src/components/ui/panels/SkillsPanel.jsx:

Minecraft inventory grid layout: 9 columns × 4 rows = 36 cells
Each cell: colored emoji icon + skill name below (font-size 10px)
On hover: tooltip above cell showing skill name + category
Populate with 20–28 real skills (JS, React, Python, Docker, etc.) + fill rest as empty slots
Category colors: Languages=blue, Frameworks=green, Tools=yellow, Cloud=purple
Wrapped in <PanelWrapper title="Skills — Inventory">

src/components/ui/panels/ResumePanel.jsx:

Centered card, book-page aesthetic (off-white background, dark text)
Name + title at top
3–4 line professional summary (placeholder)
Experience section: 2 placeholder jobs with dates and bullet points
Two buttons: "Download PDF" (href="/resume.pdf") and "View on LinkedIn"
Wrapped in <PanelWrapper title="Resume">

src/components/ui/PanelRouter.jsx — reads activePanel from Zustand, renders the correct panel using React.lazy + Suspense. When activePanel is null, renders nothing.
Update src/App.jsx — add <PanelRouter /> outside Canvas.
Rules:

No inline styles — Tailwind only
Closing any panel must re-engage pointer lock
Lazy load each panel component
Every panel must be scrollable if content overflows
End response with: the complete updated App.jsx