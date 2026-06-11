import { describe, it, expect } from 'vitest'
import factsJson from '@/data/facts.json'
import type { Fact, FactCategory } from '@/types'
import { allFacts, factCount, factAt, factsByCategory } from './facts'

const CATEGORIES: FactCategory[] = [
  'muscle_science', 'exercise_physiology', 'strength_hypertrophy',
  'cardio_endurance', 'mobility_recovery', 'nutrition',
  'hydration_metabolism', 'anatomy_trivia',
]

describe('facts library', () => {
  const facts = factsJson as Fact[]
  it('has at least 500 facts with unique ids', () => {
    expect(facts.length).toBeGreaterThanOrEqual(500)
    expect(new Set(facts.map(f => f.id)).size).toBe(facts.length)
  })
  it('every fact has a valid category and sensible length', () => {
    for (const f of facts) {
      expect(CATEGORIES).toContain(f.category)
      expect(f.text.length).toBeGreaterThan(30)
      expect(f.text.length).toBeLessThan(360)
    }
  })
  it('contains no prescriptive medical-advice phrasing', () => {
    for (const f of facts) {
      expect(/\b(you should take|consult your doctor|mg of|^take \d)\b/i.test(f.text)).toBe(false)
    }
  })
  it('allFacts and factCount agree with the data', () => {
    expect(allFacts().length).toBe(facts.length)
    expect(factCount()).toBe(facts.length)
  })
  it('factAt wraps around the list by modulo', () => {
    expect(factAt(0).id).toBe(facts[0].id)
    expect(factAt(facts.length).id).toBe(facts[0].id)
    expect(factAt(facts.length + 3).id).toBe(facts[3].id)
    expect(factAt(-1).id).toBe(facts[facts.length - 1].id)
  })
  it('factsByCategory returns only that category and covers all eight', () => {
    for (const c of CATEGORIES) {
      const subset = factsByCategory(c)
      expect(subset.length).toBeGreaterThan(0)
      for (const f of subset) expect(f.category).toBe(c)
    }
  })
})
