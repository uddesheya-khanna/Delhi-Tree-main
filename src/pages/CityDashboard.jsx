import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { HeroIntro } from '../components/HeroIntro'
import { MapScene } from '../components/MapScene'
import { RouteSearch } from '../components/RouteSearch'
import { RouteOptions } from '../components/RouteOptions'
import { BeforeAfterToggle } from '../components/BeforeAfterToggle'
import { CorridorLayer } from '../components/CorridorLayer'
import { SuggestionPanel } from '../components/SuggestionPanel'
import { RatingSystem } from '../components/RatingSystem'
import { useStore } from '../store/useStore'
import {
  panelStaggerEnter,
  panelIdle,
  ScrollTrigger as ST,
} from '../animations/timelines'

gsap.registerPlugin(ScrollTrigger)

export function CityDashboard() {
  const sidebarRef = useRef(null)
  const dashboardSectionRef = useRef(null)
  const hasSearched = useStore((s) => !!s.shortestRoute && !!s.greenestRoute)

  useEffect(() => {
    if (!dashboardSectionRef.current || !sidebarRef.current) return
    const section = dashboardSectionRef.current
    const sidebar = sidebarRef.current
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 80%',
        end: 'top 50%',
        scrub: false,
        toggleActions: 'play none none none',
      },
    })
    tl.add(panelStaggerEnter({ current: sidebar }, 0.08, 0.1))
    const idleTweens = []
    Array.from(sidebar.children || []).forEach((child, i) => {
      const t = panelIdle({ current: child }, 2, 5 + i * 0.5)
      if (t) idleTweens.push(t)
    })
    return () => {
      tl.kill()
      idleTweens.forEach((t) => t.kill())
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === section) t.kill()
      })
    }
  }, [])

  return (
    <div className="relative">
      <HeroIntro />

      <div
        ref={dashboardSectionRef}
        className="flex min-h-screen relative z-10"
        style={{ paddingTop: '65px' }}
      >
        <div className="flex-1 min-h-[calc(100vh-65px)]" />
        <aside
          ref={sidebarRef}
          className="w-[360px] flex-shrink-0 p-5 overflow-y-auto flex flex-col gap-5 bg-gradient-to-b from-white/95 via-white/90 to-white/80 backdrop-blur-xl border-l border-white/60 shadow-[-8px_0_32px_rgba(0,0,0,0.06)]"
        >
          <RouteSearch onSearch={() => {}} />

          {hasSearched && (
            <div className="space-y-3">
              <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Route options
              </h4>
              <RouteOptions />
            </div>
          )}

          <BeforeAfterToggle />

          <CorridorLayer />

          <div className="space-y-2">
            <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Rate a corridor
            </h4>
            <div className="p-3 rounded-xl bg-white/80 border border-gray-100 shadow-sm">
              <p className="text-sm text-gray-600 mb-2">Lodhi Road Green Corridor</p>
              <RatingSystem corridorId="cor-1" />
            </div>
          </div>

          <SuggestionPanel />
        </aside>
      </div>
    </div>
  )
}
