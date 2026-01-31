import { useRef, useEffect } from 'react'
import { useStore } from '../store/useStore'
import { routeSelectShortest, routeSelectGreenest, panelStaggerEnter } from '../animations/timelines'

export function RouteOptions() {
  const containerRef = useRef(null)
  const shortestCardRef = useRef(null)
  const greenestCardRef = useRef(null)
  const shortestRoute = useStore((s) => s.shortestRoute)
  const greenestRoute = useStore((s) => s.greenestRoute)
  const selectedRoute = useStore((s) => s.selectedRoute)
  const setSelectedRoute = useStore((s) => s.setSelectedRoute)
  const mapRef = useStore((s) => s.mapRef)

  useEffect(() => {
    if (!containerRef.current || !shortestRoute || !greenestRoute) return
    panelStaggerEnter(containerRef, 0.1, 0).play()
  }, [shortestRoute, greenestRoute])

  const handleSelect = (route) => {
    if (selectedRoute?.type === route.type) return
    setSelectedRoute(route)
    const coords = route.coordinates
    if (!coords?.length) return
    const lngs = coords.map((c) => c[0])
    const lats = coords.map((c) => c[1])
    const bounds = [
      [Math.min(...lngs), Math.min(...lats)],
      [Math.max(...lngs), Math.max(...lats)],
    ]
    const map = mapRef
    const cardRef = route.type === 'greenest' ? greenestCardRef : shortestCardRef
    const otherCardRef = route.type === 'greenest' ? shortestCardRef : greenestCardRef
    if (route.type === 'shortest') {
      routeSelectShortest({ current: map }, bounds, null, cardRef, otherCardRef).play()
    } else {
      routeSelectGreenest({ current: map }, bounds, null, cardRef, otherCardRef).play()
    }
  }

  if (!shortestRoute || !greenestRoute) return null

  const routes = [
    { ...shortestRoute, label: 'Shortest', icon: '⚡', color: 'blue', cardRef: shortestCardRef },
    { ...greenestRoute, label: 'Greenest', icon: '🌳', color: 'green', cardRef: greenestCardRef },
  ]

  return (
    <div ref={containerRef} className="space-y-2">
      {routes.map((r) => {
        const isSelected = selectedRoute?.type === r.type
        return (
          <button
            key={r.type}
            ref={r.cardRef}
            onClick={() => handleSelect(r)}
            className={`w-full text-left p-4 rounded-xl border-2 transition-colors ${
              isSelected
                ? r.color === 'green'
                  ? 'border-forest-500 bg-forest-50 shadow-glow'
                  : 'border-blue-500 bg-blue-50'
                : 'border-gray-200 bg-white/80 hover:border-gray-300'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xl">{r.icon}</span>
              <div className="flex-1 ml-3">
                <div className="font-semibold text-gray-800">{r.label} route</div>
                <div className="text-sm text-gray-500 mt-0.5">
                  {r.distance} · {r.duration}
                </div>
              </div>
              {r.type === 'greenest' && (
                <div className="flex flex-col items-end gap-1">
                  <span className="text-xs font-medium text-forest-600">
                    Green score {(r.greenScore * 100).toFixed(0)}%
                  </span>
                  <span className="text-xs text-forest-500">
                    −{r.heatReduction}°C heat
                  </span>
                </div>
              )}
            </div>
          </button>
        )
      })}
    </div>
  )
}
