import { useState, useEffect } from 'react'
import { PrivyProvider } from '@privy-io/react-auth'
import GameContainer from './components/GameContainer'
import AuthButton from './components/AuthButton'
import Leaderboard from './components/Leaderboard'
import './App.css'

function App() {
  const [gameStarted, setGameStarted] = useState(false)
  const [showLeaderboard, setShowLeaderboard] = useState(false)

  return (
    <PrivyProvider
      appId="cmem3tg5c00qyl40cyibkjncp"
      config={{
        loginMethods: ['wallet'],
        appearance: {
          theme: 'dark',
          accentColor: '#8B5CF6',
          logo: undefined
        },
        embeddedWallets: {
          createOnLogin: 'users-without-wallets'
        }
      }}
    >
      <div className="min-h-screen bg-gradient-to-b from-purple-900 via-blue-900 to-indigo-900 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-repeat" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}></div>
        </div>

        {!gameStarted ? (
          <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-4">
            {/* Main Menu */}
            <div className="text-center space-y-8 max-w-md mx-auto">
              <div className="space-y-4">
                <h1 className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 animate-pulse">
                  Flappy Monad
                </h1>
                <p className="text-xl text-purple-200 font-medium">
                  The Ultimate Monad-Themed Adventure
                </p>
              </div>

              <div className="space-y-4">
                <button
                  onClick={() => setGameStarted(true)}
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold py-4 px-8 rounded-xl text-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                >
                  🎮 Start Game
                </button>

                <button
                  onClick={() => setShowLeaderboard(!showLeaderboard)}
                  className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                >
                  🏆 Leaderboard
                </button>

                <AuthButton />
              </div>

              {showLeaderboard && (
                <div className="mt-8">
                  <Leaderboard />
                </div>
              )}
            </div>
          </div>
        ) : (
          <GameContainer onBackToMenu={() => setGameStarted(false)} />
        )}
      </div>
    </PrivyProvider>
  )
}

export default App
