# Manual Test Checklist

Run the game from a local HTTP server, then verify the following in a modern desktop browser.

## Startup and interface

- [ ] The title overlay appears on first load.
- [ ] The canvas and field console are visible.
- [ ] Level tabs switch between Level 1 and Level 2.
- [ ] The layout remains usable when the browser is resized.

## Controls

- [ ] Start button begins the selected level.
- [ ] Space alternates the field.
- [ ] Pole tiles reverse their displayed polarity.
- [ ] A and D change the selected node.
- [ ] Clicking a node selects it.
- [ ] Arrow keys and the slider adjust field strength.
- [ ] Pause and Resume work.
- [ ] Restart and R reset the active level.

## Level 1

- [ ] Eight ions are spawned.
- [ ] Delivered, in-flight and lost counters update.
- [ ] Completing the objective shows the Level 1 intermission.
- [ ] Enter or the intermission button opens Level 2.

## Level 2

- [ ] Three nodes are available.
- [ ] Warp threads move and can collide with ions.
- [ ] Output chute selection changes the next ion destination.
- [ ] The balance meter and chute counters update.
- [ ] Victory requires ten deliveries and a chute difference of at most two.

This checklist is a manual test plan; boxes should only be checked after running the corresponding test in a browser.
