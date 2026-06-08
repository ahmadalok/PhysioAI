'use client'
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

interface SessionDay { day_number: number; title: string; is_complete?: boolean }
interface WeeklyCalendarProps { sessions: SessionDay[]; activeDay: number | null; onSelectDay: (n: number) => void }

export function WeeklyCalendar({ sessions, activeDay, onSelectDay }: WeeklyCalendarProps) {
  const sessionMap = Object.fromEntries(sessions.map(s => [s.day_number, s]))
  const today = new Date().getDay()
  const todayNum = today === 0 ? 7 : today
  return (
    <div className="grid grid-cols-7 gap-1.5 mb-6">
      {DAYS.map((day, i) => {
        const dayNum = i + 1
        const session = sessionMap[dayNum]
        const isToday = dayNum === todayNum
        const isActive = dayNum === activeDay
        return (
          <button key={day} onClick={() => session && onSelectDay(dayNum)} disabled={!session}
            className={`flex flex-col items-center gap-1 py-2.5 px-1 rounded-xl border transition-colors
              ${isActive ? 'dark:bg-emd-accent/20 dark:border-emd-accent bg-clinical-surface border-clinical-accent'
                : isToday ? 'dark:bg-emd-surface dark:border-emd-accent/50 bg-clinical-bg border-clinical-accent/50'
                : 'dark:bg-emd-surface dark:border-emd-accent/10 bg-clinical-surface border-clinical-border'}
              disabled:opacity-40 disabled:cursor-default`}>
            <span className={`text-[9px] font-semibold tracking-wider ${isActive ? 'dark:text-emd-accent text-clinical-accent' : 'dark:text-emd-muted text-clinical-muted'}`}>{day}</span>
            {session ? (
              <>
                <span className="text-[9px] dark:text-emd-muted/80 text-clinical-muted/80 text-center leading-tight">{session.title.split(' ').slice(0, 2).join(' ')}</span>
                <span className={`w-1.5 h-1.5 rounded-full mt-0.5 ${session.is_complete ? 'dark:bg-emd-accent bg-clinical-accent' : isToday ? 'dark:bg-emd-accent/70 bg-clinical-accent/70' : 'dark:bg-emd-accent/20 bg-clinical-border'}`} />
              </>
            ) : (
              <span className="text-[9px] dark:text-emd-accent/20 text-clinical-muted/30">Rest</span>
            )}
          </button>
        )
      })}
    </div>
  )
}
