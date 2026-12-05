# Architecture

Loom Quadrupole is a client-side browser game built with HTML, CSS and vanilla JavaScript.

## Runtime layers

- **HTML shell:** defines the canvas, level tabs, field console, counters and overlays.
- **CSS presentation:** styles the weaving-loft console and adapts the layout to smaller screens.
- **Canvas renderer:** draws the loom grid, winding tube, quadrupole nodes, ions, warp threads and output chutes.
- **Simulation:** updates ion travel, field polarity, field strength, collision checks, particles and level progression.
- **Input layer:** connects buttons, keyboard shortcuts, range input and canvas clicks to game state.

## Frame lifecycle

1. The animation loop calculates a bounded delta time.
2. The simulation advances spawning, ions, moving threads and particles.
3. Collision and delivery conditions are checked.
4. HUD values are synchronized with the state.
5. The canvas is redrawn.
6. The next frame is requested while the simulation is running.

The project intentionally has no build system or server dependency. A static local HTTP server is sufficient.
