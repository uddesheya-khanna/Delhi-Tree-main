import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { useStore } from '../store/useStore'
import miyawakiData from '../data/miyawaki_spots.json'

export function MiyawakiLayer({ onSelectSpot }) {
  const containerRef = useRef(null)
  const setSelectedMiyawaki = useStore((s) => s.setSelectedMiyawaki)
  const selectedMiyawaki = useStore((s) => s.selectedMiyawaki)

  useEffect(() => {
    if (!containerRef.current) return
    gsap.fromTo(
      containerRef.current.querySelectorAll('.miyawaki-card'),
      { opacity: 0, y: 8 },
      { opacity: 1, y: 0, stagger: 0.08, duration: 0.4, ease: 'power2.out' }
    )
  }, [])

  const handleSelect = (spot) => {
    setSelectedMiyawaki(spot)
    onSelectSpot?.(spot)
  }

  const spots = miyawakiData.spots || []

  return (
    <div ref={containerRef} className="space-y-3">
      <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
        Miyawaki forest spots
      </h4>
      <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
        {spots.map((spot) => (
          <button
            key={spot.id}
            onClick={() => handleSelect(spot)}
            className={`miyawaki-card w-full text-left p-3 rounded-xl border-2 transition-all ${
              selectedMiyawaki?.id === spot.id
                ? 'border-forest-500 bg-forest-50'
                : 'border-gray-200 bg-white/80 hover:border-forest-200'
            }`}
          >
            <div className="flex justify-between items-start">
              <div className="min-w-0 flex-1">
                <div className="font-medium text-gray-800 text-sm truncate">{spot.name}</div>
                <div className="text-xs text-gray-500 mt-0.5">
                  Suitability {(spot.suitability * 100).toFixed(0)}% · {spot.potentialTrees} trees
                </div>
              </div>
              <span className="text-lg flex-shrink-0 ml-2">🌲</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
