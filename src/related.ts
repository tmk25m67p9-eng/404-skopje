import { placeStories } from './stories'
import { register, type Entry } from './record'
import { standingAndFixed } from './fixed'
import { weightOf } from './priority'
import { agencies, institutionsFor } from './agencies'

type Ranked = { r: Entry; w: number }
const rank = (rows: Entry[]): Ranked[] => rows.map((r) => ({ r, w: weightOf(r.n, r.area, r.item.kind) })).sort((a, b) => a.w - b.w || a.r.n - b.r.n)

/** The institutions a finding belongs to (see agencies.ts). */
export const institutionsOf = (r: Entry) => institutionsFor(r.n, r.item.what.mk + ' ' + r.item.what.en)

/** Findings that belong to one body alone, most important first. A finding about "every site" belongs to the group, not to each body.
 *  A body marked `many` (a school among many) also lists the findings that name it beside others, but not those about all the schools. */
export const findingsForAgency = (id: string): Ranked[] => {
  const list = agencies(), a = list.find((x) => x.id === id), allSchools = list.filter((x) => x.group === 'schools').length
  return rank(register().filter((r) => { const i = institutionsOf(r); return a?.many ? i.includes(id) && (i.length === 1 || i.length < allSchools) : i.length === 1 && i[0] === id }))
}

/** How many findings belong to one body alone, by importance; the fixed ones are not counted. */
export const agencyCounts = (id: string) => {
  const f = standingAndFixed(findingsForAgency(id).map((x) => ({ ...x, n: x.r.n }))).standing
  return { all: f.length, w1: f.filter((x) => x.w === 1).length, w2: f.filter((x) => x.w === 2).length, w3: f.filter((x) => x.w === 3).length }
}

/** The filters of the findings page: main problem, topic, institution, importance (1, 2, 3, 'info'; 'all' is the whole list), duty of the accessibility law. */
export type Filters = { p?: string; t?: string; i?: string; v?: string; l?: string }

/** The address of a filtered view of the findings, so that every view can be shared. */
export const findingsHref = (f: Filters = {}) => {
  const q = (['p', 't', 'i', 'v', 'l'] as const).flatMap((k) => (f[k] ? [`${k}=${encodeURIComponent(f[k]!)}`] : [])).join('&')
  return q ? `#/naodi?${q}` : '#/naodi'
}

/** "Read next": up to three other findings of the same topic and, where possible, the same institution; never the finding itself. Chosen by the data, not by hand. */
export function readNext(r: Entry, limit = 3): Entry[] {
  const inst = institutionsOf(r)
  const main = placeStories().find((x) => !x.def.minor && [...x.problems, ...x.fixed].includes(r.n))
  const others = rank(register().filter((x) => x.n !== r.n))
  const story = main ? others.filter((x) => main.problems.includes(x.r.n)) : []
  const body = others.filter((x) => !story.includes(x) && institutionsOf(x.r).some((i) => inst.includes(i)))
  return [...story, ...body].slice(0, limit).map((x) => x.r)
}
