// lib/anatomy/db.ts
// The single read point for the local, hand-curated anatomy database. No runtime
// AI, no network: clicking a muscle is a pure lookup against these frozen JSONs.
import catalogJson from '@/data/muscle-catalog.json'
import issuesJson from '@/data/issues.json'
import practicesJson from '@/data/practices.json'
import nervesJson from '@/data/nerves.json'
import type { Muscle, Issue, Practice, Nerve } from '@/types'

const catalog = catalogJson as Muscle[]
const issues = issuesJson as Issue[]
const practices = practicesJson as Practice[]
const nerves = nervesJson as Nerve[]

const muscleById = new Map(catalog.map(m => [m.id, m]))
const issueById = new Map(issues.map(i => [i.id, i]))
const practiceById = new Map(practices.map(p => [p.id, p]))
const nerveById = new Map(nerves.map(n => [n.id, n]))

export function allMuscles(): Muscle[] {
  return catalog
}

export function getMuscle(id: string): Muscle | null {
  return muscleById.get(id) ?? null
}

export function getIssue(id: string): Issue | null {
  return issueById.get(id) ?? null
}

// Issues for a muscle, in the order the catalog lists them, skipping any that
// fail to resolve (the integrity test guarantees they all resolve).
export function issuesForMuscle(muscleId: string): Issue[] {
  const m = muscleById.get(muscleId)
  if (!m) return []
  return m.issues.map(id => issueById.get(id)).filter((i): i is Issue => Boolean(i))
}

// Case-insensitive substring search across issue name + summary. Empty/whitespace
// query returns nothing (the UI shows a prompt instead of the whole DB).
export function searchIssues(query: string): Issue[] {
  const q = query.trim().toLowerCase()
  if (!q) return []
  return issues.filter(i =>
    i.name.toLowerCase().includes(q) || i.summary.toLowerCase().includes(q)
  )
}

export function getPractice(id: string): Practice | null {
  return practiceById.get(id) ?? null
}

// Mesh nodes may carry a side suffix ("supraspinatus__l"/"__r") since left and
// right are separate meshes. Normalize back to the catalog id; return null if the
// result isn't a real muscle (e.g. a stray "Scene"/"mesh_0" node).
export function muscleIdFromMeshName(meshName: string): string | null {
  const id = meshName.replace(/__[lr]$/i, '')
  return muscleById.has(id) ? id : null
}

// Issues where the muscle is secondarily involved (listed in relatedMuscles),
// excluding the muscle's own direct (primary) issues.
export function issuesInvolvingMuscle(muscleId: string): Issue[] {
  const direct = new Set(muscleById.get(muscleId)?.issues ?? [])
  return issues.filter(i => !direct.has(i.id) && i.relatedMuscles.includes(muscleId))
}

// Muscles whose issues[] list this issue as primary.
export function primaryMusclesForIssue(issueId: string): Muscle[] {
  return catalog.filter(m => m.issues.includes(issueId))
}

// Muscles that co-occur with this muscle across its issues (primaries and
// secondaries of both direct and involving issues), deduped, excluding itself.
export function coOccurringMuscles(muscleId: string): Muscle[] {
  const ids = new Set<string>()
  const all = [...issuesForMuscle(muscleId), ...issuesInvolvingMuscle(muscleId)]
  for (const issue of all) {
    for (const m of primaryMusclesForIssue(issue.id)) ids.add(m.id)
    for (const id of issue.relatedMuscles) ids.add(id)
  }
  ids.delete(muscleId)
  return [...ids].map(id => muscleById.get(id)).filter((m): m is Muscle => Boolean(m))
}

export function practicesForIssue(issueId: string): Practice[] {
  const issue = issueById.get(issueId)
  if (!issue) return []
  return issue.practices.map(id => practiceById.get(id)).filter((p): p is Practice => Boolean(p))
}

export function getNerve(id: string): Nerve | null {
  return nerveById.get(id) ?? null
}

// Nerves that innervate this muscle.
export function nervesForMuscle(muscleId: string): Nerve[] {
  return nerves.filter(n => n.supplies.includes(muscleId))
}

export function musclesForNerve(nerveId: string): Muscle[] {
  const n = nerveById.get(nerveId)
  if (!n) return []
  return n.supplies.map(id => muscleById.get(id)).filter((m): m is Muscle => Boolean(m))
}

export function issuesForNerve(nerveId: string): Issue[] {
  const n = nerveById.get(nerveId)
  if (!n) return []
  return n.relatedIssues.map(id => issueById.get(id)).filter((i): i is Issue => Boolean(i))
}

// Nerves flagged on an issue (possible nerve involvement).
export function nervesForIssue(issueId: string): Nerve[] {
  const issue = issueById.get(issueId)
  if (!issue) return []
  return issue.nerves.map(id => nerveById.get(id)).filter((n): n is Nerve => Boolean(n))
}

// --- Pain-point mode: given the muscle tapped where it hurts, rank the issues
// most likely to be behind that spot. The tapped muscle's own problems weigh
// most, the issues it is secondarily involved in weigh less, and the problems of
// the muscles that share its causes weigh least. ---

export interface RankedIssue {
  issue: Issue
  score: number
}

export function rankIssuesForMuscle(muscleId: string, limit = 6): RankedIssue[] {
  const scores = new Map<string, number>()
  const add = (id: string, w: number) => scores.set(id, (scores.get(id) ?? 0) + w)

  for (const i of issuesForMuscle(muscleId)) add(i.id, 3)         // its own primary issues
  for (const i of issuesInvolvingMuscle(muscleId)) add(i.id, 2)   // secondarily involved
  for (const m of coOccurringMuscles(muscleId)) {                 // shared-cause neighbours
    for (const i of issuesForMuscle(m.id)) add(i.id, 1)
  }

  return [...scores.entries()]
    .map(([id, score]) => ({ issue: issueById.get(id), score }))
    .filter((r): r is RankedIssue => Boolean(r.issue))
    .sort((a, b) => b.score - a.score || a.issue.name.localeCompare(b.issue.name))
    .slice(0, limit)
}
