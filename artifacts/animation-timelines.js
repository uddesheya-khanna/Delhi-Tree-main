/**
 * Urban Green Corridor — All GSAP timelines in one place.
 * Custom eases only; no default ease.
 * Source: src/animations/timelines.js (this copy for artifact reference).
 */

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const EASE = {
  expoOut: 'expo.out',
  backOut12: 'back.out(1.2)',
  backOut14: 'back.out(1.4)',
  sineInOut: 'sine.inOut',
  power2In: 'power2.in',
  power2Out: 'power2.out',
  power2InOut: 'power2.inOut',
}

export function heroIntroMaster(refs) { /* map fade-in, camera fly-in, heat haze, text stagger */ }
export function heroScrollReveal(triggerEl, refs) { /* scrub: map tilt, grey→color, haze fade, green tint */ }
export function routeSelectShortest(mapRef, bounds, cardRef, otherCardRef) { /* fast, sharp */ }
export function routeSelectGreenest(mapRef, bounds, cardRef, otherCardRef) { /* slow, organic */ }
export function beforeAfterMaster(isAfter, refs) { /* map filter, haze, toggle thumb */ }
export function panelEnter(panelRef, delay) { /* glassmorphism enter */ }
export function panelStaggerEnter(containerRef, stagger, delay) { /* children stagger */ }
export function panelExit(panelRef) { /* exit */ }
export function panelIdle(panelRef, y, duration) { /* breathing float */ }
export function ambientBreathing(mapContainerRef, hazeRef) { /* continuous subtle */ }
export function animatePaintProperty(map, layerId, property, from, to, duration, ease, onComplete) { /* map paint */ }
export function staggerPop(refOrElements, duration, stagger) { /* list pop */ }

export { EASE, ScrollTrigger }
