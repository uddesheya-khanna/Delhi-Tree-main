import { useCallback } from 'react'
import roadsData from '../data/roads.json'
import corridorsData from '../data/corridors.json'

const OSRM_BASE = 'https://router.project-osrm.org/route/v1/driving'

function computeGreenScore(segment) {
  const props = segment?.properties || {}
  return (
    (props.treeDensity || 0.5) * 0.4 +
    (props.parkProximity || 0.5) * 0.3 +
    (props.medianWidth || 0.5) * 0.2 +
    (props.lowTraffic || 0.5) * 0.1
  )
}

export function useRouting() {
  const fetchShortestRoute = useCallback(async (start, end) => {
    try {
      const url = `${OSRM_BASE}/${start[0]},${start[1]};${end[0]},${end[1]}?overview=full&geometries=geojson`
      const res = await fetch(url)
      const data = await res.json()
      if (data.code !== 'Ok' || !data.routes?.[0]) return null
      const route = data.routes[0]
      const coords = route.geometry.coordinates
      const distance = (route.distance / 1000).toFixed(1)
      const duration = Math.round(route.duration / 60)
      return {
        type: 'shortest',
        coordinates: coords,
        distance: `${distance} km`,
        duration: `${duration} min`,
        greenScore: 0.35,
        heatReduction: 0.5,
      }
    } catch (e) {
      console.warn('OSRM failed, using fallback', e)
      return getFallbackRoute(start, end, 'shortest')
    }
  }, [])

  const fetchGreenestRoute = useCallback(async (start, end) => {
    try {
      const url = `${OSRM_BASE}/${start[0]},${start[1]};${end[0]},${end[1]}?overview=full&geometries=geojson&alternatives=3`
      const res = await fetch(url)
      const data = await res.json()
      if (data.code !== 'Ok' || !data.routes?.length) return getFallbackRoute(start, end, 'greenest')

      const routes = data.routes.map((r) => ({
        coords: r.geometry.coordinates,
        distance: r.distance,
        duration: r.duration,
      }))

      const scored = routes.map((r) => {
        let greenScore = 0
        const corridorPaths = corridorsData.corridors.flatMap((c) => c.path)
        const roadFeatures = roadsData.features || []

        for (let i = 0; i < r.coords.length - 1; i++) {
          const seg = r.coords.slice(i, i + 2)
          const nearestRoad = roadFeatures.find((f) => {
            const geom = f.geometry
            if (geom.type === 'LineString') {
              return geom.coordinates.some(
                (c) => Math.abs(c[0] - seg[0][0]) < 0.01 && Math.abs(c[1] - seg[0][1]) < 0.01
              )
            }
            return false
          })
          greenScore += nearestRoad ? computeGreenScore(nearestRoad) : 0.5
        }
        const avgGreen = r.coords.length > 1 ? greenScore / (r.coords.length - 1) : 0.5
        const corridorBonus = corridorPaths.some((p) =>
          r.coords.some((c) =>
            p.some((pc) => Math.abs(pc[0] - c[0]) < 0.002 && Math.abs(pc[1] - c[1]) < 0.002)
          )
        )
          ? 0.2
          : 0
        return {
          ...r,
          greenScore: Math.min(1, avgGreen + corridorBonus),
          heatReduction: (avgGreen + corridorBonus) * 2.5,
        }
      })

      const best = scored.sort((a, b) => b.greenScore - a.greenScore)[0]
      return {
        type: 'greenest',
        coordinates: best.coords,
        distance: `${(best.distance / 1000).toFixed(1)} km`,
        duration: `${Math.round(best.duration / 60)} min`,
        greenScore: Number(best.greenScore.toFixed(2)),
        heatReduction: Number(best.heatReduction.toFixed(1)),
      }
    } catch (e) {
      console.warn('OSRM alternatives failed', e)
      return getFallbackRoute(start, end, 'greenest')
    }
  }, [])

  return { fetchShortestRoute, fetchGreenestRoute }
}

function getFallbackRoute(start, end, type) {
  const coords = [start, end]
  const greenScore = type === 'greenest' ? 0.78 : 0.35
  const heatReduction = type === 'greenest' ? 2.1 : 0.5
  return {
    type,
    coordinates: coords,
    distance: '~2.5 km',
    duration: '~8 min',
    greenScore,
    heatReduction,
  }
}
