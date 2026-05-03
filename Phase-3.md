Role: Senior frontend engineer, React + Three.js specialist.
Context: Phases 1–2 done. We have a working R3F scene with first-person controls, pointer lock, camera bob, jump, and a Zustand store. Now build the world. Do not add interaction or UI panels yet — just the 3D geometry.
World is a fixed 60×60 unit map. Player spawns at [0, 1.7, 20] facing negative Z.
Build these files completely:
src/components/blocks/Block.jsx — a single reusable cube:

Props: position, size=[1,1,1], color, castShadow, receiveShadow
Uses userData passthrough prop (needed for raycasting later)
Memoized with useMemo for geometry

src/components/blocks/InstancedBlocks.jsx — instanced mesh for repeated same-color blocks:

Props: positions[], color, blockSize=[1,1,1]
Uses R3F <instancedMesh> with a count
Uses useEffect + Matrix4 to set each instance transform
Export as default

src/components/structures/AboutHouse.jsx:

Small house: 6×5×6 footprint
Walls: brown (#8B6914), Roof: dark red (#8B2500), Door gap: open (no mesh, just opening)
Position: [-20, 0, -10]
Mark the door frame mesh with userData={{ interactive: true, action: 'about', label: 'About Me' }}

src/components/structures/ProjectsLab.jsx:

Wider building: 10×4×8
Walls: gray (#555), accent stripe in blue (#1a6bbd)
3 "screen" quads on the front wall (flat colored planes, dark)
Position: [15, 0, -5]
Each screen: userData={{ interactive: true, action: 'projects', label: 'Projects' }}

src/components/structures/SkillsTower.jsx:

4×12×4 tower, 3 floors
Each floor a different color (language/framework/tools)
Position: [-5, 0, -25]
Floor entry planes: userData={{ interactive: true, action: 'skills', label: 'Skills' }}

src/components/structures/ResumePortal.jsx:

3×4 glowing portal frame (purple, #7c3aed)
Animated inner plane: pulsing opacity via useFrame
Position: [5, 0, -30]
Inner plane: userData={{ interactive: true, action: 'resume', label: 'Resume' }}

src/components/structures/SpawnArea.jsx:

Welcome sign post (stick + board)
Text on board: use <Text> from drei: "Welcome — Look around!"
Stone path blocks leading from spawn toward each structure (use InstancedBlocks)
Position: [0, 0, 15]

src/scenes/World.jsx — composes all structures + ground into one component. Import and place all structures above. Add decorative trees (simple: green box on brown cylinder) at 5–6 positions.
Update src/App.jsx — replace ground plane with <World />.
Rules:

No interaction logic yet (userData is set but not used)
No UI panels yet
Use InstancedBlocks for path stones and any repeated elements
Hard cap: fewer than 400 individual meshes total in the scene
Confirm mesh count estimate at end of response