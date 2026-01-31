import { useStore } from '../store/useStore'

export function CorridorLayer() {
  const corridors = useStore((s) => s.corridors)

  if (!corridors?.length) return null

  return (
    <div className="space-y-2">
      <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
        Green corridors
      </h4>
      <div className="max-h-48 overflow-y-auto space-y-1.5 pr-1">
        {corridors.slice(0, 6).map((c) => {
          const score = (c.upvotes || 0) - (c.downvotes || 0)
          const thickness = Math.min(20, 6 + score / 20)
          return (
            <div
              key={c.id}
              className="p-2 rounded-lg bg-white/80 border border-gray-100 hover:border-forest-200 transition cursor-pointer"
              title={c.name}
            >
              <div className="flex items-center gap-2">
                <div
                  className="rounded-full bg-forest-500 flex-shrink-0"
                  style={{
                    width: Math.max(8, thickness),
                    height: Math.max(8, thickness),
                    opacity: 0.6 + score / 400,
                  }}
                />
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-medium text-gray-800 truncate">{c.name}</div>
                  <div className="text-xs text-gray-500">
                    👍 {c.upvotes || 0} · 👎 {c.downvotes || 0} · −{c.heatReduction || 0}°C
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
