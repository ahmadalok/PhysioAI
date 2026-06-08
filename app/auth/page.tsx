'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

export default function AuthPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [mode, setMode] = useState<'signin' | 'signup'>('signin')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const claimGuestPrograms = async (userId: string) => {
    const guestToken = localStorage.getItem('physioai-guest-token')
    if (!guestToken) return
    const supabase = createClient()
    await supabase.from('programs').update({ user_id: userId, guest_token: null }).eq('guest_token', guestToken)
    localStorage.removeItem('physioai-guest-token')
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    const supabase = createClient()
    const { data, error: authError } = mode === 'signin'
      ? await supabase.auth.signInWithPassword({ email, password })
      : await supabase.auth.signUp({ email, password })
    if (authError) { setError(authError.message); setLoading(false); return }
    if (data.user) await claimGuestPrograms(data.user.id)
    router.push('/dashboard')
    router.refresh()
  }

  const handleGoogle = async () => {
    const supabase = createClient()
    await supabase.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: `${window.location.origin}/api/auth/callback` } })
  }

  const inputClass = "px-3 py-2.5 rounded-xl text-sm border outline-none transition-colors dark:bg-emd-surface dark:border-emd-accent/20 dark:text-white dark:placeholder-emd-muted/40 dark:focus:border-emd-accent bg-clinical-surface border-clinical-border text-clinical-muted placeholder-clinical-muted/40 focus:border-clinical-accent"

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <h1 className="text-lg font-semibold mb-1 dark:text-white text-clinical-muted">{mode === 'signin' ? 'Sign in' : 'Create account'}</h1>
        <p className="text-xs dark:text-emd-muted text-clinical-muted mb-6">{mode === 'signin' ? 'Sign in to save your programs and track progress.' : 'Create a free account to save your programs.'}</p>
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required className={inputClass} />
          <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required className={inputClass} />
          {error && <p className="text-xs text-red-400">{error}</p>}
          <button type="submit" disabled={loading} className="py-2.5 rounded-xl text-sm font-semibold transition-all bg-gradient-to-r from-[#16a34a] to-[#15803d] text-white shadow-[0_3px_14px_rgba(22,163,74,0.3)] disabled:opacity-50">
            {loading ? '…' : mode === 'signin' ? 'Sign in' : 'Create account'}
          </button>
        </form>
        <button onClick={handleGoogle} className="mt-3 w-full py-2.5 rounded-xl text-sm border transition-colors dark:bg-emd-surface dark:border-emd-accent/20 dark:text-emd-muted dark:hover:border-emd-accent bg-clinical-surface border-clinical-border text-clinical-muted hover:border-clinical-accent">
          Continue with Google
        </button>
        <p className="text-xs text-center mt-4 dark:text-emd-muted text-clinical-muted">
          {mode === 'signin' ? "Don't have an account? " : 'Already have an account? '}
          <button onClick={() => setMode(m => m === 'signin' ? 'signup' : 'signin')} className="dark:text-emd-accent text-clinical-accent underline">
            {mode === 'signin' ? 'Sign up' : 'Sign in'}
          </button>
        </p>
      </div>
    </div>
  )
}
