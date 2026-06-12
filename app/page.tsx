'use client'
import { useState } from 'react'
import { BodyViewer } from '@/components/viewer/BodyViewer'
import { ConditionPicker } from '@/components/assessment/ConditionPicker'
import { MuscleIssuesPanel } from '@/components/assessment/MuscleIssuesPanel'
import { LocalIssueSearch } from '@/components/assessment/LocalIssueSearch'
import { IssueDetail } from '@/components/assessment/IssueDetail'
import { PainPointResults } from '@/components/assessment/PainPointResults'
import { GuidedTriage } from '@/components/assessment/GuidedTriage'
import { useBodyViewer } from '@/hooks/useBodyViewer'
import { getMuscle, getIssue, primaryMusclesForIssue } from '@/lib/anatomy/db'
import { PracticesPanel } from '@/components/practices/PracticesPanel'
import { GUIDED_TRIAGE_ENABLED } from '@/lib/featureFlags'
import type { BodyRegion } from '@/types'

export default function HomePage() {
  const { layers, toggleLayer, depth, toggleDepth } = useBodyViewer()
  const [selectedMuscleId, setSelectedMuscleId] = useState<string | null>(null)
  const [selectedIssueId, setSelectedIssueId] = useState<string | null>(null)
  const [geminiSeed, setGeminiSeed] = useState('')
  // Center column has three mutually-exclusive modes: free-text search (default),
  // pain-point (tap -> ranked list), and guided triage (tap -> questions -> list).
  const [centerMode, setCenterMode] = useState<'search' | 'painpoint' | 'triage'>('search')
  // Set by the POPULAR AREAS buttons; a muscle selection always wins over it.
  const [regionOverride, setRegionOverride] = useState<BodyRegion | null>(null)

  const handleSelectMuscle = (id: string) => {
    setSelectedMuscleId(id)
    setSelectedIssueId(null)
    setRegionOverride(null)
  }
  const handleSelectIssue = (id: string) => setSelectedIssueId(id)
  const handleInvestigate = (seedText: string) => setGeminiSeed(seedText)

  // A region pick from the AI search or the popular-area buttons must win over
  // any previously selected muscle, so clear the muscle selection (a muscle's
  // region otherwise takes precedence in selectedRegion below).
  const handlePickRegion = (region: BodyRegion) => {
    setSelectedMuscleId(null)
    setRegionOverride(region)
  }

  // The left program generator still needs a coarse region; derive it from the
  // selected muscle, falling back to a popular-area pick.
  const selectedRegion = selectedMuscleId
    ? (getMuscle(selectedMuscleId)?.region ?? null)
    : regionOverride

  // When an issue is selected, derive which muscles to light on the 3D body.
  const issue = selectedIssueId ? getIssue(selectedIssueId) : null
  const issueHighlight = issue
    ? {
        primary: primaryMusclesForIssue(issue.id).map(m => m.id),
        secondary: issue.relatedMuscles,
      }
    : null

  return (
    <div className="flex overflow-hidden min-h-0" style={{ height: 'calc(100vh - 3.5rem)' }}>
      {/* LEFT: Gemini ask-AI search + program generator (pre-filled, never auto-run) */}
      <ConditionPicker
        region={selectedRegion}
        seedDescription={geminiSeed}
        onClose={() => { setSelectedMuscleId(null); setSelectedIssueId(null); setRegionOverride(null) }}
        onPickRegion={handlePickRegion}
      />

      {/* CENTER: 3D figure, local-DB search, then issue detail */}
      <div className="flex flex-1 flex-col min-h-0 min-w-0">
        <div className="flex-1 min-h-0 min-w-0 flex">
          <BodyViewer
            layers={layers}
            depth={depth}
            selectedId={selectedMuscleId}
            issueHighlight={issueHighlight}
            onSelectMuscle={handleSelectMuscle}
            onToggleLayer={toggleLayer}
            onToggleDepth={toggleDepth}
          />
        </div>
        <div className="shrink-0 max-h-[40%] overflow-y-auto py-4 border-t dark:border-emd-accent/10 border-clinical-border
          dark:bg-emd-bg bg-clinical-bg">
          <div className="w-full max-w-xl mx-auto px-4 flex justify-center gap-2 flex-wrap">
            <button
              onClick={() => setCenterMode(m => (m === 'painpoint' ? 'search' : 'painpoint'))}
              aria-pressed={centerMode === 'painpoint'}
              className={`mb-2 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold border transition-colors
                ${centerMode === 'painpoint'
                  ? 'bg-rose-500 border-rose-500 text-white shadow-[0_2px_10px_rgba(244,63,94,0.35)]'
                  : 'dark:bg-emd-surface dark:border-emd-accent/25 dark:text-emd-muted border-clinical-border text-clinical-muted hover:border-rose-400 hover:text-rose-500'}`}
            >
              <svg viewBox="0 0 12 12" className="w-3 h-3" aria-hidden="true">
                <path d="M6 1.5 C3.5 4 2 5.5 2 7.5 a4 4 0 0 0 8 0 C10 5.5 8.5 4 6 1.5 Z" fill="currentColor" />
              </svg>
              {centerMode === 'painpoint' ? 'Pain-point mode: on' : 'Where does it hurt?'}
            </button>
            {/* Guided triage is hidden behind a flag for now (kept for a future
                update); only the pain-point pill shows when it is off. */}
            {GUIDED_TRIAGE_ENABLED && (
              <button
                onClick={() => setCenterMode(m => (m === 'triage' ? 'search' : 'triage'))}
                aria-pressed={centerMode === 'triage'}
                className={`mb-2 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold border transition-colors
                  ${centerMode === 'triage'
                    ? 'bg-sky-500 border-sky-500 text-white shadow-[0_2px_10px_rgba(14,165,233,0.35)]'
                    : 'dark:bg-emd-surface dark:border-emd-accent/25 dark:text-emd-muted border-clinical-border text-clinical-muted hover:border-sky-400 hover:text-sky-500'}`}
              >
                <svg viewBox="0 0 12 12" className="w-3 h-3" aria-hidden="true">
                  <path d="M2.5 2.5h7M2.5 6h7M2.5 9.5h4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" fill="none" />
                </svg>
                {centerMode === 'triage' ? 'Guided triage: on' : 'Guided triage'}
              </button>
            )}
          </div>
          {centerMode === 'painpoint'
            ? <PainPointResults muscleId={selectedMuscleId} onSelectIssue={handleSelectIssue} />
            : centerMode === 'triage' && GUIDED_TRIAGE_ENABLED
            ? <GuidedTriage muscleId={selectedMuscleId} onSelectIssue={handleSelectIssue} />
            : <LocalIssueSearch onSelectIssue={handleSelectIssue} />}
          <IssueDetail
            issueId={selectedIssueId}
            onSelectIssue={handleSelectIssue}
            onSelectMuscle={handleSelectMuscle}
            onInvestigate={handleInvestigate}
          />
        </div>
      </div>

      {/* PRACTICES: practice cards + animated modal for the selected issue */}
      <PracticesPanel issueId={selectedIssueId} onSelectMuscle={handleSelectMuscle} />

      {/* RIGHT: clicked-muscle issues from the local DB */}
      <MuscleIssuesPanel
        muscleId={selectedMuscleId}
        selectedIssueId={selectedIssueId}
        onSelectIssue={handleSelectIssue}
        onSelectMuscle={handleSelectMuscle}
      />
    </div>
  )
}
