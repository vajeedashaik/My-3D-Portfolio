Role: Senior frontend engineer, React + Three.js specialist.
Context: Phases 1–3 done. We have a complete 3D world with 5 zones, first-person controls, and Zustand store. Interactive meshes are tagged with userData.interactive and userData.action. Now wire up the interaction system. No UI panels yet.
Deliver these files completely:
src/systems/useRaycaster.js — a custom hook that:

Runs inside useFrame
Fires a raycaster from screen center (0, 0) in camera direction
Checks intersections against all scene meshes where userData.interactive === true
Max interaction distance: 5 units
Returns hoveredObject (the mesh or null)
Uses useThree to get camera and scene

src/systems/InteractionManager.jsx — a component (lives inside Canvas) that:

Uses useRaycaster
When hoveredObject changes:

Sets emissive color to #ffffff and emissiveIntensity to 0.3 on hover
Resets previous hovered object's emissive on un-hover
Updates document.body.style.cursor to 'pointer' or 'crosshair'


Listens for click and keydown 'e' events
On interact: calls setActivePanel(hoveredObject.userData.action)
Also calls document.exitPointerLock() so the UI panel can receive mouse input

src/components/ui/Crosshair.jsx — a small fixed + at screen center:

Pure CSS/Tailwind, absolutely centered
White, 20×20px, thin lines
Only visible when isLocked === true

src/components/ui/InteractionHint.jsx — tooltip shown at screen center-bottom:

Shows "Press E — {label}" when hovering an interactive object
label comes from hoveredObject.userData.label
Fades in/out with Tailwind transition
Only visible when isLocked && hoveredObject
Gets hoveredObject via a Zustand slice (add hoveredLabel: null + setHoveredLabel to store)

Update src/store/useStore.js — add:
jshoveredLabel: null,
setHoveredLabel: (v) => ...
Update src/App.jsx — add <InteractionManager /> inside Canvas, add <Crosshair /> and <InteractionHint /> outside Canvas.
Rules:

Emissive highlight must reset correctly when moving away
Interaction must only fire when isLocked === true
No UI panels yet — setActivePanel sets the value but nothing renders it yet
Test all 4 actions fire correctly before moving on
End response with: exact Zustand store shape after this phase