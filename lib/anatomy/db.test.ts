import { describe, it, expect } from 'vitest'
import catalog from '@/data/muscle-catalog.json'
import issues from '@/data/issues.json'
import practicesJson from '@/data/practices.json'
import nervesJson from '@/data/nerves.json'
import type { Practice, Nerve } from '@/types'
import {
  getMuscle, getIssue, issuesForMuscle, searchIssues, muscleIdFromMeshName, getPractice,
  issuesInvolvingMuscle, primaryMusclesForIssue, coOccurringMuscles, practicesForIssue,
  getNerve, nervesForMuscle, musclesForNerve, issuesForNerve, nervesForIssue,
  rankIssuesForMuscle, triageBoost, triageRank,
} from '@/lib/anatomy/db'
import type { Issue } from '@/types'
import { FIGURE_IDS } from '@/components/practices/figures'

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

  it('the catalog has 90 muscles including the abdominal-detail batch', () => {
    expect(catalog.length).toBe(90)
    expect(muscleIds.has('linea_alba')).toBe(true)
    expect(muscleIds.has('pyramidalis')).toBe(true)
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

describe('issues integrity', () => {
  it('every issue has the phase-2 depth fields', () => {
    for (const issue of issues) {
      expect(issue.mechanism.length).toBeGreaterThan(60)
      expect(issue.aggravators.length).toBeGreaterThanOrEqual(2)
      expect(issue.whatHelps.length).toBeGreaterThanOrEqual(2)
      expect(issue.recoveryOutlook.length).toBeGreaterThan(40)
    }
  })
  it('every issue links at least 2 resolvable practices', () => {
    for (const issue of issues) {
      expect(issue.practices.length).toBeGreaterThanOrEqual(2)
      for (const id of issue.practices) expect(getPractice(id)).not.toBeNull()
    }
  })
  it('every issue lists at least 2 resolvable secondary muscles', () => {
    for (const issue of issues) {
      expect(issue.relatedMuscles.length).toBeGreaterThanOrEqual(2)
      for (const id of issue.relatedMuscles) expect(getMuscle(id)).not.toBeNull()
    }
  })
  it('every issue has a valid sourceType and resolvable nerves', () => {
    const SOURCES = ['muscular', 'nerve_related', 'tendon', 'joint']
    for (const issue of issues) {
      expect(SOURCES).toContain(issue.sourceType)
      for (const id of issue.nerves) expect(getNerve(id)).not.toBeNull()
      if (issue.sourceType === 'nerve_related') expect(issue.nerves.length).toBeGreaterThanOrEqual(1)
    }
  })
  it('nervesForIssue resolves', () => {
    expect(nervesForIssue('scapular_winging').map(n => n.id)).toContain('long_thoracic')
  })
})

describe('figures integrity', () => {
  it('every figure maps to a real practice', () => {
    for (const id of FIGURE_IDS) expect(getPractice(id)).not.toBeNull()
  })
  it('every practice has a figure', () => {
    const figureSet = new Set(FIGURE_IDS)
    const practices = practicesJson as Practice[]
    for (const p of practices) expect(figureSet.has(p.id), `missing figure for practice: ${p.id}`).toBe(true)
  })
})

describe('practices integrity', () => {
  const practices = practicesJson as Practice[]
  const KINDS = ['stretch', 'strengthen', 'mobility', 'release']

  it('has at least 30 practices with unique ids', () => {
    expect(practices.length).toBeGreaterThanOrEqual(30)
    expect(new Set(practices.map(p => p.id)).size).toBe(practices.length)
  })
  it('every practice is fully authored', () => {
    for (const p of practices) {
      expect(KINDS).toContain(p.kind)
      expect(p.name.length).toBeGreaterThan(2)
      expect(p.steps.length).toBeGreaterThanOrEqual(3)
      for (const s of p.steps) expect(s.length).toBeGreaterThan(8)
      expect(p.dosage.length).toBeGreaterThan(3)
      expect(Array.isArray(p.tools)).toBe(true)
      expect(Array.isArray(p.cautions)).toBe(true)
    }
  })
  it('getPractice resolves every id and rejects unknowns', () => {
    for (const p of practices) expect(getPractice(p.id)?.name).toBe(p.name)
    expect(getPractice('nope')).toBeNull()
  })
  it('every practice has training detail', () => {
    for (const p of practices) {
      expect(p.targets.length).toBeGreaterThanOrEqual(1)
      for (const id of p.targets) expect(getMuscle(id)).not.toBeNull()
      expect(p.progression.length).toBeGreaterThan(15)
      expect(p.regression.length).toBeGreaterThan(15)
      expect(p.mistakes.length).toBeGreaterThanOrEqual(1)
      expect(p.breathing.length).toBeGreaterThan(10)
    }
  })
})

describe('nerves integrity', () => {
  const nerves = nervesJson as Nerve[]
  it('has 16-18 nerves with unique ids', () => {
    expect(nerves.length).toBeGreaterThanOrEqual(16)
    expect(nerves.length).toBeLessThanOrEqual(18)
    expect(new Set(nerves.map(n => n.id)).size).toBe(nerves.length)
  })
  it('every nerve is fully authored and cross-references resolve', () => {
    for (const n of nerves) {
      expect(n.origin.length).toBeGreaterThan(3)
      expect(n.whenIrritated.length).toBeGreaterThan(60)
      expect(n.supplies.length).toBeGreaterThanOrEqual(1)
      for (const id of n.supplies) expect(getMuscle(id)).not.toBeNull()
      for (const id of n.relatedIssues) expect(getIssue(id)).not.toBeNull()
    }
  })
  it('readers resolve both directions', () => {
    expect(getNerve('long_thoracic')?.name).toMatch(/long thoracic/i)
    expect(nervesForMuscle('serratus_anterior').map(n => n.id)).toContain('long_thoracic')
    expect(musclesForNerve('long_thoracic').map(m => m.id)).toContain('serratus_anterior')
    expect(issuesForNerve('long_thoracic').length).toBeGreaterThanOrEqual(1)
    expect(getNerve('nope')).toBeNull()
  })
})

describe('correlation readers', () => {
  it('issuesInvolvingMuscle excludes direct issues and finds secondary links', () => {
    const direct = new Set(issuesForMuscle('serratus_anterior').map(i => i.id))
    const involving = issuesInvolvingMuscle('serratus_anterior')
    expect(involving.length).toBeGreaterThanOrEqual(1)
    for (const i of involving) {
      expect(direct.has(i.id)).toBe(false)
      expect(i.relatedMuscles).toContain('serratus_anterior')
    }
  })
  it('primaryMusclesForIssue inverts muscle.issues', () => {
    for (const m of primaryMusclesForIssue('scapular_winging')) {
      expect(m.issues).toContain('scapular_winging')
    }
    expect(primaryMusclesForIssue('scapular_winging').length).toBeGreaterThanOrEqual(1)
  })
  it('coOccurringMuscles excludes self, resolves, dedupes', () => {
    const co = coOccurringMuscles('serratus_anterior')
    expect(co.length).toBeGreaterThanOrEqual(2)
    expect(co.map(m => m.id)).not.toContain('serratus_anterior')
    expect(new Set(co.map(m => m.id)).size).toBe(co.length)
  })
  it('practicesForIssue returns the issue practices in order', () => {
    const ids = getIssue('scapular_winging')!.practices
    expect(practicesForIssue('scapular_winging').map(p => p.id)).toEqual(ids)
  })
})

describe('pain-point ranking', () => {
  it('ranks the tapped muscle primary issues highest and resolves to real issues', () => {
    const ranked = rankIssuesForMuscle('serratus_anterior')
    expect(ranked.length).toBeGreaterThan(0)
    expect(ranked.length).toBeLessThanOrEqual(6)
    // scores are non-increasing
    for (let i = 1; i < ranked.length; i++) {
      expect(ranked[i - 1].score).toBeGreaterThanOrEqual(ranked[i].score)
    }
    // a primary issue of serratus must rank at or near the top with a high score
    const primaryIds = issuesForMuscle('serratus_anterior').map(i => i.id)
    expect(primaryIds).toContain(ranked[0].issue.id)
    expect(ranked[0].score).toBeGreaterThanOrEqual(3)
    // every ranked entry is a real issue
    for (const r of ranked) expect(getIssue(r.issue.id)).not.toBeNull()
  })
  it('respects the limit and returns empty for an unknown muscle', () => {
    expect(rankIssuesForMuscle('serratus_anterior', 3).length).toBeLessThanOrEqual(3)
    expect(rankIssuesForMuscle('nope')).toEqual([])
  })
})

describe('guided triage', () => {
  // A crafted issue lets us test each answer signal deterministically, without
  // depending on the exact wording of any real issue in the database.
  const fake: Issue = {
    id: 'fake', name: 'Fake', summary: '', sourceType: 'nerve_related',
    mechanism: 'A nerve is compressed suddenly after a fall.',
    commonCauses: [], aggravators: ['worse at night', 'prolonged sitting'],
    whatHelps: [], recoveryOutlook: '', redFlags: [],
    relatedIssues: [], relatedMuscles: [], nerves: [], practices: [],
  }

  describe('triageBoost', () => {
    it('is zero with no answers', () => {
      expect(triageBoost(fake, {})).toBe(0)
    })
    it('boosts when the sensation maps to the issue source type', () => {
      expect(triageBoost(fake, { sensation: 'burning' })).toBe(1.5)   // burning -> nerve_related
    })
    it('does not boost when the sensation maps to a different source type', () => {
      expect(triageBoost(fake, { sensation: 'aching' })).toBe(0)      // aching -> muscular
    })
    it('boosts when the onset keyword appears in the mechanism', () => {
      expect(triageBoost(fake, { onset: 'sudden' })).toBe(1)          // "suddenly" matches
      expect(triageBoost(fake, { onset: 'gradual' })).toBe(0)
    })
    it('boosts when the aggravation keyword appears in the aggravators', () => {
      expect(triageBoost(fake, { aggravation: 'rest' })).toBe(1)      // "night" matches
      expect(triageBoost(fake, { aggravation: 'movement' })).toBe(0)
    })
    it('sums independent signals', () => {
      expect(triageBoost(fake, { sensation: 'burning', onset: 'sudden', aggravation: 'rest' })).toBe(3.5)
    })
  })

  describe('triageRank', () => {
    it('with no answers matches the plain pain-point ranking', () => {
      expect(triageRank('serratus_anterior', {}).map(r => r.issue.id))
        .toEqual(rankIssuesForMuscle('serratus_anterior').map(r => r.issue.id))
    })
    it('a matching sensation raises a candidate issue score by exactly its boost', () => {
      const id = 'scapular_winging' // nerve_related, primary of serratus
      const before = triageRank('serratus_anterior', {}, 50).find(r => r.issue.id === id)
      const after = triageRank('serratus_anterior', { sensation: 'burning' }, 50).find(r => r.issue.id === id)
      expect(before).toBeTruthy()
      expect(after!.score).toBeCloseTo(before!.score + 1.5)
    })
    it('respects the limit and returns empty for an unknown muscle', () => {
      expect(triageRank('serratus_anterior', { sensation: 'burning' }, 3).length).toBeLessThanOrEqual(3)
      expect(triageRank('nope', { sensation: 'burning' })).toEqual([])
    })
  })
})
