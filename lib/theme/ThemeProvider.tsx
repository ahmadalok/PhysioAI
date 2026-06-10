'use client'

import { createContext, useCallback, useEffect, useSyncExternalStore } from 'react'

type Theme = 'dark' | 'light'

interface ThemeContextValue {
  theme: Theme
  toggle: () => void
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: 'light',
  toggle: () => {},
})

const STORAGE_KEY = 'physioai-theme'

// Theme lives in localStorage (an external store). Reading it through
// useSyncExternalStore keeps React in sync without a set-state-in-effect
// hydration pattern, and yields a stable server snapshot ('light') for SSR.
const listeners = new Set<() => void>()

function subscribe(onChange: () => void) {
  listeners.add(onChange)
  return () => { listeners.delete(onChange) }
}

function getSnapshot(): Theme {
  return (localStorage.getItem(STORAGE_KEY) as Theme | null) ?? 'light'
}

function getServerSnapshot(): Theme {
  return 'light'
}

function setStoredTheme(next: Theme) {
  localStorage.setItem(STORAGE_KEY, next)
  listeners.forEach(l => l())
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)

  // Mirror the current theme onto <html> for Tailwind's dark: variants. This is a
  // pure external-system (DOM) update driven by the store value, so it belongs in
  // an effect and involves no React state.
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  const toggle = useCallback(() => {
    setStoredTheme(getSnapshot() === 'dark' ? 'light' : 'dark')
  }, [])

  return (
    <ThemeContext.Provider value={{ theme, toggle }}>
      {children}
    </ThemeContext.Provider>
  )
}

export { ThemeContext }
