import type { Finding, Findings } from './types'

type Numbered = { n: number; item: Finding; group: Findings['groups'][number] }

/**
 * Every finding with its permanent number. The number is the finding's own `id`, so findings can be moved, inserted or
 * merged without any other finding changing its number (ratings, notes and links are all stored under that number).
 * A town whose findings carry no ids yet is numbered in the order listed, as before. A town may not mix the two.
 */
export function numbered(findings: Findings | undefined): Numbered[] {
  const all = (findings?.groups ?? []).flatMap((group) => group.items.map((item) => ({ item, group })))
  const withId = all.filter((e) => e.item.id !== undefined).length
  if (withId && withId !== all.length) throw new Error(`findings: ${all.length - withId} of ${all.length} have no id`)
  const out = all.map((e, i) => ({ n: e.item.id ?? i + 1, ...e }))
  const seen = new Set<number>()
  for (const { n } of out) {
    if (!Number.isInteger(n) || n < 1 || seen.has(n)) throw new Error(`findings: id ${n} is used twice or is not a positive whole number`)
    seen.add(n)
  }
  return out
}
