import { useRef, useState } from 'react'
import { gsap } from 'gsap'
import { useStore } from '../store/useStore'

const SAMPLE_PATH = [
  [77.2180, 28.5900],
  [77.2200, 28.5920],
  [77.2220, 28.5940],
]

export function SuggestionPanel() {
  const panelRef = useRef(null)
  const [name, setName] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const addCorridor = useStore((s) => s.addCorridor)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name.trim()) return
    addCorridor({
      name: name.trim(),
      path: SAMPLE_PATH,
      heatReduction: 1.5 + Math.random() * 1.5,
      greenScore: 0.6 + Math.random() * 0.3,
    })
    setSubmitted(true)
    setName('')
    if (panelRef.current) {
      gsap.fromTo(
        panelRef.current,
        { scale: 1.02 },
        { scale: 1, duration: 0.4, ease: 'back.out(1.2)' }
      )
    }
  }

  return (
    <div
      ref={panelRef}
      className="bg-white/95 backdrop-blur-xl rounded-2xl shadow-card p-5 border border-white/80"
    >
      <h4 className="text-sm font-semibold text-gray-800 mb-2">Suggest a green corridor</h4>
      <p className="text-xs text-gray-500 mb-4">
        Propose a walking path that could become a green corridor.
      </p>
      {submitted ? (
        <div className="py-4 text-center">
          <span className="text-4xl">🌱</span>
          <p className="text-sm font-medium text-forest-600 mt-2">Thanks! Your suggestion was added.</p>
          <button
            onClick={() => setSubmitted(false)}
            className="mt-2 text-xs text-forest-600 underline"
          >
            Suggest another
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Lodhi Road to Khan Market"
            className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm placeholder-gray-400 focus:ring-2 focus:ring-forest-500/30 focus:border-forest-500 outline-none transition mb-3"
          />
          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-forest-600 text-white text-sm font-semibold hover:bg-forest-700 transition"
          >
            Submit suggestion
          </button>
        </form>
      )}
    </div>
  )
}
