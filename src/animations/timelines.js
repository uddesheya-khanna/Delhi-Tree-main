/**
 * Urban Green Corridor — All GSAP timelines in one place.
 * Custom eases only; no default ease.
 * Use: import { heroIntroMaster, beforeAfterMaster, ... } from '@/animations/timelines'
 */

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// ─── Custom eases (register once) ─────────────────────────────────────────
const EASE = {
  expoOut: 'expo.out',
  expoInOut: 'expo.inOut',
  backOut12: 'back.out(1.2)',
  backOut13: 'back.out(1.3)',
  backOut14: 'back.out(1.4)',
  backOut15: 'back.out(1.5)',
  sineInOut: 'sine.inOut',
  power2In: 'power2.in',
  power2Out: 'power2.out',
  power2InOut: 'power2.inOut',
}

// ─── 1. HERO INTRO ─────────────────────────────────────────────────────────

/**
 * Hero intro master: map fade-in, camera fly-in, heat haze, text stagger.
 * Trigger: on mount. Duration: ~4.2s.
 */
export function heroIntroMaster(refs) {
  const { mapContainerRef, mapRef, heatHazeRef, headlineRef, sublineRef } = refs
  const tl = gsap.timeline({ defaults: { ease: EASE.expoOut } })

  if (mapContainerRef?.current) {
    tl.fromTo(mapContainerRef.current, { opacity: 0 }, { opacity: 1, duration: 0.8 }, 0)
  }
  if (mapRef?.current) {
    const map = mapRef.current
    const start = { center: [77.209, 28.58], zoom: 11, pitch: 30, bearing: -25 }
    const end = { center: [77.209, 28.6139], zoom: 13, pitch: 45, bearing: -17 }
    map.jumpTo(start)
    tl.add(
      () => {
        map.flyTo({ ...end, duration: 3, essential: true })
      },
      0.2
    )
  }
  if (heatHazeRef?.current) {
    tl.fromTo(heatHazeRef.current, { opacity: 0 }, { opacity: 0.6, duration: 1.5, ease: EASE.sineInOut }, 0.5)
  }
  if (headlineRef?.current) {
    tl.fromTo(
      headlineRef.current,
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 1, ease: EASE.backOut12 },
      1.2
    )
  }
  if (sublineRef?.current) {
    const words = sublineRef.current.querySelectorAll('.hero-word')
    tl.fromTo(
      words,
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.8, stagger: 0.06, ease: EASE.backOut12 },
      2
    )
  }
  return tl
}

/**
 * Hero scroll reveal: scrub. Map tilts, grey → color, haze fades, green tint.
 * Trigger: ScrollTrigger on hero section. Scrub: 1.
 */
export function heroScrollReveal(triggerEl, refs) {
  if (!triggerEl || !refs) return null
  const { mapRef, heatHazeRef, greenOverlayRef } = refs

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: triggerEl,
      start: 'top top',
      end: 'bottom top',
      scrub: 1,
    },
  })

  tl.to(
    {},
    {
      duration: 1,
      onUpdate: function () {
        const map = mapRef?.current
        if (map) {
          const p = this.progress()
          map.easeTo({ pitch: 45 + p * 13, bearing: -17 + p * 5, duration: 0 })
        }
      },
    },
    0
  )
  if (refs.mapContainerRef?.current) {
    tl.fromTo(
      refs.mapContainerRef.current,
      {
        filter: 'saturate(0.85) hue-rotate(0deg) grayscale(1)',
        width: '100%',
        height: '100vh',
        top: 0,
        left: 0,
      },
      {
        filter: 'saturate(1) hue-rotate(0deg) grayscale(0)',
        width: 'calc(100% - 360px)',
        height: 'calc(100vh - 65px)',
        top: 65,
        left: 0,
        duration: 1,
      },
      0
    )
  }
  if (heatHazeRef?.current) {
    tl.to(heatHazeRef.current, { opacity: 0, duration: 1 }, 0)
  }
  if (greenOverlayRef?.current) {
    tl.to(greenOverlayRef.current, { opacity: 0.15, duration: 1 }, 0.3)
  }
  return tl
}

// ─── 2. ROUTE SELECTION ───────────────────────────────────────────────────

/** Shortest route: fast, sharp. */
export function routeSelectShortest(mapRef, bounds, routeLineRef, cardRef, otherCardRef) {
  const tl = gsap.timeline({ defaults: { ease: EASE.power2In } })
  if (mapRef?.current && bounds) {
    tl.add(() => mapRef.current.fitBounds(bounds, { padding: 60, duration: 0.4 }), 0)
  }
  if (cardRef?.current) {
    tl.to(cardRef.current, { scale: 1.02, duration: 0.12 }, 0)
    tl.to(cardRef.current, { scale: 1, duration: 0.15 }, 0.15)
  }
  if (otherCardRef?.current) {
    tl.to(otherCardRef.current, { opacity: 0.5, duration: 0.3 }, 0)
  }
  return tl
}

