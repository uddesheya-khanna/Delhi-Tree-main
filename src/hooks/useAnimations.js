import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useGSAPAnimation(animateFn, deps = []) {
  const ref = useRef(null)

  useEffect(() => {
    if (!ref.current) return
    const ctx = gsap.context(() => {
      animateFn(ref.current, gsap)
    })
    return () => ctx.revert()
  }, deps)

  return ref
}

export function useScrollTrigger(triggerRef, animationConfig) {
  useEffect(() => {
    if (!triggerRef?.current) return
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: triggerRef.current,
        start: animationConfig.start || 'top 80%',
        end: animationConfig.end,
        scrub: animationConfig.scrub ?? false,
        toggleActions: animationConfig.toggleActions,
      },
    })
    if (animationConfig.animate) {
      tl.add(animationConfig.animate())
    }
    return () => ScrollTrigger.getAll().forEach((t) => t.kill())
  }, [triggerRef, animationConfig])
}

export function animateBeforeAfter(ref, isAfter) {
  if (!ref?.current) return
  gsap.to(ref.current, {
    opacity: isAfter ? 1 : 0.3,
    scale: isAfter ? 1 : 0.98,
    duration: 0.6,
    ease: 'power2.out',
  })
}
