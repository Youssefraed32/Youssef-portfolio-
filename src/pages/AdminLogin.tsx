'use client'
import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { signIn } from '@/lib/auth'

export default function AdminLogin() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    setSubmitting(true)

    const { error: authError } = await signIn(email, password)

    if (authError) {
      setError(authError.message)
      setSubmitting(false)
      return
    }

    navigate('/admin/dashboard')
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <p className="text-[13px] tracking-[0.18em] uppercase text-white/30 mb-10 font-light">
          YR / Admin
        </p>

        <h1 className="text-[clamp(28px,4vw,40px)] font-light text-white tracking-tight leading-none mb-10">
          Sign in
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <label className="text-[13px] tracking-[0.15em] uppercase text-white/40 font-light">
              Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="bg-transparent border border-white/10 text-white text-[15px] font-light
                         px-4 py-3 outline-none focus:border-white/40 transition-colors duration-200
                         placeholder:text-white/20"
              placeholder="you@example.com"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-[13px] tracking-[0.15em] uppercase text-white/40 font-light">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="bg-transparent border border-white/10 text-white text-[15px] font-light
                         px-4 py-3 outline-none focus:border-white/40 transition-colors duration-200
                         placeholder:text-white/20"
              placeholder="••••••••"
            />
          </div>

          {error && (
            <p className="text-[13px] text-red-400 font-light">{error}</p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="mt-2 px-6 py-3 border border-white/30 text-[13px] tracking-[0.18em]
                       uppercase text-white font-light hover:bg-white hover:text-black
                       transition-colors duration-300 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {submitting ? 'Signing in…' : 'Sign in →'}
          </button>
        </form>
      </div>
    </div>
  )
}