/** Greenest route: slow, organic, growing. */
export function routeSelectGreenest(mapRef, bounds, routeLineRef, cardRef, otherCardRef) {
  const tl = gsap.timeline({ defaults: { ease: EASE.sineInOut } })
  if (mapRef?.current && bounds) {
    tl.add(() => mapRef.current.fitBounds(bounds, { padding: 60, duration: 1.2 }), 0)
  }
  if (cardRef?.current) {
    tl.to(cardRef.current, { scale: 1.05, duration: 0.25, ease: EASE.backOut12 }, 0)
    tl.to(cardRef.current, { scale: 1, duration: 0.35 }, 0.3)
  }
  if (otherCardRef?.current) {
    tl.to(otherCardRef.current, { opacity: 0.5, duration: 0.6 }, 0)
  }
  return tl
}

// ─── 3. BEFORE / AFTER MASTER ─────────────────────────────────────────────

/**
 * Before → After or After → Before. Map filter, haze, corridors, trees, toggle thumb, panels.
 */
export function beforeAfterMaster(isAfter, refs) {
  const {
    mapContainerRef,
    heatHazeRef,
    toggleThumbRef,
    toggleTrackRef,
    corridorLineRef,
    treeLayerRef,
  } = refs || {}

  const tl = gsap.timeline({ defaults: { ease: EASE.power2InOut } })
  const durationOut = 2.2
  const durationIn = 1.8

  if (isAfter) {
    if (mapContainerRef?.current) {
      tl.to(mapContainerRef.current, {
        filter: 'saturate(0.8) hue-rotate(-6deg) brightness(1.02)',
        duration: 1,
      }, 0)
    }
    if (heatHazeRef?.current) {
      tl.to(heatHazeRef.current, { opacity: 0, duration: 1.2 }, 0)
    }
    if (toggleThumbRef?.current && toggleTrackRef?.current) {
      const x = toggleTrackRef.current.offsetWidth - 36
      tl.to(toggleThumbRef.current, { x, duration: 0.4, ease: EASE.backOut12 }, 0.2)
    }
  } else {
    if (mapContainerRef?.current) {
      tl.to(mapContainerRef.current, {
        filter: 'saturate(1) hue-rotate(0deg) brightness(1)',
        duration: 1,
      }, 0)
    }
    if (heatHazeRef?.current) {
      tl.to(heatHazeRef.current, { opacity: 0.7, duration: 1 }, 0)
    }
    if (toggleThumbRef?.current) {
      tl.to(toggleThumbRef.current, { x: 4, duration: 0.35, ease: EASE.power2Out }, 0.2)
    }
  }
  return tl
}

// ─── 4. UI PANELS ─────────────────────────────────────────────────────────

/** Panel enter: glassmorphism block. */
export function panelEnter(panelRef, delay = 0) {
  if (!panelRef?.current) return gsap.timeline()
  return gsap.timeline().fromTo(
    panelRef.current,
    { opacity: 0, x: 24, scale: 0.98 },
    { opacity: 1, x: 0, scale: 1, duration: 0.8, delay, ease: EASE.backOut12 }
  )
}

/** Panel stagger: multiple children. */
export function panelStaggerEnter(containerRef, stagger = 0.1, delay = 0) {
  if (!containerRef?.current?.children?.length) return gsap.timeline()
  return gsap.timeline().fromTo(
    containerRef.current.children,
    { opacity: 0, y: 16 },
    { opacity: 1, y: 0, duration: 0.6, stagger, delay, ease: EASE.backOut12 }
  )
}

/** Panel exit. */
export function panelExit(panelRef) {
  if (!panelRef?.current) return gsap.timeline()
  return gsap.timeline().to(panelRef.current, {
    opacity: 0,
    x: -16,
    duration: 0.5,
    ease: EASE.power2In,
  })
}

/** Idle breathing: subtle float. */
export function panelIdle(panelRef, y = 2, duration = 5) {
  if (!panelRef?.current) return null
  return gsap.to(panelRef.current, {
    y: -y,
    duration: duration / 2,
    ease: EASE.sineInOut,
    yoyo: true,
    repeat: -1,
  })
}

// ─── 5. AMBIENT / BREATHING ───────────────────────────────────────────────

export function ambientBreathing(mapContainerRef, hazeRef) {
  const tl = gsap.timeline({ repeat: -1, yoyo: true })
  if (mapContainerRef?.current) {
    tl.to(mapContainerRef.current, { y: -3, duration: 2, ease: EASE.sineInOut }, 0)
  }
  if (hazeRef?.current) {
    tl.to(hazeRef.current, { opacity: 0.5, duration: 2 }, 0)
  }
  return tl
}

// ─── 6. CORRIDOR DRAW / TREE POP (helpers; map paint driven in components) ─

/** Utility: animate a numeric value and call setPaint each frame. */
export function animatePaintProperty(map, layerId, property, from, to, duration, ease = EASE.power2InOut, onComplete) {
  const obj = { value: from }
  return gsap.to(obj, {
    value: to,
    duration,
    ease,
    onUpdate: () => {
      if (map.getLayer(layerId)) map.setPaintProperty(layerId, property, obj.value)
    },
    onComplete,
  })
}

/** Staggered back.out for list items (e.g. corridor list). */
export function staggerPop(refOrElements, duration = 0.5, stagger = 0.05) {
  const els = refOrElements?.current?.children ?? (Array.isArray(refOrElements) ? refOrElements : [])
  if (!els?.length) return gsap.timeline()
  return gsap.fromTo(els, { scale: 0.8, opacity: 0 }, { scale: 1, opacity: 1, duration, stagger, ease: EASE.backOut14 })
}

// ─── Export eases for use in components ───────────────────────────────────

export { EASE, ScrollTrigger }
