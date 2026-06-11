// The read point for the Did-You-Know fact library. Frozen JSON, no runtime AI.
import factsJson from '@/data/facts.json'
import type { Fact, FactCategory } from '@/types'

const facts = factsJson as Fact[]

export function allFacts(): Fact[] {
  return facts
}

export function factCount(): number {
  return facts.length
}

// Index-based picker that wraps with a true modulo (handles negative indices),
// so a widget can walk the list by incrementing or striding an integer.
export function factAt(index: number): Fact {
  const n = facts.length
  const i = ((index % n) + n) % n
  return facts[i]
}

export function factsByCategory(category: FactCategory): Fact[] {
  return facts.filter(f => f.category === category)
}
