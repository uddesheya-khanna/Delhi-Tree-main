# Scene Flow — User Flow → Animation Flow

## 1. Landing (City Explorer)

| User action           | Animation flow |
|-----------------------|----------------|
| Page load            | **heroIntroMaster** runs: map fades in, camera flies in, heat haze appears, headline then subline stagger in. |
| User scrolls down     | **heroScrollReveal** (scrub): map pitch/bearing change, grey → color, haze fades, green tint appears. |
| Scroll past hero      | Hero section pins or transitions; dashboard layout (map + sidebar) is visible; **panelEnter** for sidebar panels (stagger). |
| Idle on dashboard     | **ambientBreathing** (map + panels subtle float); **panelIdle** on glass panels. |

## 2. Route Search & Selection

| User action           | Animation flow |
|-----------------------|----------------|
| User submits route    | **panelEnter** for route options block; route cards stagger in. |
| User clicks “Shortest”| **routeSelectShortest**: route line draws fast, map fitBounds quick, selected card sharp scale, other fades. |
| User clicks “Greenest”| **routeSelectGreenest**: route line grows slowly, map fitBounds slower, card scales with overshoot, green glow pulse. |
| User changes selection| Same as above; previous route line fades or shrinks per timeline. |

## 3. Before / After Toggle

| User action           | Animation flow |
|-----------------------|----------------|
| User toggles to After | **beforeAfterMaster** (to After): map filter, haze out, corridors green, trees pop (stagger), toggle thumb, panel “green” accent. |
| User toggles to Before| **beforeAfterMaster** (to Before): reverse; shorter; no overshoot on trees. |
| Toggle mid-animation  | Timeline can be killed and reversed; prefer finishing current direction then allowing toggle again. |

## 4. Map Interaction (Ambient)

| User action           | Animation flow |
|-----------------------|----------------|
| None (idle)           | **ambientBreathing**: map container and panels subtle Y/scale; heat haze opacity gentle pulse. |
| Corridors visible     | **corridorLineDraw** when layer first shown or when switching to After (line draws in). |
| Tree symbols shown    | **treePop** (stagger, back.out). |
| Any camera change     | **mapCameraGlide**: all flyTo/fitBounds use same duration/ease (shortest vs greenest differentiated). |

## 5. Planner Page (3D Mockup)

| User action           | Animation flow |
|-----------------------|----------------|
| Scroll to mockup      | **plannerSceneEnter**: canvas fades in, camera eases into position. |
| 3D scene visible      | **plannerCameraFloat**: continuous subtle camera drift. |
| User toggles After    | **forestGrowFromGround**: trees scale up from ground (stagger), ground color, optional camera move. |
| User toggles Before   | Reverse: trees shrink, ground grey; same eases, shorter. |

## 6. Navigation & Global UI

| User action           | Animation flow |
|-----------------------|----------------|
| Route change (City ↔ Planner) | Header/nav already present; content swap with optional short fade (timeline). |
| Panel open / close    | **panelEnter** / **panelExit** for any floating panel. |
| Header                 | Enter on load (single timeline); no repeated animation on route change unless specified. |

---

## Master Timeline Dependencies

- **heroIntroMaster** → runs once on load.
- **heroScrollReveal** → ScrollTrigger; depends on hero section in DOM.
- **beforeAfterMaster** → depends on `isAfterView` (Zustand); drives map, overlay, toggle, panels.
- **routeSelectShortest / routeSelectGreenest** → depend on `selectedRoute` (Zustand); drive map fitBounds, route layer, option cards.
- **plannerSceneEnter** / **forestGrowFromGround** → depend on Planner route and `isAfterView` for 3D scene.

All orchestration is done via GSAP timelines; state (Zustand) triggers timeline play/reverse, not individual tweens.
