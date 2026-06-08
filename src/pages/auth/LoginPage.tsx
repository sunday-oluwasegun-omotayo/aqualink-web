import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getToken } from '../../api/auth'

export default function LoginPage() {
  const navigate = useNavigate()
  const [userId, setUserId] = useState('3fa85f64-5717-4562-b3fc-2c963f66afa6')
  const [role, setRole] = useState('Farmer')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const { token } = await getToken({ userId, role })
      localStorage.setItem('aqualink_token', token)
      navigate('/')
    } catch {
      setError('Login failed. Please check your credentials.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-emerald-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-emerald-800">AquaLink</h1>
          <p className="text-gray-500 mt-2">
            Digital infrastructure for Epe Division
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              User ID
            </label>
            <input
              type="text"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg
                focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
              placeholder="Enter your user ID"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Role
            </label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg
                focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
            >
              <option value="Farmer">Farmer</option>
              <option value="FieldAgent">Field Agent</option>
              <option value="Treasurer">Treasurer</option>
            </select>
          </div>

          {error && (
            <p className="text-red-500 text-sm">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-emerald-700 text-white font-semibold
              rounded-lg hover:bg-emerald-800 transition-colors disabled:opacity-50"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <p className="text-center text-xs text-gray-400 mt-6">
          AquaLink · Epe Division, Lagos State, Nigeria
        </p>
      </div>
    </div>
  )
}