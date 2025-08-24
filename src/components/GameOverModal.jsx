import { useState, useEffect } from 'react'
import { gsap } from 'gsap'

const GameOverModal = ({ score, bestScore, onRestart, onBackToMenu, user, authenticated }) => {
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState(null)

  useEffect(() => {
    // Animate modal entrance
    gsap.fromTo('.game-over-modal', 
      { scale: 0, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.7)" }
    )
  }, [])

  const submitScore = async () => {
    if (!authenticated || !user?.wallet?.address || submitting || submitted) return

    try {
      setSubmitting(true)
      setSubmitError(null)

      // Note: In a real implementation, this would be done server-side for security
      // For now, we'll just simulate the submission
      const response = await fetch('/api/submit-score', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          walletAddress: user.wallet.address,
          score: score,
          gameId: 0
        })
      })

      if (response.ok) {
        setSubmitted(true)
        gsap.to('.submit-success', {
          scale: 1.1,
          duration: 0.2,
          yoyo: true,
          repeat: 1
        })
      } else {
        throw new Error('Failed to submit score')
      }
    } catch (error) {
      console.error('Error submitting score:', error)
      setSubmitError('Failed to submit score. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
      <div className="game-over-modal bg-gradient-to-b from-purple-900 to-indigo-900 rounded-2xl p-8 max-w-md w-full text-center border-2 border-purple-500/30 shadow-2xl">
        <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-pink-400 mb-6">
          Game Over!
        </h2>

        <div className="space-y-4 mb-8">
          <div className="bg-black/30 rounded-xl p-4">
            <p className="text-purple-200 text-lg">Your Score</p>
            <p className="text-4xl font-bold text-white">{score}</p>
          </div>

          <div className="bg-black/30 rounded-xl p-4">
            <p className="text-purple-200 text-lg">Best Score</p>
            <p className="text-3xl font-bold text-yellow-400">{bestScore}</p>
            {score === bestScore && score > 0 && (
              <p className="text-green-400 text-sm mt-2 animate-pulse">🎉 New Record!</p>
            )}
          </div>
        </div>

        {/* Score Submission */}
        {authenticated && user?.wallet?.address && (
          <div className="mb-6 p-4 bg-black/20 rounded-xl">
            {!submitted ? (
              <div className="space-y-3">
                <p className="text-purple-200 text-sm">Submit your score to the global leaderboard?</p>
                <button
                  onClick={submitScore}
                  disabled={submitting}
                  className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 disabled:from-gray-600 disabled:to-gray-700 text-white font-bold py-2 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 disabled:hover:scale-100"
                >
                  {submitting ? '⏳ Submitting...' : '🚀 Submit Score'}
                </button>
                {submitError && (
                  <p className="text-red-400 text-sm">{submitError}</p>
                )}
              </div>
            ) : (
              <div className="submit-success space-y-2">
                <p className="text-green-400 font-bold">✅ Score Submitted!</p>
                <p className="text-purple-200 text-sm">Check the leaderboard to see your ranking!</p>
              </div>
            )}
          </div>
        )}

        {!authenticated && (
          <div className="mb-6 p-4 bg-black/20 rounded-xl">
            <p className="text-purple-200 text-sm mb-2">Sign in to submit your score to the global leaderboard!</p>
          </div>
        )}

        <div className="space-y-3">
          <button
            onClick={onRestart}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            🔄 Play Again
          </button>

          <button
            onClick={onBackToMenu}
            className="w-full bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 text-white font-bold py-2 px-4 rounded-xl transition-all duration-300 transform hover:scale-105"
          >
            🏠 Back to Menu
          </button>
        </div>
      </div>
    </div>
  )
}

export default GameOverModal

