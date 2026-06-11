// components/assessment/SourceBadge.tsx
import type { IssueSource } from '@/types'

const STYLES: Record<IssueSource, string> = {
  muscular: 'bg-rose-400/10 border-rose-500/40 text-rose-700 dark:text-rose-400 dark:border-rose-400/40',
  nerve_related: 'bg-violet-400/10 border-violet-500/40 text-violet-700 dark:text-violet-400 dark:border-violet-400/40',
  tendon: 'bg-orange-400/10 border-orange-500/40 text-orange-700 dark:text-orange-400 dark:border-orange-400/40',
  joint: 'bg-sky-400/10 border-sky-500/40 text-sky-700 dark:text-sky-400 dark:border-sky-400/40',
}
const LABELS: Record<IssueSource, string> = {
  muscular: 'muscle', nerve_related: 'nerve', tendon: 'tendon', joint: 'joint',
}

// Tiny colored tag answering "what KIND of problem is this issue?".
export function SourceBadge({ source }: { source: IssueSource }) {
  return (
    <span className={`shrink-0 px-1.5 rounded-full text-[8px] border ${STYLES[source]}`}>
      {LABELS[source]}
    </span>
  )
}
