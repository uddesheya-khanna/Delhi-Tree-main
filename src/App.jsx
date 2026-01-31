import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { UIOverlay } from './components/UIOverlay'
import { CityDashboard } from './pages/CityDashboard'
import { PlannerDashboard } from './pages/PlannerDashboard'
import { useEffect } from 'react'
import Lenis from 'lenis'

function App() {
  useEffect(() => {
    try {
      const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      })
      function raf(time) {
        lenis.raf(time)
        requestAnimationFrame(raf)
      }
      requestAnimationFrame(raf)
      return () => lenis.destroy()
    } catch {
      return () => {}
    }
  }, [])

  return (
    <BrowserRouter>
      <UIOverlay>
        <Routes>
          <Route path="/" element={<CityDashboard />} />
          <Route path="/planner" element={<PlannerDashboard />} />
        </Routes>
      </UIOverlay>
    </BrowserRouter>
  )
}

export default App
