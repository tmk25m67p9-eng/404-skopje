import { TOWN } from './town'
import { stationBySlug } from './stations'
import { numbered } from './town/numbered'
import type { Finding } from './town/types'
import type { T } from './i18n'
import { evidenceBand, type EvidenceId, type ProblemId, type TopicId } from './taxonomy'

export type Entry = { n: number; group: string; groupTitle: T; service: T; item: Finding; area?: string; topic: TopicId; problem: ProblemId; evidence: EvidenceId }

/** The numbered register: every finding in one flat list, each under its permanent number. */
export function register(): Entry[] {
  const f = TOWN.findings
  if (!f) return []
  const all = numbered(f).map(({ n, item, group: g }) => {
    const st = item.station ? stationBySlug(item.station) : undefined
    const [topic, problem] = TOWN.classification?.[n] ?? ['websites', 'wrong']
    return { n, group: g.id, groupTitle: g.title, service: st ? st.title : g.title, item, area: f.areas?.[n], topic, problem, evidence: evidenceBand(TOWN.certainty?.[n]) }
  })
  return all.filter((e) => !e.item.mergedInto)
}

/** The finding that a merged one is now part of, if it was merged. */
export const mergedInto = (n: number): number | undefined => numbered(TOWN.findings).find((e) => e.n === n)?.item.mergedInto
