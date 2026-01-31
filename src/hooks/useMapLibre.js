import { useEffect, useRef, useState } from 'react'
import maplibregl from 'maplibre-gl'
import { useStore } from '../store/useStore'

// Inline OSM style - no external fetch, always works
const OSM_STYLE = {
  version: 8,
  sources: {
    osm: {
      type: 'raster',
      tiles: [
        'https://a.tile.openstreetmap.org/{z}/{x}/{y}.png',
        'https://b.tile.openstreetmap.org/{z}/{x}/{y}.png',
        'https://c.tile.openstreetmap.org/{z}/{x}/{y}.png',
      ],
      tileSize: 256,
      attribution: '© OpenStreetMap',
    },
  },
  layers: [{ id: 'osm', type: 'raster', source: 'osm', minzoom: 0, maxzoom: 19 }],
}

export function useMapLibre(containerRef, options = {}) {
  const [map, setMap] = useState(null)
  const initRef = useRef(false)
  const setMapRef = useStore((s) => s.setMapRef)

  useEffect(() => {
    if (!containerRef?.current || initRef.current) return

    const mapInstance = new maplibregl.Map({
      container: containerRef.current,
      style: OSM_STYLE,
      center: [77.2090, 28.6139],
      zoom: 13,
      pitch: 45,
      bearing: -17,
      ...options,
    })

    mapInstance.addControl(new maplibregl.NavigationControl({ visualizePitch: true }), 'top-right')

    mapInstance.on('load', () => {
      initRef.current = true
      setMap(mapInstance)
      setMapRef(mapInstance)
    })

    return () => {
      mapInstance.remove()
      setMapRef(null)
    }
  }, [containerRef])

  return map
}

export function flyTo(map, center, zoom = 15, pitch = 50, bearing = 0) {
  if (!map) return
  map.flyTo({
    center,
    zoom,
    pitch,
    bearing,
    duration: 2000,
    essential: true,
  })
}
