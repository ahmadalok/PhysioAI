'use client'

import { useState } from 'react'
import type { BodyRegion, IssueAnalysis } from '@/types'

interface AiIssueSearchProps {
  onPickRegion: (region: BodyRegion) => void
  onSeedDescription: (text: string) => void
}

type Status = 'idle' | 'loading' | 'done' | 'error'

export function AiIssueSearch({ onPickRegion, onSeedDescription }: AiIssueSearchProps) {
  const [text, setText] = useState('')
  const [status, setStatus] = useState<Status>('idle')
  const [result, setResult] = useState<IssueAnalysis | null>(null)

  const handleSubmit = async () => {
    const trimmed = text.trim()
    if (trimmed.length < 3) return
    setStatus('loading')
    setResult(null)
    try {
      const res = await fetch('/api/analyze-issue', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ description: trimmed }),
      })
      if (!res.ok) {
        setStatus('error')
        return
      }
      const data: IssueAnalysis = await res.json()
      setResult(data)
      setStatus('done')
    } catch {
      setStatus('error')
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      void handleSubmit()
    }
  }

  const hasMeaningfulResult =
    result !== null &&
    (result.causes.length > 0 || (result.advice && result.advice.length > 0))

  return (
    <div className="w-full max-w-xl mx-auto flex flex-col gap-2 px-4">
      {/* Helper label */}
      <span className="text-[10px] dark:text-emd-muted/50 text-clinical-muted/50">
        Or ask our AI about your symptoms.
      </span>

      {/* Input row */}
      <div className="flex gap-2">
        <input
          value={text}
          onChange={e => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Describe how it feels, when it hurts..."
          className="flex-1 text-xs px-3 py-2 rounded-xl border outline-none transition-colors
            dark:bg-emd-surface dark:border-emd-accent/25 dark:text-emd-muted dark:placeholder-emd-accent/30 dark:focus:border-emd-accent
            bg-white border-clinical-border text-clinical-muted placeholder-clinical-muted/40 focus:border-clinical-accent shadow-sm"
        />
        <button
          onClick={() => { void handleSubmit() }}
          disabled={status === 'loading' || text.trim().length < 3}
          className="px-3 py-2 rounded-xl text-xs font-medium transition-all disabled:opacity-40 disabled:cursor-not-allowed
            dark:bg-emd-accent dark:text-emd-bg dark:hover:opacity-90
            bg-clinical-accent text-white hover:opacity-90"
        >
          Ask AI
        </button>
      </div>

      {/* Loading */}
      {status === 'loading' && (
        <span className="text-[10px] dark:text-emd-accent text-clinical-accent">
          Thinking...
        </span>
      )}

      {/* Error */}
      {status === 'error' && (
        <span className="text-[10px] dark:text-emd-muted/50 text-clinical-muted/50">
          AI suggestions are unavailable right now - try the database search above, or click a muscle.
        </span>
      )}

      {/* Done with result */}
      {status === 'done' && result !== null && (
        <div className="flex flex-col gap-2">
          {/* Medical attention warning */}
          {result.seek_medical_attention && (
            <div className="rounded-lg border p-2 bg-amber-400/10 border-amber-500/40 text-amber-700 dark:text-amber-400 text-[10px]">
              These symptoms may need a clinician&apos;s attention - consider getting them checked.
            </div>
          )}

          {/* Advice text */}
          {result.advice.length > 0 && (
            <p className="text-[11px] leading-relaxed dark:text-emd-muted/70 text-clinical-muted/70">
              {result.advice}
            </p>
          )}

          {/* Causes as pill buttons */}
          {result.causes.length > 0 && (
            <div className="flex flex-col gap-1.5">
              <span className="text-[9px] uppercase tracking-widest dark:text-emd-muted/40 text-clinical-muted/40">
                Likely Areas
              </span>
              <div className="flex flex-wrap gap-2">
                {result.causes.map((cause, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      onSeedDescription(text.trim())
                      onPickRegion(cause.region)
                    }}
                    className="px-3 py-1.5 rounded-full text-[11px] border transition-all
                      dark:bg-emd-surface dark:border-emd-accent/25 dark:text-emd-muted dark:hover:border-emd-accent dark:hover:text-emd-accent
                      bg-white border-clinical-border text-clinical-muted hover:border-clinical-accent hover:text-clinical-accent shadow-sm"
                  >
                    {cause.condition}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Empty state */}
          {!hasMeaningfulResult && (
            <span className="text-[10px] dark:text-emd-muted/50 text-clinical-muted/50">
              No clear suggestion - try the database search or click a muscle.
            </span>
          )}
        </div>
      )}
    </div>
  )
}
