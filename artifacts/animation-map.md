# Animation Map — Urban Green Corridor Planning Platform

Every animation timeline, trigger, easing, and duration used in the product.

---

## 1. HERO INTRO

### `heroIntroMaster`
- **Trigger:** Page load (no scroll yet).
- **Duration:** 4.2s total.
- **Easing:** Custom `expo.out` for camera; `sine.inOut` for haze.
- **Layers:** Map container (opacity), map camera (flyTo), heat haze overlay (opacity), headline (opacity + y), subline (opacity + y stagger).
- **Steps:**
  1. Map container fades from 0 → 1 (0.8s, expo.out).
  2. Camera flies from high/zoomed-out to hero position (3s, expo.out, delay 0.2).
  3. Heat haze fades in (1.5s, sine.inOut, delay 0.5).
  4. Headline fades in + y from 24px (1s, back.out(1.2), delay 1.2).
  5. Subline words stagger in (0.06s stagger, 0.8s each, back.out(1.1), delay 2).

### `heroScrollReveal`
- **Trigger:** ScrollTrigger, scrub. Trigger: hero section; start: top top; end: bottom top (100vh scroll).
- **Duration:** Driven by scroll (scrub: 1).
- **Easing:** Linear (scrub).
- **Layers:** Map pitch (45 → 58), map bearing (-17 → -12), map container filter (grayscale 1 → 0, hue-rotate, saturation), heat haze opacity (1 → 0), green overlay opacity (0 → 0.15).
- **Effect:** As user scrolls down, map tilts, loses grey, gains green tint, haze fades.

---

## 2. MAP SCENE (LIVING CITY)

### `mapCameraGlide`
- **Trigger:** Any programmatic camera change (route fit, focus).
- **Duration:** 1.8s (shortest), 2.8s (greenest).
- **Easing:** Custom cubic (0.25, 0.46, 0.45, 0.94) — smooth deceleration at end.
- **Implementation:** MapLibre `flyTo` with `duration` and optional `curve`.

### `corridorLineDraw`
- **Trigger:** When corridor layer is visible and `isAfterView` becomes true.
- **Duration:** 1.4s per corridor (stagger 0.2s).
- **Easing:** `power2.inOut`.
- **Mechanism:** Animate `line-dasharray` offset from full dash (invisible) to 0 (full line visible), or drive opacity/scale via GSAP + setPaintProperty in onUpdate.

### `treePop`
- **Trigger:** When tree/circle symbols are added or when switching to After.
- **Duration:** 0.7s per tree cluster, stagger 0.05s.
- **Easing:** `back.out(1.4)` — overshoot then settle.
- **Mechanism:** Circle layer paint: `circle-radius` or a scale proxy animated 0 → 1 with back.out; or DOM markers with GSAP scale.

### `ambientBreathing`
- **Trigger:** Continuous (repeat: -1, yoyo).
- **Duration:** 4s per cycle.
- **Easing:** `sine.inOut`.
- **Layers:** Subtle map container transform translateY(0 → -3px); sidebar panels subtle scale(1 → 1.002); heat haze opacity 0.3 → 0.5.
- **Effect:** City “breathing” — very subtle so it doesn’t distract.

---

## 3. ROUTE SELECTION

### `routeSelectShortest`
- **Trigger:** User selects “Shortest route”.
- **Duration:** 0.5s total.
- **Easing:** `power2.in` — fast, sharp stop.
- **Layers:** Route line draw (dash offset 0.5s); map fitBounds (0.4s); selection card scale 1 → 1.02 → 1 (0.15s); deselected card opacity 0.9 → 0.5 (0.3s).

### `routeSelectGreenest`
- **Trigger:** User selects “Greenest route”.
- **Duration:** 1.6s total.
- **Easing:** `sine.inOut` and `back.out(1.2)` for organic growth.
- **Layers:** Route line “grows” along path (1.2s, sine.inOut); map fitBounds slower (1.2s); selection card scale 1 → 1.05 → 1 (0.5s, back.out); green glow pulse on card (0.8s); deselected card fades gently (0.6s).

---

## 4. BEFORE / AFTER TRANSFORMATION

### `beforeAfterMaster`
- **Trigger:** User toggles Before ↔ After.
- **Duration:** 2.2s (to After), 1.8s (to Before).
- **Easing:** To After: `expo.out` for color/light, `back.out(1.3)` for trees. To Before: `power2.inOut`.
- **Layers (to After):**
  1. Map container filter: saturate 1 → 0.8, hue-rotate 0 → -6deg, brightness 1 → 1.02 (1s).
  2. Heat haze opacity: 1 → 0 (1.2s).
  3. Corridor line opacity + color (0.8s).
  4. Greenery fill opacity (0.8s).
  5. Tree symbols scale 0 → 1 (0.9s, back.out(1.3), stagger 0.04s).
  6. Toggle thumb position (0.4s, back.out(1.2)).
  7. Sidebar panel “greens” — border color, shadow (0.6s).
- **Layers (to Before):** Reverse order; shorter durations; no overshoot.

---

## 5. PLANNER 3D MOCKUP (HERO SCENE)

### `plannerSceneEnter`
- **Trigger:** When 3D mockup section enters viewport (ScrollTrigger).
- **Duration:** 2s.
- **Easing:** `expo.out`.
- **Layers:** Canvas opacity 0 → 1; camera position from (0, 8, 16) to (0, 4, 12); ground color from grey to light green tint.

### `forestGrowFromGround`
- **Trigger:** When `isAfter` becomes true inside mockup.
- **Duration:** 2.5s.
- **Easing:** `back.out(1.5)` for trees; `power2.inOut` for ground.
- **Mechanism:** Each tree mesh scale Y from 0 to 1 (stagger 0.08s); ground material color lerp; camera slowly orbits (optional).

### `plannerCameraFloat`
- **Trigger:** Continuous in 3D scene.
- **Duration:** 12s per loop.
- **Easing:** `sine.inOut`.
- **Mechanism:** Camera position/rotation subtle drift (e.g. small circular or figure-8 motion) so the shot feels alive.

---

## 6. UI PANELS

### `panelEnter`
- **Trigger:** Panel mounts or becomes visible.
- **Duration:** 0.8s.
- **Easing:** `back.out(1.1)`.
- **Layers:** opacity 0 → 1; x 24px → 0; scale 0.98 → 1; filter blur(4px) → 0.
- **Stagger:** 0.1s between panels if multiple.

### `panelExit`
- **Trigger:** Panel unmounts or hides.
- **Duration:** 0.5s.
- **Easing:** `power2.in`.
- **Layers:** opacity 1 → 0; x 0 → -16px.

### `panelIdle`
- **Trigger:** Continuous (repeat: -1, yoyo).
- **Duration:** 5s.
- **Easing:** `sine.inOut`.
- **Layers:** translateY(0 → -2px); box-shadow subtle pulse.
- **Effect:** Glassmorphism panels feel “floating”.

---

## Easing Reference (Custom)

| Name        | Use case              | GSAP / Custom        |
|------------|------------------------|----------------------|
| expo.out   | Camera, big reveals    | `expo.out`          |
| back.out   | Pop, overshoot         | `back.out(1.2–1.5)` |
| sine.inOut | Gentle, organic       | `sine.inOut`        |
| power2.in  | Sharp stop (shortest)  | `power2.in`         |
| power2.inOut| Reversals, morph      | `power2.inOut`      |

All timelines use GSAP; no single `gsap.to` for critical motion — everything is timeline-based for orchestration.
