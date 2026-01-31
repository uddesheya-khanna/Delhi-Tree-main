import { useRef, useEffect } from 'react'
import { useStore } from '../store/useStore'
import { MapScene } from './MapScene'
import { heroIntroMaster, heroScrollReveal, ScrollTrigger } from '../animations/timelines'

export function HeroIntro() {
  const heroRef = useRef(null)
  const mapContainerRef = useRef(null)
  const heatHazeRef = useRef(null)
  const greenOverlayRef = useRef(null)
  const headlineRef = useRef(null)
  const sublineRef = useRef(null)
  const mapRef = useRef(null)
  const mapFromStore = useStore((s) => s.mapRef)
  const setMapContainerRef = useStore((s) => s.setMapContainerRef)
  const setHeatHazeRef = useStore((s) => s.setHeatHazeRef)

  useEffect(() => {
    setMapContainerRef(mapContainerRef)
    setHeatHazeRef(heatHazeRef)
    return () => {
      setMapContainerRef(null)
      setHeatHazeRef(null)
    }
  }, [setMapContainerRef, setHeatHazeRef])

  useEffect(() => {
    mapRef.current = mapFromStore
  }, [mapFromStore])

  useEffect(() => {
    if (!mapFromStore || !heroRef.current) return

    mapRef.current = mapFromStore
    const map = mapFromStore
    map.jumpTo({ center: [77.209, 28.58], zoom: 11, pitch: 30, bearing: -25 })

    const refs = {
      mapContainerRef,
      mapRef,
      heatHazeRef,
      headlineRef,
      sublineRef,
    }
    const tl = heroIntroMaster(refs)
    tl.play()

    return () => {
      tl.kill()
    }
  }, [mapFromStore])

  useEffect(() => {
    if (!heroRef.current) return
    const refs = {
      mapContainerRef,
      mapRef,
      heatHazeRef,
      greenOverlayRef,
    }
    const st = heroScrollReveal(heroRef.current, refs)
    return () => {
      st?.kill()
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === heroRef.current) t.kill()
      })
    }
  }, [])

  return (
    <section
      ref={heroRef}
      className="relative h-screen w-full overflow-hidden"
      style={{ minHeight: '100vh' }}
    >
      <div
        ref={mapContainerRef}
        className="fixed left-0 top-0 w-full z-0"
        style={{
          height: '100vh',
          filter: 'saturate(0.85) grayscale(1)',
          willChange: 'filter, width, height, top',
        }}
      >
        <MapScene />
      </div>

      <div
        ref={heatHazeRef}
        className="absolute inset-0 pointer-events-none mix-blend-multiply"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 50% 40%, rgba(239,68,68,0.25) 0%, rgba(220,38,38,0.08) 50%, transparent 70%)',
          opacity: 0.6,
        }}
        aria-hidden
      />
      <div
        ref={greenOverlayRef}
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 100% 80% at 50% 50%, rgba(34,197,94,0.12) 0%, transparent 60%)',
          opacity: 0,
        }}
        aria-hidden
      />

      <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-8 pointer-events-none">
        <h1
          ref={headlineRef}
          className="text-4xl md:text-6xl font-display font-bold text-white drop-shadow-[0_2px_20px_rgba(0,0,0,0.5)] tracking-tight max-w-3xl"
        >
          Urban Green Corridor
        </h1>
        <p
          ref={sublineRef}
          className="mt-4 text-lg md:text-xl text-white/95 drop-shadow-[0_1px_10px_rgba(0,0,0,0.4)] max-w-2xl"
        >
          <span className="hero-word">Plan.</span>{' '}
          <span className="hero-word">Cool.</span>{' '}
          <span className="hero-word">Breathe.</span>
        </p>
      </div>
    </section>
  )
}
