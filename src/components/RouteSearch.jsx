import { useRef, useState } from 'react'
import { gsap } from 'gsap'
import { useStore } from '../store/useStore'
import { useRouting } from '../hooks/useRouting'

const DEMO_PLACES = [
  { name: 'India Gate', coords: [77.2295, 28.6129] },
  { name: 'Connaught Place', coords: [77.2165, 28.6315] },
  { name: 'Lodhi Gardens', coords: [77.2200, 28.5840] },
  { name: 'Khan Market', coords: [77.2240, 28.6000] },
  { name: 'Nehru Place', coords: [77.2500, 28.5480] },
]

export function RouteSearch({ onSearch }) {
  const cardRef = useRef(null)
  const [start, setStart] = useState(null)
  const [end, setEnd] = useState(null)
  const [loading, setLoading] = useState(false)
  const { fetchShortestRoute, fetchGreenestRoute } = useRouting()
  const setShortestRoute = useStore((s) => s.setShortestRoute)
  const setGreenestRoute = useStore((s) => s.setGreenestRoute)
  const setSelectedRoute = useStore((s) => s.setSelectedRoute)
  const setRouteStart = useStore((s) => s.setRouteStart)
  const setRouteEnd = useStore((s) => s.setRouteEnd)

  const handleSearch = async () => {
    if (!start || !end) return
    setLoading(true)
    if (cardRef.current) {
      gsap.to(cardRef.current, { scale: 0.98, duration: 0.15 })
    }
    try {
      const [shortest, greenest] = await Promise.all([
        fetchShortestRoute(start.coords, end.coords),
        fetchGreenestRoute(start.coords, end.coords),
      ])
      setShortestRoute(shortest)
      setGreenestRoute(greenest)
      setSelectedRoute(greenest)
      setRouteStart(start.coords)
      setRouteEnd(end.coords)
      onSearch?.()
    } finally {
      setLoading(false)
      if (cardRef.current) {
        gsap.to(cardRef.current, { scale: 1, duration: 0.3, ease: 'back.out(1.2)' })
      }
    }
  }

  return (
    <div
      ref={cardRef}
      className="bg-white/95 backdrop-blur-xl rounded-2xl shadow-card p-5 border border-white/80"
    >
      <h3 className="font-display font-semibold text-lg text-gray-800 mb-4">Plan your route</h3>
      <div className="space-y-3">
        <div>
          <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">From</label>
          <select
            className="mt-1 w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm focus:ring-2 focus:ring-forest-500/30 focus:border-forest-500 outline-none transition"
            value={start?.name || ''}
            onChange={(e) => {
              const opt = DEMO_PLACES.find((p) => p.name === e.target.value)
              setStart(opt || null)
            }}
          >
            <option value="">Select start</option>
            {DEMO_PLACES.map((p) => (
              <option key={p.name} value={p.name}>{p.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">To</label>
          <select
            className="mt-1 w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm focus:ring-2 focus:ring-forest-500/30 focus:border-forest-500 outline-none transition"
            value={end?.name || ''}
            onChange={(e) => {
              const opt = DEMO_PLACES.find((p) => p.name === e.target.value)
              setEnd(opt || null)
            }}
          >
            <option value="">Select destination</option>
            {DEMO_PLACES.map((p) => (
              <option key={p.name} value={p.name}>{p.name}</option>
            ))}
          </select>
        </div>
        <button
          onClick={handleSearch}
          disabled={!start || !end || loading}
          className="w-full mt-2 py-3 rounded-xl bg-forest-600 text-white font-semibold text-sm hover:bg-forest-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-forest-500/25"
        >
          {loading ? 'Finding routes…' : 'Find routes'}
        </button>
      </div>
    </div>
  )
}
