// Importance by the written rule (data/matrix.json `ratings.rule`), compared with the level a place shows.
// Usage: node kit/importance.mjs <place> [...]   prints every finding whose shown level differs from the rule's.
// Also imported by kit/parity.mjs (item F4). Reads data only.
import { existsSync, readFileSync } from 'node:fs'
import { withTowns } from '../scripts/towns.mjs'
import { isMain } from './lib/main.mjs'

export const MATRIX = JSON.parse(readFileSync('data/matrix.json', 'utf8'))
const CHECK = Object.fromEntries(MATRIX.checks.map((c) => [c.id, c]))

/** Levels set by decision for a named finding or a kind of finding; they stay whatever the rule gives.
 *  [place, finding, level, decision]. Read by `kit/parity.mjs` F4 and by this tool. */
export const EXCEPTIONS = [
  ['karpos', 45, 2, 'Decision of 24 December 2026: only seven of ten schools are concerned, and the law also allows a notice board'],
]

// Rules page, “A public contract whose value changed” (11 Dec 2026): the amendment findings and the level of each come from the place's own list
for (const { slug, list } of amendmentLists())
  for (const a of list)
    EXCEPTIONS.push([slug, a.id, a.weight, 'Rules page: a contract whose value changed is rated Important; a corrected mistake is Small'])

function amendmentLists() {
  return JSON.parse(readFileSync('site.json', 'utf8')).places
    .map((slug) => ({ slug, file: `src/towns/${slug}/amendment-findings.json` }))
    .filter((p) => existsSync(p.file))
    .map((p) => ({ slug: p.slug, list: JSON.parse(readFileSync(p.file, 'utf8')) }))
}

/** The level the rule gives one finding card: 1, 2 or 3, or null when the rule does not decide it (reason in `why`). */
export function ruleLevel(card) {
  const ck = CHECK[card.check]
  if (!ck) return { level: null, why: `unknown check ${card.check}` }
  if (ck.rating === 'info' || card.outcome === 'record') return { level: 3, why: 'dated record: small' }
  if (![1, 2, 3].includes(ck.rating)) return { level: null, why: `check ${card.check} gives no level` }
  if (card.outcome === 'fail') return { level: ck.rating, why: `fail of ${card.check} (rating ${ck.rating})` }
  if (card.outcome === 'partly') return { level: Math.min(3, ck.rating + 1), why: `partly of ${card.check} (rating ${ck.rating})` }
  return { level: null, why: `outcome “${card.outcome}” is not decided as a failure` }
}

export function compare(slug, TOWN, cards, live) {
  const rows = []
  for (const n of live) {
    const card = cards[n]
    const shown = TOWN.priority?.[n] ?? 2
    if (!card) { rows.push({ n, shown, level: null, why: 'no card', exception: false }); continue }
    const r = ruleLevel(card)
    const ex = EXCEPTIONS.find((e) => e[0] === slug && e[1] === n)
    rows.push({ n, shown, level: r.level, why: r.why, check: card.check, outcome: card.outcome, exception: !!ex, exLevel: ex?.[2], exWhy: ex?.[3] })
  }
  return rows
}
export const differs = (r) => (r.exception ? r.shown !== r.exLevel : r.level !== null && r.shown !== r.level)
export const undecided = (r) => r.level === null && !r.exception

if (isMain(import.meta.url)) {
  const places = process.argv.slice(2)
  await withTowns(places, async ({ slug, TOWN, load }) => {
    const { numbered } = await load('/src/town/numbered.ts')
    const live = numbered(TOWN.findings).filter((e) => !e.item.mergedInto).map((e) => e.n)
    const cards = JSON.parse(readFileSync(`src/towns/${slug}/cards.json`, 'utf8')).findings
    const rows = compare(slug, TOWN, cards, live)
    const d = rows.filter(differs), u = rows.filter(undecided)
    console.log(`${slug}: ${live.length} findings, ${d.length} differ from the rule, ${u.length} not decided by it`)
    for (const r of d) console.log(`  DIFF ${r.n}: shown ${r.shown}, ${r.exception ? `exception ${r.exLevel}` : `rule ${r.level}`} (${r.why})`)
    for (const r of u) console.log(`  OPEN ${r.n}: shown ${r.shown}; ${r.why}`)
  })
}
