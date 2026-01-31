import { useStore } from '../store/useStore'

export function RatingSystem({ corridorId }) {
  const corridors = useStore((s) => s.corridors)
  const voteCorridor = useStore((s) => s.voteCorridor)
  const getUserVotes = useStore((s) => s.getUserVotes)
  const setUserVote = useStore((s) => s.setUserVote)

  const corridor = corridors?.find((c) => c.id === corridorId)
  const userVotes = getUserVotes()
  const userVote = corridorId ? userVotes[corridorId] : null

  if (!corridor) return null

  const upvotes = corridor.upvotes || 0
  const downvotes = corridor.downvotes || 0
  const score = upvotes - downvotes

  const handleVote = (type) => {
    if (userVote === type) return
    const prev = userVote || null
    setUserVote(corridorId, type)
    voteCorridor(corridorId, type, prev)
  }

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => handleVote('up')}
        className={`p-2 rounded-lg transition ${
          userVote === 'up'
            ? 'bg-forest-100 text-forest-600'
            : 'bg-gray-100 text-gray-500 hover:bg-forest-50'
        }`}
        title="Support this corridor"
      >
        👍
      </button>
      <span className="text-sm font-semibold text-gray-700 min-w-[2rem] text-center">
        {score}
      </span>
      <button
        onClick={() => handleVote('down')}
        className={`p-2 rounded-lg transition ${
          userVote === 'down'
            ? 'bg-red-50 text-red-500'
            : 'bg-gray-100 text-gray-500 hover:bg-red-50'
        }`}
        title="Not ideal"
      >
        👎
      </button>
    </div>
  )
}
