'use client'
import { useTheme } from '@/hooks/useTheme'

export function ThemeToggle() {
  const { theme, toggle } = useTheme()
  return (
    <button
      onClick={toggle}
      aria-label="Toggle theme"
      className="flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-medium transition-colors
        dark:bg-emd-surface dark:border-emd-accent/30 dark:text-emd-accent dark:hover:border-emd-accent/60
        bg-clinical-surface border-clinical-accent/30 text-clinical-accent hover:border-clinical-accent/60"
    >
      {theme === 'dark' ? '☀ Light' : '🌙 Dark'}
    </button>
  )
}
