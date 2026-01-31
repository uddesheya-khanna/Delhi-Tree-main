# Urban Green Corridor — Delhi

A 3D, map-first web platform for citizens and planners to reimagine Delhi as a cooler, greener, and more walkable city.

## Features

- **City Explorer**: 3D map, shortest + greenest route comparison, before/after toggle
- **Future Planner**: Miyawaki forest spots, heatmap, 3D street mockups
- **Suggest & rate** green corridors
- GSAP animations, Lenis smooth scroll, cartoon-stylized UI

## Setup

1. **Clone and install**

   ```bash
   npm install
   ```

2. **Run** (no API keys required)

   ```bash
   npm run dev
   ```

3. **Build**

   ```bash
   npm run build
   ```

## Tech Stack

- React + Vite
- Tailwind CSS
- GSAP + ScrollTrigger
- Lenis (smooth scroll)
- Zustand
- **MapLibre GL JS** + **OpenFreeMap** (free, no API key)
- OSRM (routing)
- React Three Fiber (3D mockups)

## Routes

- `/` — City Explorer
- `/planner` — Future Planner
