import { useRef, useEffect } from 'react'
import { useStore } from '../store/useStore'
import { beforeAfterMaster } from '../animations/timelines'

export function BeforeAfterToggle() {
  const trackRef = useRef(null)
  const thumbRef = useRef(null)
  const isAfterView = useStore((s) => s.isAfterView)
  const setIsAfterView = useStore((s) => s.setIsAfterView)
  const mapContainerRef = useStore((s) => s.mapContainerRef)
  const heatHazeRef = useStore((s) => s.heatHazeRef)

  const handleToggle = () => {
    const next = !isAfterView
    setIsAfterView(next)
    const refs = {
      mapContainerRef,
      heatHazeRef,
      toggleThumbRef: thumbRef,
      toggleTrackRef: trackRef,
    }
    beforeAfterMaster(next, refs).play()
  }

  return (
    <div className="bg-white/95 backdrop-blur-xl rounded-2xl shadow-card p-4 border border-white/80">
      <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
        City vision
      </h4>
      <div className="flex items-center gap-3">
        <span className={`text-sm font-medium ${!isAfterView ? 'text-gray-800' : 'text-gray-400'}`}>
          Before
        </span>
        <button
          ref={trackRef}
          onClick={handleToggle}
          className="relative w-16 h-8 rounded-full bg-gray-200 transition-colors"
          style={{ background: isAfterView ? '#86efac' : '#e5e7eb' }}
        >
          <span
            ref={thumbRef}
            className="absolute top-1 left-1 w-6 h-6 rounded-full bg-white shadow-md"
            style={{ transform: `translateX(${isAfterView ? 32 : 4}px)` }}
          />
        </button>
        <span className={`text-sm font-medium ${isAfterView ? 'text-forest-600' : 'text-gray-400'}`}>
          After
        </span>
      </div>
      <p className="text-xs text-gray-500 mt-2">
        {isAfterView
          ? 'Greener corridors, shade & cooling'
          : 'Current state: heat, limited shade'}
      </p>
    </div>
  )
}
