import { create } from 'zustand'
import corridorsData from '../data/corridors.json'

const CORRIDORS_KEY = 'ugc-corridors'
const loadCorridors = () => {
  try {
    const stored = localStorage.getItem(CORRIDORS_KEY)
    if (stored) {
      const parsed = JSON.parse(stored)
      return { ...corridorsData, corridors: parsed }
    }
  } catch (_) {}
  return corridorsData
}

const saveCorridors = (corridors) => {
  localStorage.setItem(CORRIDORS_KEY, JSON.stringify(corridors))
}

export const useStore = create((set, get) => ({
  // Map
  mapRef: null,
  setMapRef: (ref) => set({ mapRef: ref }),
  mapContainerRef: null,
  heatHazeRef: null,
  setMapContainerRef: (ref) => set({ mapContainerRef: ref }),
  setHeatHazeRef: (ref) => set({ heatHazeRef: ref }),

  // Route
  routeStart: null,
  routeEnd: null,
  shortestRoute: null,
  greenestRoute: null,
  selectedRoute: null,
  setRouteStart: (coord) => set({ routeStart: coord }),
  setRouteEnd: (coord) => set({ routeEnd: coord }),
  setShortestRoute: (route) => set({ shortestRoute: route }),
  setGreenestRoute: (route) => set({ greenestRoute: route }),
  setSelectedRoute: (route) => set({ selectedRoute: route }),

  // Before/After
  isAfterView: true,
  setIsAfterView: (v) => set({ isAfterView: v }),

  // Corridors (merged with user suggestions)
  corridors: loadCorridors().corridors,
  addCorridor: (corridor) => {
    const newCorridor = {
      ...corridor,
      id: `cor-${Date.now()}`,
      upvotes: 0,
      downvotes: 0,
      status: 'suggested',
    }
    const corridors = [...get().corridors, newCorridor]
    set({ corridors })
    saveCorridors(corridors)
    return newCorridor
  },
  voteCorridor: (id, newVote, previousVote) => {
    const corridors = get().corridors.map((c) => {
      if (c.id !== id) return c
      let up = c.upvotes || 0
      let down = c.downvotes || 0
      if (previousVote === 'up') up = Math.max(0, up - 1)
      if (previousVote === 'down') down = Math.max(0, down - 1)
      if (newVote === 'up') up += 1
      if (newVote === 'down') down += 1
      return { ...c, upvotes: up, downvotes: down }
    })
    set({ corridors })
    saveCorridors(corridors)
  },
  getUserVotes: () => {
    try {
      return JSON.parse(localStorage.getItem('ugc-user-votes') || '{}')
    } catch {
      return {}
    }
  },
  setUserVote: (corridorId, vote) => {
    const votes = get().getUserVotes()
    votes[corridorId] = vote
    localStorage.setItem('ugc-user-votes', JSON.stringify(votes))
  },

  // Miyawaki
  selectedMiyawaki: null,
  setSelectedMiyawaki: (spot) => set({ selectedMiyawaki: spot }),
}))
