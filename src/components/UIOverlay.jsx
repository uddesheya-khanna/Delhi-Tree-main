import { useRef, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { panelEnter } from '../animations/timelines'

export function UIOverlay({ children }) {
  const headerRef = useRef(null)
  const location = useLocation()

  useEffect(() => {
    if (headerRef.current) {
      panelEnter(headerRef, 0).play()
    }
  }, [])

  return (
    <div className="relative z-10 min-h-screen flex flex-col">
      <header
        ref={headerRef}
        className="flex items-center justify-between px-6 py-4 bg-white/80 backdrop-blur-xl border-b border-gray-200/50"
      >
        <Link to="/" className="flex items-center gap-2">
          <span className="text-2xl">🌿</span>
          <span className="font-display font-bold text-xl text-gray-800">
            Urban Green Corridor
          </span>
        </Link>
        <nav className="flex gap-1">
          <Link
            to="/"
            className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
              location.pathname === '/'
                ? 'bg-forest-100 text-forest-700'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            City Explorer
          </Link>
          <Link
            to="/planner"
            className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
              location.pathname === '/planner'
                ? 'bg-forest-100 text-forest-700'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            Future Planner
          </Link>
        </nav>
      </header>
      <main className="flex-1 relative">{children}</main>
    </div>
  )
}
