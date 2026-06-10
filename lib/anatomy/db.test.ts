import { describe, it, expect } from 'vitest'
import catalog from '@/data/muscle-catalog.json'
import issues from '@/data/issues.json'
import {
  getMuscle, getIssue, issuesForMuscle, searchIssues, muscleIdFromMeshName,
} from '@/lib/anatomy/db'

describe('data integrity', () => {
  const muscleIds = new Set(catalog.map(m => m.id))
  const issueIds = new Set(issues.map(i => i.id))

  it('every muscle id is unique', () => {
    expect(muscleIds.size).toBe(catalog.length)
  })

  it('every issue id is unique', () => {
    expect(issueIds.size).toBe(issues.length)
  })

  it('every muscle.issues reference exists in issues.json', () => {
    for (const m of catalog) {
      for (const id of m.issues) {
        expect(issueIds.has(id), `${m.id} -> missing issue ${id}`).toBe(true)
      }
    }
  })

  it('every issue.relatedIssues reference exists', () => {
    for (const i of issues) {
      for (const id of i.relatedIssues) {
        expect(issueIds.has(id), `${i.id} -> missing related issue ${id}`).toBe(true)
      }
    }
  })

  it('every issue.relatedMuscles reference exists in the catalog', () => {
    for (const i of issues) {
      for (const id of i.relatedMuscles) {
        expect(muscleIds.has(id), `${i.id} -> missing related muscle ${id}`).toBe(true)
      }
    }
  })

  it('every muscle has a valid depth', () => {
    const valid = new Set(['superficial', 'intermediate', 'deep'])
    for (const m of catalog) {
      expect(valid.has((m as { depth?: string }).depth ?? ''), `${m.id} -> bad depth ${(m as { depth?: string }).depth}`).toBe(true)
    }
  })

  it('the catalog has 54 muscles including chest', () => {
    expect(catalog.length).toBe(54)
    expect(muscleIds.has('pectoralis_major')).toBe(true)
    expect(muscleIds.has('pectoralis_minor')).toBe(true)
    expect(muscleIds.has('serratus_anterior')).toBe(true)
  })
})

describe('lookups', () => {
  it('getMuscle returns a known muscle', () => {
    expect(getMuscle('supraspinatus')?.name).toBe('Supraspinatus')
  })

  it('getMuscle returns null for unknown', () => {
    expect(getMuscle('nope')).toBeNull()
  })

  it('issuesForMuscle resolves issue objects in catalog order', () => {
    const list = issuesForMuscle('supraspinatus')
    expect(list[0].id).toBe('supraspinatus_tendinopathy')
    expect(list.every(i => typeof i.summary === 'string')).toBe(true)
  })

  it('getIssue returns a known issue', () => {
    expect(getIssue('rotator_cuff_tear')?.name).toBe('Rotator cuff tear')
  })
})

describe('search', () => {
  it('matches issue names case-insensitively', () => {
    const ids = searchIssues('cuff').map(i => i.id)
    expect(ids).toContain('rotator_cuff_tear')
  })

  it('matches summary text', () => {
    const ids = searchIssues('impingement').map(i => i.id)
    expect(ids).toContain('subacromial_impingement')
  })

  it('returns [] for empty query', () => {
    expect(searchIssues('   ')).toEqual([])
  })
})

describe('muscleIdFromMeshName', () => {
  it('strips a __l / __r side suffix', () => {
    expect(muscleIdFromMeshName('supraspinatus__l')).toBe('supraspinatus')
    expect(muscleIdFromMeshName('supraspinatus__r')).toBe('supraspinatus')
  })

  it('returns the id unchanged when there is no suffix', () => {
    expect(muscleIdFromMeshName('deltoid')).toBe('deltoid')
  })

  it('returns null when the normalized id is not in the catalog', () => {
    expect(muscleIdFromMeshName('Scene')).toBeNull()
  })
})
