/**
 * The same problem in other places: findings that failed the same check (cards.json of each place), so the link is made by the data, not by hand.
 * scripts/area-facts.mjs writes the list; a build of one town gets none (scripts/site.mjs).
 */
/** slug, number, headline in Macedonian, headline in English */
export type Same = [slug: string, n: number, mk: string, en: string]

/** Words that almost every headline has (page, home, site, municipality, more), so sharing them says nothing. */
const COMMON = ['стран', 'почет', 'сајто', 'општи', 'повеќ']
const stems = (s: string) => new Set((s.toLowerCase().match(/\p{L}{3,}/gu) ?? []).map((w) => w.slice(0, 5)).filter((w) => !COMMON.includes(w)))

/** One finding from each other place. Where a place has several of the same check, the one whose headline shares the most words; then the lowest number. */
export function elsewhere(groups: Same[][], slug: string, n: number): Same[] {
  const group = groups.find((g) => g.some((x) => x[0] === slug && x[1] === n))
  if (!group) return []
  const mine = stems(group.find((x) => x[0] === slug && x[1] === n)![2])
  const near = (x: Same) => [...stems(x[2])].filter((w) => mine.has(w)).length
  const best = new Map<string, Same>()
  for (const x of group) {
    const now = best.get(x[0])
    if (x[0] !== slug && (!now || near(x) > near(now) || (near(x) === near(now) && x[1] < now[1]))) best.set(x[0], x)
  }
  return [...best.values()]
}
