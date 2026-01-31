import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { useMapLibre, flyTo } from '../hooks/useMapLibre'
import { useStore } from '../store/useStore'
import { animatePaintProperty, EASE } from '../animations/timelines'
import roadsData from '../data/roads.json'
import greeneryData from '../data/greenery.json'
import heatData from '../data/heat.json'

const LAYER_IDS = {
  corridors: 'corridors-layer',
  corridorsLine: 'corridors-line',
  heatOverlay: 'heat-overlay',
  routeShortest: 'route-shortest',
  routeGreenest: 'route-greenest',
}

export function MapScene({ showMiyawaki = false }) {
  const containerRef = useRef(null)
  const map = useMapLibre(containerRef)
  const isAfterView = useStore((s) => s.isAfterView)
  const selectedRoute = useStore((s) => s.selectedRoute)
  const corridors = useStore((s) => s.corridors)

  useEffect(() => {
    if (!map || !map.getSource('corridors-source')) return
    map.getSource('corridors-source').setData({
      type: 'FeatureCollection',
      features: corridors.map((c) => ({
        type: 'Feature',
        properties: {
          score: (c.upvotes || 0) - (c.downvotes || 0),
          name: c.name,
        },
        geometry: { type: 'LineString', coordinates: c.path },
      })),
    })
  }, [map, corridors])

  useEffect(() => {
    if (!map) return

    const addSourcesAndLayers = () => {
      if (map.getSource('corridors-source')) {
        map.getSource('corridors-source').setData({
          type: 'FeatureCollection',
          features: corridors.map((c) => ({
            type: 'Feature',
            properties: {
              score: (c.upvotes || 0) - (c.downvotes || 0),
              name: c.name,
            },
            geometry: { type: 'LineString', coordinates: c.path },
          })),
        })
      } else {
        map.addSource('corridors-source', {
          type: 'geojson',
          data: {
            type: 'FeatureCollection',
            features: corridors.map((c) => ({
              type: 'Feature',
              properties: {
                score: (c.upvotes || 0) - (c.downvotes || 0),
                name: c.name,
              },
              geometry: { type: 'LineString', coordinates: c.path },
            })),
          },
        })
        map.addLayer({
          id: LAYER_IDS.corridors,
          type: 'line',
          source: 'corridors-source',
          layout: { 'line-join': 'round', 'line-cap': 'round' },
          paint: {
            'line-color': isAfterView ? '#22c55e' : '#6b7280',
            'line-width': ['interpolate', ['linear'], ['get', 'score'], 0, 4, 50, 8, 150, 14, 300, 20],
            'line-opacity': isAfterView ? 0.9 : 0.4,
            'line-blur': isAfterView ? 0.5 : 0,
          },
        })
      }

      if (!map.getSource('roads-source')) {
        map.addSource('roads-source', { type: 'geojson', data: roadsData })
      }

      if (!map.getSource('greenery-source')) {
        map.addSource('greenery-source', { type: 'geojson', data: greeneryData })
      }

      if (!map.getLayer('greenery-fill')) {
        map.addLayer({
          id: 'greenery-fill',
          type: 'fill',
          source: 'greenery-source',
          filter: ['==', ['get', 'type'], 'park'],
          paint: {
            'fill-color': isAfterView ? '#86efac' : '#9ca3af',
            'fill-opacity': isAfterView ? 0.5 : 0.2,
          },
        })
      }

      if (!map.getSource('heat-source')) {
        map.addSource('heat-source', { type: 'geojson', data: heatData })
      }
      if (!map.getLayer('heat-layer')) {
        map.addLayer({
          id: 'heat-layer',
          type: 'heatmap',
          source: 'heat-source',
          maxzoom: 14,
          paint: {
            'heatmap-weight': ['get', 'intensity'],
            'heatmap-intensity': isAfterView ? 0 : 0.8,
            'heatmap-color': [
              'interpolate', ['linear'], ['heatmap-density'],
              0, 'rgba(239, 68, 68, 0)',
              0.5, 'rgba(239, 68, 68, 0.4)',
              1, 'rgba(239, 68, 68, 0.7)',
            ],
            'heatmap-radius': 30,
          },
        })
      }
    }

    map.on('load', addSourcesAndLayers)
    if (map.isStyleLoaded()) addSourcesAndLayers()
  }, [map, corridors, isAfterView])

  const prevAfterRef = useRef(isAfterView)
  useEffect(() => {
    if (!map || !map.getLayer(LAYER_IDS.corridors)) return
    map.setPaintProperty(LAYER_IDS.corridors, 'line-color', isAfterView ? '#22c55e' : '#6b7280')
    map.setPaintProperty(LAYER_IDS.corridors, 'line-blur', isAfterView ? 0.5 : 0)
    const greeneryLayer = map.getLayer('greenery-fill')
    if (greeneryLayer) {
      map.setPaintProperty('greenery-fill', 'fill-color', isAfterView ? '#86efac' : '#9ca3af')
      map.setPaintProperty('greenery-fill', 'fill-opacity', isAfterView ? 0.5 : 0.2)
    }
    const heatLayer = map.getLayer('heat-layer')
    if (heatLayer) {
      map.setPaintProperty('heat-layer', 'heatmap-intensity', isAfterView ? 0 : 0.8)
    }
    const justSwitchedToAfter = isAfterView && !prevAfterRef.current
    prevAfterRef.current = isAfterView
    if (justSwitchedToAfter) {
      map.setPaintProperty(LAYER_IDS.corridors, 'line-opacity', 0)
      animatePaintProperty(map, LAYER_IDS.corridors, 'line-opacity', 0, 0.9, 1, EASE.backOut13)
    } else {
      map.setPaintProperty(LAYER_IDS.corridors, 'line-opacity', isAfterView ? 0.9 : 0.4)
    }
  }, [map, isAfterView])

  useEffect(() => {
    if (!map) return
    if (!selectedRoute?.coordinates?.length) {
      if (map.getLayer(LAYER_IDS.routeShortest)) map.removeLayer(LAYER_IDS.routeShortest)
      if (map.getLayer(LAYER_IDS.routeGreenest)) map.removeLayer(LAYER_IDS.routeGreenest)
      if (map.getSource('route-shortest-src')) map.removeSource('route-shortest-src')
      if (map.getSource('route-greenest-src')) map.removeSource('route-greenest-src')
      return
    }

    const sourceId = selectedRoute.type === 'shortest' ? 'route-shortest-src' : 'route-greenest-src'
    const layerId = selectedRoute.type === 'shortest' ? LAYER_IDS.routeShortest : LAYER_IDS.routeGreenest

    if (map.getSource(sourceId)) {
      map.getSource(sourceId).setData({
        type: 'Feature',
        properties: {},
        geometry: {
          type: 'LineString',
          coordinates: selectedRoute.coordinates,
        },
      })
    } else {
      map.addSource(sourceId, {
        type: 'geojson',
        data: {
          type: 'Feature',
          properties: {},
          geometry: {
            type: 'LineString',
            coordinates: selectedRoute.coordinates,
          },
        },
      })
      map.addLayer({
        id: layerId,
        type: 'line',
        source: sourceId,
        layout: { 'line-join': 'round', 'line-cap': 'round' },
        paint: {
          'line-color': selectedRoute.type === 'greenest' ? '#22c55e' : '#3b82f6',
          'line-width': 6,
          'line-opacity': 0.95,
        },
      })
    }

    const coords = selectedRoute.coordinates
    const lngs = coords.map((c) => c[0])
    const lats = coords.map((c) => c[1])
    const sw = [Math.min(...lngs), Math.min(...lats)]
    const ne = [Math.max(...lngs), Math.max(...lats)]
    map.fitBounds([sw, ne], { padding: 60, duration: 1500 })

    return () => {
      if (map.getLayer(layerId)) map.removeLayer(layerId)
      if (map.getSource(sourceId)) map.removeSource(sourceId)
    }
  }, [map, selectedRoute])

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full rounded-2xl overflow-hidden"
      style={{ minHeight: '400px' }}
    />
  )
}
