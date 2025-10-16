import React, { useState } from 'react'
import { mockApi } from '../services/mockApi'
import Button from '../components/Button'
import { Mail, Lock, User, ArrowLeft } from 'lucide-react'

type Props = {
  onSuccess: (organizerId: string) => void
  onBack: () => void
}

export default function OrganizerAuth({ onSuccess, onBack }: Props) {
  const [mode, setMode] = useState<'login' | 'signup'>('login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleLogin() {
    setError(null)
    setLoading(true)
    try {
      const result = await mockApi.loginOrganizer(email, password)
      if (result.success && result.organizerId) {
        onSuccess(result.organizerId)
      } else {
        setError(result.message || 'Invalid credentials')
      }
    } catch (err) {
      setError('Login failed. Please try again.')
    }
    setLoading(false)
  }

  async function handleSignup() {
    setError(null)
    if (!name.trim() || !email.trim() || !password.trim()) {
      setError('All fields are required')
      return
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }
    setLoading(true)
    try {
      const result = await mockApi.signupOrganizer(name, email, password)
      if (result.success && result.organizerId) {
        onSuccess(result.organizerId)
      } else {
        setError(result.message || 'Signup failed')
      }
    } catch (err) {
      setError('Signup failed. Please try again.')
    }
    setLoading(false)
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (mode === 'login') {
      handleLogin()
    } else {
      handleSignup()
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full">
        <Button variant="ghost" onClick={onBack} className="mb-6">
          <ArrowLeft size={16} className="mr-2" /> Back
        </Button>

        <div className="glass rounded-xl p-8 shadow-glass">
          <div className="text-center mb-6">
            <h1 className="text-3xl font-extrabold mb-2">Organizer Portal</h1>
            <p className="text-slate-400">Manage your events and registrations</p>
          </div>

          {/* Toggle Login/Signup */}
          <div className="flex gap-2 bg-white/5 rounded-lg p-1 mb-6">
            <button
              onClick={() => {
                setMode('login')
                setError(null)
              }}
              className={`flex-1 py-2 rounded-md text-sm transition-all ${
                mode === 'login'
                  ? 'bg-gradient-to-br from-primaryStart to-primaryEnd text-white'
                  : 'text-slate-300 hover:bg-white/5'
              }`}
            >
              Login
            </button>
            <button
              onClick={() => {
                setMode('signup')
                setError(null)
              }}
              className={`flex-1 py-2 rounded-md text-sm transition-all ${
                mode === 'signup'
                  ? 'bg-gradient-to-br from-primaryStart to-primaryEnd text-white'
                  : 'text-slate-300 hover:bg-white/5'
              }`}
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'signup' && (
              <div>
                <label className="block text-sm font-medium mb-2 flex items-center gap-2">
                  <User size={16} className="text-cyan-400" />
                  Organization Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your organization name"
                  className="w-full p-3 rounded-md bg-white/5 border border-white/10 text-slate-100 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 outline-none"
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-medium mb-2 flex items-center gap-2">
                <Mail size={16} className="text-cyan-400" />
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="organizer@example.com"
                className="w-full p-3 rounded-md bg-white/5 border border-white/10 text-slate-100 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2 flex items-center gap-2">
                <Lock size={16} className="text-cyan-400" />
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full p-3 rounded-md bg-white/5 border border-white/10 text-slate-100 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 outline-none"
              />
              {mode === 'signup' && (
                <p className="text-xs text-slate-400 mt-1">Minimum 6 characters</p>
              )}
            </div>

            {error && (
              <div className="p-3 rounded-md bg-rose-500/20 border border-rose-500/30 text-rose-300 text-sm">
                {error}
              </div>
            )}

            <Button type="submit" disabled={loading} className="w-full">
              {loading ? 'Please wait...' : mode === 'login' ? 'Login' : 'Create Account'}
            </Button>
          </form>

          <div className="mt-6 text-center text-sm text-slate-400">
            {mode === 'login' ? (
              <p>
                Don't have an account?{' '}
                <button
                  onClick={() => {
                    setMode('signup')
                    setError(null)
                  }}
                  className="text-cyan-400 hover:text-cyan-300"
                >
                  Sign up
                </button>
              </p>
            ) : (
              <p>
                Already have an account?{' '}
                <button
                  onClick={() => {
                    setMode('login')
                    setError(null)
                  }}
                  className="text-cyan-400 hover:text-cyan-300"
                >
                  Login
                </button>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
