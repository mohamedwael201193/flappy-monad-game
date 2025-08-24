import { usePrivy } from '@privy-io/react-auth'
import { useState, useEffect } from 'react'

const AuthButton = () => {
  const { login, logout, authenticated, user } = usePrivy()
  const [username, setUsername] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (authenticated && user?.wallet?.address) {
      fetchUsername(user.wallet.address)
    }
  }, [authenticated, user])

  const fetchUsername = async (walletAddress) => {
    try {
      setLoading(true)
      const response = await fetch(`https://monad-games-id-site.vercel.app/api/check-wallet?wallet=${walletAddress}`)
      const data = await response.json()
      
      if (data.username) {
        setUsername(data.username)
      } else {
        setUsername(null)
      }
    } catch (error) {
      console.error('Error fetching username:', error)
      setUsername(null)
    } finally {
      setLoading(false)
    }
  }

  const handleLogin = async () => {
    try {
      await login()
    } catch (error) {
      console.error('Login error:', error)
    }
  }

  const handleLogout = async () => {
    try {
      await logout()
      setUsername(null)
    } catch (error) {
      console.error('Logout error:', error)
    }
  }

  if (!authenticated) {
    return (
      <button
        onClick={handleLogin}
        className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
      >
        🔗 Sign in with Monad Games ID
      </button>
    )
  }

  return (
    <div className="space-y-3">
      <div className="bg-black/30 rounded-xl p-4 text-center">
        {loading ? (
          <p className="text-purple-200">Loading profile...</p>
        ) : username ? (
          <div className="space-y-2">
            <p className="text-green-400 font-bold">✅ Connected</p>
            <p className="text-purple-200">Welcome, {username}!</p>
            <p className="text-xs text-purple-300 break-all">{user?.wallet?.address}</p>
          </div>
        ) : (
          <div className="space-y-2">
            <p className="text-yellow-400 font-bold">⚠️ No Username Found</p>
            <p className="text-purple-200 text-sm">
              You need to register at{' '}
              <a 
                href="https://monad-games-id-site.vercel.app/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-blue-400 underline hover:text-blue-300"
              >
                Monad Games ID
              </a>
            </p>
            <p className="text-xs text-purple-300 break-all">{user?.wallet?.address}</p>
          </div>
        )}
      </div>
      
      <button
        onClick={handleLogout}
        className="w-full bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white font-bold py-2 px-4 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
      >
        🚪 Disconnect
      </button>
    </div>
  )
}

export default AuthButton

