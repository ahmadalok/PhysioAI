// components/assessment/LocalIssueSearch.tsx
'use client'

import { useMemo, useState } from 'react'
import { searchIssues } from '@/lib/anatomy/db'
import { SourceBadge } from './SourceBadge'

interface LocalIssueSearchProps {
  onSelectIssue: (issueId: string) => void
}

// Searches our deterministic local DB (NOT Gemini). Lives directly under the 3D
// figure in the center column.
export function LocalIssueSearch({ onSelectIssue }: LocalIssueSearchProps) {
  const [text, setText] = useState('')
  const results = useMemo(() => searchIssues(text).slice(0, 8), [text])

  return (
    <div className="w-full max-w-xl mx-auto flex flex-col items-center gap-2 px-4">
      <input
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Search our injury database — e.g. impingement, hamstring, sciatica…"
        className="w-full text-sm px-4 py-3 rounded-xl border outline-none transition-colors
          dark:bg-emd-surface dark:border-emd-accent/25 dark:text-emd-muted dark:placeholder-emd-accent/30 dark:focus:border-emd-accent
          bg-white border-clinical-border text-clinical-muted placeholder-clinical-muted/40 focus:border-clinical-accent shadow-sm"
      />
      {text.trim() && (
        <div className="flex flex-wrap justify-center gap-2">
          {results.length === 0 ? (
            <span className="text-[10px] dark:text-emd-muted/50 text-clinical-muted/50">
              No match in our database — try another term or click a muscle.
            </span>
          ) : (
            results.map(issue => (
              <button
                key={issue.id}
                onClick={() => onSelectIssue(issue.id)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] border transition-all
                  dark:bg-emd-surface dark:border-emd-accent/25 dark:text-emd-muted dark:hover:border-emd-accent dark:hover:text-emd-accent
                  bg-white border-clinical-border text-clinical-muted hover:border-clinical-accent hover:text-clinical-accent shadow-sm"
              >
                {issue.name}<SourceBadge source={issue.sourceType} />
              </button>
            ))
          )}
        </div>
      )}
    </div>
  )
}
