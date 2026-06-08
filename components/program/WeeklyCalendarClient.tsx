'use client'
import { useState } from 'react'
import { WeeklyCalendar } from './WeeklyCalendar'
import { SessionDetail } from './SessionDetail'
import type { ProgramSession } from '@/types'

interface WeeklyCalendarClientProps { sessions: ProgramSession[]; userId: string | null }

export function WeeklyCalendarClient({ sessions, userId }: WeeklyCalendarClientProps) {
  const today = new Date().getDay()
  const todayNum = today === 0 ? 7 : today
  const defaultDay = sessions.find(s => s.day_number === todayNum)?.day_number ?? sessions[0]?.day_number ?? null
  const [activeDay, setActiveDay] = useState<number | null>(defaultDay)
  const activeSession = sessions.find(s => s.day_number === activeDay) ?? null
  return (
    <>
      <WeeklyCalendar sessions={sessions} activeDay={activeDay} onSelectDay={setActiveDay} />
      {activeSession && <SessionDetail session={activeSession} userId={userId} />}
    </>
  )
}
