import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MapScene } from '../components/MapScene'
import { MiyawakiLayer } from '../components/MiyawakiLayer'
import { Mockup3DScene } from '../components/Mockup3DScene'
import { BeforeAfterToggle } from '../components/BeforeAfterToggle'
import { useStore } from '../store/useStore'

gsap.registerPlugin(ScrollTrigger)

export function PlannerDashboard() {
  const mapRef = useRef(null)
  const storyRef = useRef(null)
  const mockupRef = useRef(null)
  const selectedMiyawaki = useStore((s) => s.selectedMiyawaki)
  const isAfterView = useStore((s) => s.isAfterView)
  const setSelectedMiyawaki = useStore((s) => s.setSelectedMiyawaki)

  useEffect(() => {
    if (!storyRef.current) return
    const sections = storyRef.current.querySelectorAll('.story-section')
    sections.forEach((section, i) => {
      gsap.fromTo(
        section,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 85%',
            end: 'top 50%',
            toggleActions: 'play none none reverse',
          },
        }
      )
    })
    return () => ScrollTrigger.getAll().forEach((t) => t.kill())
  }, [])

  return (
    <div className="min-h-[calc(100vh-65px)]">
      {/* Story sections with scroll */}
      <div ref={storyRef} className="max-w-4xl mx-auto px-6 py-12 space-y-24">
        <section className="story-section">
          <h2 className="text-4xl font-display font-bold text-gray-900 mb-4">
            Where should Delhi grow greener?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl">
            Use the Miyawaki forest spots map to find the best places for dense urban forests.
            Click a spot to see a 3D mockup of the transformation.
          </p>
        </section>

        {/* Map + Miyawaki panel */}
        <section className="story-section grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 h-[450px] rounded-2xl overflow-hidden shadow-card border border-gray-200/50 bg-white">
            <MapScene />
          </div>
          <div className="space-y-4">
            <MiyawakiLayer
              onSelectSpot={(spot) => {
                setSelectedMiyawaki(spot)
              }}
            />
          </div>
        </section>

        {/* 3D Mockup */}
        {selectedMiyawaki && (
          <section className="story-section">
            <h3 className="text-2xl font-display font-bold text-gray-900 mb-2">
              {selectedMiyawaki.name}
            </h3>
            <p className="text-gray-600 mb-4">{selectedMiyawaki.description}</p>
            <div className="flex items-center gap-4 mb-4">
              <BeforeAfterToggle />
              <div className="text-sm text-gray-500">
                Suitability: {(selectedMiyawaki.suitability * 100).toFixed(0)}% ·{' '}
                {selectedMiyawaki.potentialTrees} trees
              </div>
            </div>
            <div ref={mockupRef} className="h-[450px] rounded-2xl overflow-hidden">
              <Mockup3DScene isAfter={isAfterView} spot={selectedMiyawaki} />
            </div>
          </section>
        )}

        <section className="story-section">
          <h3 className="text-2xl font-display font-bold text-gray-900 mb-4">
            The vision: cooler, greener, walkable
          </h3>
          <p className="text-gray-600 max-w-2xl">
            Miyawaki forests can reduce local temperature by 2–3°C and improve air quality.
            Combined with green corridors, Delhi can become a more livable city for everyone.
          </p>
        </section>
      </div>
    </div>
  )
}
