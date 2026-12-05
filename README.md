# G1464: Loom Quadrupole

**The Ion Weaver** is a two-level HTML5 Canvas physics puzzle set in atmospheric tapestry-weaving lofts.

## Play online
Open the [live game](https://rathipriya-g.github.io/Loom-Quadrupole/). No installation or build step is required.

## Before you start
The game shows an instruction briefing before each level. Read it, then press **START LEVEL 1**. You can also press **Enter**.

### Level 1 — Calibration Chamber
- Select the quadrupole node closest to the bend (click its ring or use **A / D**).
- Press **Space** or click **ALTERNATE FIELD** to reverse the four pole charges.
- Adjust the field strength with the slider or **Left / Right** arrows.
- Guide all **8 ions** through the winding tube to the collector.
- Three lost ions cause a field collapse.

After all eight ions are delivered, the Level 1 completion screen appears. Choose **ENTER LEVEL 2** or press **Enter**.

### Level 2 — The Double Loom
- Select among three field nodes.
- Tune polarity and field strength as in Level 1.
- Click output chute **A** or **B** near the right side of the chamber to route the next ion.
- Deliver **10 ions** and keep the two chute totals within **2**.
- Avoid the moving warp threads; three lost ions end the attempt.

## Controls

| Input | Action |
|---|---|
| Space | Alternate the four-pole field |
| Left / Right arrows | Decrease / increase field strength |
| A / D | Select previous / next quadrupole node |
| Click a node ring | Select that node |
| Click a pole tile | Reverse one electrode |
| Field strength slider | Adjust field strength |
| Click output chute A or B (Level 2) | Choose the destination for the next delivered ion |
| Pause | Pause / resume |
| Restart or R | Restart the current level |
| Enter | Start or continue after a briefing |

## Troubleshooting
- If the game does not start, click **START LEVEL 1** on the briefing overlay or press **Enter**.
- If the screen looks stuck, click **RESTART** or press **R**.
- Use a current version of Chrome, Edge, Firefox or Safari.
- The game is designed for a laptop/desktop screen; use the full browser window for the control panel.

## Development
Run locally with `python -m http.server 8000` from the repository folder, then visit `http://localhost:8000`.
