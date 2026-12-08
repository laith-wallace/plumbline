# The Plumb Line Observatory

A critical epistemology instrument for mapping manipulation patterns and biblical principles in modern discourse.

## Views

- **Walls (1)**: the front door. Every case is a wall of five courses, one per PLUMB measure. The lower the score, the further it leans from the line.
- **2D Network (2)**: clustering and shared patterns.
- **Fingerprint (3)**: compare two cases across the five measures.
- **Timeline (4)**: cases over time.
- **Sphere (5)**: the original 3D view.

Select a case to download its verdict card as a PNG. Scored debates open as a face-off, with both walls either side of the line.

## The archive

22 analysed cases, drawn from Plumb Line analyses. Each score is marked:

- **Recorded**: the five PLUMB scores came straight from the analysis
- **Derived**: scored from the written verdict
- **Legacy**: first-version seed data, sources still to verify

Debates are scored per side, so each debater is a node linked to their opponent.

## Keyboard Shortcuts

- `1`-`5`: Switch View Modes
- `C`: Toggle Tribe Clustering (Force Graph)
- `L`: Toggle Node Labels (Force Graph)
- `Esc`: Clear Selection / Reset View

## Tech Stack
- React 19 + Three.js + D3 + Vite
- Code-splitting with Lazy Loading for visual modules

## Getting Started

1. Install dependencies: `npm install`
2. Run development server: `npm run dev`
3. Build for production: `npm run build`

## Deployment

Connected to Vercel for automatic deployment on push to `main`.
