import Link from 'next/link'
import { ThemeToggle } from './ThemeToggle'

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-3
      dark:bg-emd-bg/90 bg-clinical-bg/90 backdrop-blur-md
      dark:border-b dark:border-emd-accent/10 border-b border-clinical-border">
      <Link href="/" className="text-sm font-semibold tracking-widest
        dark:text-emd-accent text-clinical-accent">
        PHYSIO<span className="dark:text-emd-muted text-clinical-muted">AI</span>
      </Link>
      <div className="flex items-center gap-4">
        <Link href="/dashboard" className="text-xs dark:text-emd-muted text-clinical-muted
          hover:dark:text-emd-accent hover:text-clinical-accent transition-colors">
          Dashboard
        </Link>
        <ThemeToggle />
      </div>
    </nav>
  )
}
