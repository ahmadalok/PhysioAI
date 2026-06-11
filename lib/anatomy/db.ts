// lib/anatomy/db.ts
// The single read point for the local, hand-curated anatomy database. No runtime
// AI, no network: clicking a muscle is a pure lookup against these frozen JSONs.
import catalogJson from '@/data/muscle-catalog.json'
import issuesJson from '@/data/issues.json'
import practicesJson from '@/data/practices.json'
import type { Muscle, Issue, Practice } from '@/types'

const catalog = catalogJson as Muscle[]
const issues = issuesJson as Issue[]
const practices = practicesJson as Practice[]

const muscleById = new Map(catalog.map(m => [m.id, m]))
const issueById = new Map(issues.map(i => [i.id, i]))
const practiceById = new Map(practices.map(p => [p.id, p]))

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
