Role: Senior frontend engineer, React + Three.js specialist.
Context: Phase 1 is done. We have a Vite + R3F scene with a ground plane, sky, lighting, and a Zustand store (isLocked, activePanel). Now build the control system. Do not touch the world or UI yet.
Deliver these files completely:
src/systems/useControls.js — a custom hook that:

Listens to keydown/keyup for W, A, S, D, Space
Returns a keys ref object { w, a, s, d, space } (booleans)
Cleans up listeners on unmount

src/systems/useMovement.js — a custom hook that:

Takes keys ref and controlsRef (PointerLockControls ref)
Uses useFrame to apply velocity each frame
Movement speed: 5 units/sec
Applies simple gravity + jump (jump velocity 5, gravity -20)
Clamps player Y to minimum 1.7 (eye height, no falling through floor)
Camera bob: sine wave on camera Y, amplitude 0.05, frequency 8, only when moving on ground
No physics engine — just manual velocity vector

src/systems/PlayerController.jsx — a component that:

Renders <PointerLockControls> from drei, stores ref in Zustand isLocked
On lock/unlock: calls setLocked(true/false)
Uses useControls and useMovement internally
Exports as default

Update src/App.jsx — add <PlayerController /> inside <Canvas>. Remove the test cube.
src/components/ui/StartScreen.jsx — full-screen overlay (outside Canvas) shown when !isLocked:

Dark semi-transparent background
Title: "Click to Enter"
Controls listed: WASD move, Mouse look, E interact, ESC menu
A "Enter World" button that calls document.body.requestPointerLock() (R3F PointerLockControls picks this up)
Styled with Tailwind, Minecraft-feel (dark bg, green button, monospace font)

Rules:

Movement must feel smooth — use delta time in useFrame
No clipping through ground
No world structures yet
No interaction yet
Confirm at the end: what player start position is set and what phase 3 builds next