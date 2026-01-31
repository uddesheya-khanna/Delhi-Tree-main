# Motion Style Guide — Urban Green Corridor Planning Platform

## Philosophy

- **The city is alive.** Every element breathes: subtle float, gentle parallax, light that shifts. Nothing is static.
- **Animation is the product.** Transitions are not decoration; they communicate state (before/after, route type, focus). If it moves, it matters.
- **Cinematic over snappy.** We favor longer, eased motions (1–3s) for hero moments; short, sharp moves only for “shortest route” or dismissals.
- **Layered, not sequential.** Map, UI, and overlays animate together on one master timeline where possible. Stagger creates rhythm, not chaos.

## Easing Rules

1. **No default ease.** Every tween uses an explicit ease: `expo.out`, `back.out(1.2)`, `sine.inOut`, `power2.in`, etc.
2. **Reveals / entrances:** `back.out(1.1–1.4)` for a slight overshoot (UI, trees, text).
3. **Camera / big motion:** `expo.out` or custom cubic for smooth deceleration at end.
4. **Organic / green:** `sine.inOut` or `back.out(1.2)` (e.g. greenest route, forest growth).
5. **Sharp / fast:** `power2.in` for “shortest” route or closing panels.
6. **Scroll-linked:** Linear (scrub) — the user’s hand is the easing.

## Speed Rules

| Context              | Duration   | Notes                          |
|----------------------|------------|---------------------------------|
| Hero intro           | 3–4.5s     | One-shot; slow camera + text   |
| Scroll-driven hero   | 100vh scrub| Map tilt + color shift         |
| Map camera glide     | 1.5–2.8s   | Never &lt; 1.2s                |
| Route draw (shortest)| 0.4–0.5s   | Fast, decisive                 |
| Route draw (greenest)| 1–1.4s     | Slower, “growing”              |
| Before/After        | 1.8–2.2s   | Full morph                     |
| Panel enter         | 0.7–0.9s   | Back.out                       |
| Panel exit          | 0.4–0.5s   | Power2.in                      |
| Idle / breathing     | 3–5s cycle | Very subtle                    |

## Animation Personality

- **Shortest route:** Fast, sharp, blue, minimal overshoot. Feels “efficient.”
- **Greenest route:** Slower, organic, green, slight overshoot (back.out). Feels “growing.”
- **Before:** Grey, flat, hot (haze, saturation). Motion can be slightly quicker when reverting.
- **After:** Green, depth, cool (desaturate haze, tint). Motion slightly longer, more “bloom.”

## Technical Rules

- **GSAP timelines** for all important motion; avoid one-off `gsap.to` for hero/route/before-after.
- **ScrollTrigger** for scroll-driven hero (map tilt, color, haze).
- **setPaintProperty** in GSAP `onUpdate` when driving map layer props (opacity, dash, etc.).
- **Lenis** already used for smooth scroll; GSAP ScrollTrigger works on top.
- **No CSS-only** for hero, route, or before/after; reserve CSS for micro hover if needed.
- **Cleanup:** All ScrollTrigger and repeating timelines killed/reverted in `useEffect` cleanup.

## Quality Bar

If it feels like a normal dashboard or admin panel, we’ve failed. It should feel like:

- Apple Maps Flyover  
- Google Earth storytelling  
- Awwwards / Netflix intro-level polish  

When in doubt: **fake it visually, animate it beautifully, and keep the city breathing.**
