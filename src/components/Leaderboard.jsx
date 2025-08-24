import { useState, useEffect } from 'react'

const Leaderboard = () => {
  const [leaderboard, setLeaderboard] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchLeaderboard()
  }, [])

  const fetchLeaderboard = async () => {
    try {
      setLoading(true)
      setError(null)
      
      const response = await fetch('https://monad-games-id-site.vercel.app/leaderboard?page=1&gameId=0')
      
      if (!response.ok) {
        throw new Error('Failed to fetch leaderboard')
      }
      
      const data = await response.json()
      setLeaderboard(data.leaderboard || [])
    } catch (err) {
      console.error('Error fetching leaderboard:', err)
      setError('Failed to load leaderboard')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="bg-black/30 rounded-xl p-6 max-w-md mx-auto">
        <h3 className="text-xl font-bold text-purple-200 mb-4 text-center">🏆 Global Leaderboard</h3>
        <div className="flex justify-center items-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-400"></div>
          <span className="ml-3 text-purple-200">Loading...</span>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="bg-black/30 rounded-xl p-6 max-w-md mx-auto">
        <h3 className="text-xl font-bold text-purple-200 mb-4 text-center">🏆 Global Leaderboard</h3>
        <div className="text-center py-4">
          <p className="text-red-400 mb-4">{error}</p>
          <button
            onClick={fetchLeaderboard}
            className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-black/30 rounded-xl p-6 max-w-md mx-auto">
      <h3 className="text-xl font-bold text-purple-200 mb-4 text-center">🏆 Global Leaderboard</h3>
      
      {leaderboard.length === 0 ? (
        <div className="text-center py-4">
          <p className="text-purple-200">No scores yet!</p>
          <p className="text-purple-300 text-sm mt-2">Be the first to set a high score!</p>
        </div>
      ) : (
        <div className="space-y-2 max-h-64 overflow-y-auto">
          {leaderboard.slice(0, 10).map((entry, index) => (
            <div
              key={index}
              className={`flex justify-between items-center p-3 rounded-lg ${
                index === 0
                  ? 'bg-gradient-to-r from-yellow-600/30 to-orange-600/30 border border-yellow-500/30'
                  : index === 1
                  ? 'bg-gradient-to-r from-gray-400/30 to-gray-600/30 border border-gray-400/30'
                  : index === 2
                  ? 'bg-gradient-to-r from-orange-600/30 to-red-600/30 border border-orange-500/30'
                  : 'bg-purple-800/20'
              }`}
            >
              <div className="flex items-center space-x-3">
                <span className="text-lg font-bold text-purple-200 w-6">
                  {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `${index + 1}.`}
                </span>
                <span className="text-purple-100 font-medium">
                  {entry.username || entry.player || 'Anonymous'}
                </span>
              </div>
              <span className="text-purple-200 font-bold">
                {entry.score || entry.points || 0}
              </span>
            </div>
          ))}
        </div>
      )}
      
      <button
        onClick={fetchLeaderboard}
        className="w-full mt-4 bg-purple-600 hover:bg-purple-700 text-white py-2 px-4 rounded-lg transition-colors text-sm"
      >
        🔄 Refresh
      </button>
    </div>
  )
}

export default Leaderboard

