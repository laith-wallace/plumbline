# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start Vite dev server (localhost:5173)
npm run build    # Production build → dist/
npm run lint     # ESLint (flat config)
npm run preview  # Preview production build locally
```

No test framework is configured.

## Architecture

**Stack:** React 19 + Three.js + D3 + Vite. No TypeScript, no routing, no backend. Purely client-side SPA.

**Entry point:** `src/App.jsx` renders `src/components/PlumbLineObservatory.jsx`, which holds view state and lazy-loads four views from `src/components/views/` (Sphere, ForceGraph, Radar, Timeline).

- `src/constants/nodes.js`: the analysed cases (`NODES`)
- `src/constants/data.js`: `MANIPULATION_TYPES`, `BIBLICAL_PRINCIPLES`, `TRIBES`, `SCORE_STATUS`, `VIEW_MODES`
- `src/hooks/useNodeData.js`: filtering, and edges built from shared manipulation types or biblical principles
- `src/components/Sidebar.jsx`, `NodeDetailPanel.jsx`, `ViewSwitcher.jsx`: UI overlays

Styling is inline `style` props plus CSS variables in `src/index.css`.

## Data model

Each node has:
- `tribe`: RIGHT, LEFT, RELIGION or GEOPOLITICS (sets node colour)
- `manipulation[]`: keys from `MANIPULATION_TYPES`. The ten `core: true` keys are the framework's named patterns (AFAFF, SCALE, MOTIVE, TRIBAL, BINARY, AFFECTIVE, PRECEDENT, UNFALSIFIABLE, MONOCAUSAL, IDENTITY). URGENCY, ASYM, CATEGORY and FLUENCY are supplementary
- `biblical[]`: keys from `BIBLICAL_PRINCIPLES`. GREAT means Great Controversy
- `plumb{}`: 1 to 5 for process, locus, uplift, means, blueprint. All views assume this scale
- `plumbRaw` (optional): original scores when the analysis used /10. Convert with `plumb10()` in nodes.js
- `scoreStatus`: `recorded` (scores copied from the analysis), `derived` (assigned from the written verdict) or `legacy` (seed data, sources unverified). Missing means legacy
- `date` + `dateBasis`: `content` (publication date) or `analysed` (date it was scored)
- `pairedWith` (optional): id of the other side in a scored debate. Score each debater as their own node
- `sourceChat`, `source`, `url`, `verdict`, `description`

## Adding an analysis

1. Copy the five PLUMB scores exactly if the analysis gave them, and set `scoreStatus: "recorded"`
2. If it only gave a written verdict, set `scoreStatus: "derived"` so the panel flags it
3. Never invent a URL. Use `url: null` when there is no verified link
4. Keep the tribe balance honest. The framework holds every side to the same line

## Deployment

Vercel — automatic deploy on push to `main`.
