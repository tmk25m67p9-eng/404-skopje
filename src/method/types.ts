import type { T } from '../i18n'

export type About = 'accessibility' | 'technical' | 'civic' | 'privacy'
type RestsOn = 'law' | 'standard' | 'body-rule' | 'best-practice'
export type Check = {
  id: string; v: number; ask: string; appliesTo: string[]; basis: string; method: 'script' | 'hand' | 'judgement'; sample: string; fail: string; partly?: string
  evidence: string; rating: 1 | 2 | 3 | 'info'; recheck: string; area: string; level: string
  about: About; restsOn: RestsOn; criteria?: { sc: string; level: string; url: string }[]
  /** Further sources that bear on the check, beside its basis: codes in Matrix.requirements. */
  also?: string[]
  card: {
    mk: { ask: string; sample: string; fail: string; partly?: string; evidence: string }
    requirement: T; beyond?: T; steps: T; why: T; who: T; importance: T; ratingOpen?: T; limits: T; passes: T
  }
}
export type Requirement = { name: T; article?: T; url?: string; state: 'read' | 'recorded' | 'own'; copy: T; readOn?: string }
export type Matrix = {
  name: string; version: string; status: string
  labels: { about: Record<About, { name: T; means: T }>; restsOn: Record<RestsOn, { name: T; means: T }> }
  requirements: Record<string, Requirement>
  protocols: Record<string, string>
  protocolNames: Record<string, T>
  checks: Check[]
}
export type FindingCard = {
  check: string; outcome: 'fail' | 'partly' | 'pass' | 'record' | 'open'; misses: T; unsure: T
  proposed?: { headline: T; why: T; note: T }
  /** What the body's own statute or rules say on this, with article and date. */
  local?: T & { links: { url: string; label: T }[] }
}
export type CardsFile = { matrix: string; textReviewed: boolean; findingsReviewedUpTo?: number; findings: Record<string, FindingCard> }
