'use client'
import { useState } from 'react'
import { BodyViewer } from '@/components/viewer/BodyViewer'
import { ConditionPicker } from '@/components/assessment/ConditionPicker'
import { MuscleIssuesPanel } from '@/components/assessment/MuscleIssuesPanel'
import { LocalIssueSearch } from '@/components/assessment/LocalIssueSearch'
import { AiIssueSearch } from '@/components/assessment/AiIssueSearch'
import { IssueDetail } from '@/components/assessment/IssueDetail'
import { useBodyViewer } from '@/hooks/useBodyViewer'
import { getMuscle, getIssue, primaryMusclesForIssue } from '@/lib/anatomy/db'
import { PracticesPanel } from '@/components/practices/PracticesPanel'
import type { BodyRegion } from '@/types'

export default function HomePage() {
  const { layers, toggleLayer, depth, toggleDepth } = useBodyViewer()
  const [selectedMuscleId, setSelectedMuscleId] = useState<string | null>(null)
  const [selectedIssueId, setSelectedIssueId] = useState<string | null>(null)
  const [geminiSeed, setGeminiSeed] = useState('')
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
      {/* LEFT: Gemini search + program generator (pre-filled, never auto-run) */}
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
          <LocalIssueSearch onSelectIssue={handleSelectIssue} />
          <AiIssueSearch onPickRegion={handlePickRegion} onSeedDescription={setGeminiSeed} />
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
