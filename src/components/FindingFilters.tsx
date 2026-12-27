/**
 * The filtered views of the findings. Each has its own address:
 * #/naodi?p=<main problem> ?t=<topic> ?i=<institution> ?v=<importance, all, or fixed> ?l=<duty of the accessibility law>, in any combination.
 */
import type { T } from '../i18n'
import { TOPICS } from '../taxonomy'
import { agencies } from '../agencies'
import { DUTIES, dutyFindings } from '../accessDuties'
import { placeStories } from '../stories'
import { findingsForAgency, institutionsOf, type Filters } from '../related'
import { WEIGHTS, weightOf } from '../priority'
import { register, type Entry } from '../record'

const INFO: T = { mk: 'Информативно', en: 'For information' }
export const SHARED: T = { mk: 'Заеднички за повеќе страници', en: 'Shared by several sites' }
export const KEYS = ['p', 't', 'i', 'v', 'l'] as const
export type Level = '1' | '2' | '3' | 'info'
export const LEVELS: Level[] = ['1', '2', '3', 'info']
export const levelLabel = (v: Level): T => (v === 'info' ? INFO : WEIGHTS[Number(v) as 1 | 2 | 3].label)
export const levelOf = (r: Entry): Level => (r.problem === 'on-record' ? 'info' : (String(weightOf(r.n, r.area, r.item.kind)) as Level))

const mainStories = () => placeStories().filter((s) => !s.def.minor)

/** The filter named by the address: one at a time. A value the town does not have is ignored; of several, the first counts. */
export function readFilters(hash = window.location.hash): Filters {
  const q = new URLSearchParams((hash.split('?')[1] ?? '').split('#')[0])
  const p = q.get('p'), t = q.get('t'), i = q.get('i'), v = q.get('v'), l = q.get('l')
  if (p && mainStories().some((s) => s.def.id === p)) return { p }
  if (t && TOPICS.some((x) => x.id === t)) return { t }
  if (i && agencies().some((a) => a.id === i)) return { i }
  if (v && (v === 'all' || v === 'fixed' || (LEVELS as string[]).includes(v))) return { v }
  if (l && dutyFindings(l).length) return { l }
  return {}
}

/** What one filter is called. */
export function filterLabel(k: keyof Filters, id: string): T {
  const s = k === 'p' ? mainStories().find((x) => x.def.id === id) : undefined
  const named = k === 'l' ? DUTIES.find((x) => x.id === id)?.title : k === 't' ? TOPICS.find((x) => x.id === id)?.label : k === 'i' ? agencies().find((a) => a.id === id)?.name : s && (s.facts?.headline ?? s.def.headline)
  if (named) return named
  if (id === 'fixed') return { mk: 'Поправени, оспорени и погрешни наоди', en: 'Fixed, disputed and wrong findings' }
  return id === 'all' ? { mk: 'Сите наоди', en: 'All findings' } : levelLabel(id as Level)
}

/** Everything but the institution: the institution view splits what is left into its own findings and the shared ones. */
export function withoutInstitution(f: Filters): Entry[] {
  const story = f.p ? mainStories().find((s) => s.def.id === f.p) : undefined
  return register().filter((r) => (!story || [...story.problems, ...story.fixed].includes(r.n)) && (!f.t || r.topic === f.t) && (!f.l || dutyFindings(f.l).includes(r.n)) && (!f.v || f.v === 'all' || levelOf(r) === f.v))
}

/** An institution's own findings (they belong to it alone) and those it shares with other sites. */
export function splitByInstitution(rows: Entry[], id: string): { own: Entry[]; shared: Entry[] } {
  const mine = new Set(findingsForAgency(id).map((x) => x.r.n))
  return { own: rows.filter((r) => mine.has(r.n)), shared: rows.filter((r) => !mine.has(r.n) && institutionsOf(r).includes(id)) }
}

export function matching(f: Filters): Entry[] {
  const rows = withoutInstitution(f)
  if (!f.i) return rows
  const { own, shared } = splitByInstitution(rows, f.i)
  return [...own, ...shared]
}
