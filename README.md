# G1464: Loom Quadrupole

**The Ion Weaver** is a single-screen 2D HTML5 Canvas physics puzzle set in atmospheric tapestry-weaving lofts.

## Play

No build step or dependencies are required.

1. Download or clone this repository.
2. Open the folder in VS Code.
3. Start a local server from the project folder:
   `python -m http.server 8000`
4. Visit **http://localhost:8000** in your browser.

You can also use the VS Code Live Server extension and open `index.html`.

## Levels

### Level 1 — Calibration Chamber
A two-node introductory stage. Learn to alternate the four-pole field and guide eight drifting ions through the winding tube. Three lost ions cause a field collapse.

### Level 2 — The Double Loom
A three-node challenge with moving tangled warp threads and two competing output chutes. Deliver ten ions and keep the chute totals within two ions. Three lost ions cause a field collapse.

## Controls

| Input | Action |
|---|---|
| Space | Alternate the four-pole field |
| Left / Right arrows | Decrease / increase field strength |
| A / D | Select previous / next quadrupole node |
| Click a node | Select that node |
| Click a pole tile | Reverse that pole's charge |
| Click output chute A or B (Level 2) | Choose where the next ion is routed |
| Field strength slider | Adjust field strength |
| Pause | Pause / resume the simulation |
| Restart or R | Restart the current level |
| Level tabs | Open either level |

## Gameplay notes

- The four pole tiles represent the quadrupole's north, east, south and west electrodes.
- Positive and negative charges are shown with teal and coral accents.
- Alternating the field reverses every pole and switches the phase.
- The field strength and selected node affect ion steering near the winding tube.
- In Level 2, the two output chutes alternate as ions arrive. Keep the totals balanced while avoiding moving warp threads.

## Project structure

```
Loom-Quadrupole/
├── index.html
├── styles.css
├── js/
│   └── game.js
└── README.md
```

## Technology

- HTML5
- CSS3
- JavaScript (vanilla)
- HTML5 Canvas 2D API

This is a self-contained browser game. It uses no backend, database, external game engine or package installation.
