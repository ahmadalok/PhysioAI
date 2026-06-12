'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

interface ProgramSummary {
  id: string
  title: string
  region: string
  goal: string
  created_at: string
}

// The dashboard for someone who has not signed in: it shows the programs tied to
// this browser's guest token (fetched server-side via the service role, since
// anon RLS can't see guest programs) and nudges them to sign in so the programs
// survive a cache clear and follow them to other devices.
export function GuestPrograms() {
  const [programs, setPrograms] = useState<ProgramSummary[] | null>(null)

  useEffect(() => {
    let cancelled = false
    // Always ask the server: with no token (or a junk one) the API returns an
    // empty list, so the "no programs" case resolves through the same async path
    // and we never call setState synchronously inside the effect.
    const token = localStorage.getItem('physioai-guest-token') ?? ''
    fetch('/api/my-programs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ guest_token: token }),
    })
      .then(r => r.ok ? r.json() : { programs: [] })
      .then(d => { if (!cancelled) setPrograms(d.programs ?? []) })
      .catch(() => { if (!cancelled) setPrograms([]) })
    return () => { cancelled = true }
  }, [])

  return (
    <div className="max-w-3xl mx-auto px-6 py-8">
      <div className="flex items-center justify-between mb-2">
        <h1 className="text-lg font-semibold dark:text-white text-clinical-muted">Your Programs</h1>
        <Link href="/" className="text-xs dark:text-emd-accent text-clinical-accent">+ New Program</Link>
      </div>

      <div className="mb-6 flex items-center justify-between gap-3 p-3 rounded-xl border text-[11px]
        dark:bg-emd-surface dark:border-emd-accent/15 dark:text-emd-muted bg-clinical-surface border-clinical-border text-clinical-muted">
        <span>These are saved on this device. <span className="dark:text-emd-muted/70 text-clinical-muted/70">Sign in to keep them on any device.</span></span>
        <Link href="/auth" className="shrink-0 px-3 py-1.5 rounded-full font-semibold transition-colors
          bg-gradient-to-r from-[#16a34a] to-[#15803d] text-white shadow-[0_2px_10px_rgba(22,163,74,0.3)]">
          Sign in
        </Link>
      </div>

      {programs === null ? (
        <p className="text-center py-16 text-sm dark:text-emd-muted text-clinical-muted">Loading your programs…</p>
      ) : !programs.length ? (
        <div className="text-center py-16 dark:text-emd-muted text-clinical-muted">
          <p className="text-sm">No programs yet.</p>
          <Link href="/" className="text-xs dark:text-emd-accent text-clinical-accent mt-2 inline-block">Start by selecting an area on the body →</Link>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {programs.map(p => (
            <Link key={p.id} href={`/program/${p.id}`} className="flex items-center justify-between p-4 rounded-xl border transition-colors dark:bg-emd-surface dark:border-emd-accent/15 dark:hover:border-emd-accent bg-clinical-surface border-clinical-border hover:border-clinical-accent">
              <div>
                <p className="text-sm font-medium dark:text-white text-clinical-muted">{p.title}</p>
                <p className="text-[10px] mt-0.5 dark:text-emd-muted text-clinical-muted/70">{p.region.replace(/_/g, ' ')} · {p.goal.replace(/_/g, ' ')} · {new Date(p.created_at).toLocaleDateString()}</p>
              </div>
              <span className="text-xs dark:text-emd-accent text-clinical-accent">→</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
