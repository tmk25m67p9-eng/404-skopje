// What a place still lacks of what a complete place has.
// Usage: npm run parity <place> [<place> ...]   (the list and its reasons are in docs/unattended/PARITY.md)
// Reads only; changes nothing. Exit code 1 when something is missing.
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { withTowns } from '../scripts/towns.mjs'
import { compare, differs, undecided } from './importance.mjs'

const places = process.argv.slice(2)
if (!places.length) { console.error('Usage: npm run parity <place> [<place> ...]'); process.exit(2) }

const size = (v) => (Array.isArray(v) ? v.length : v && typeof v === 'object' ? Object.keys(v).length : v ? 1 : 0)
const files = (dir, re) => (existsSync(dir) ? readdirSync(dir).filter((f) => re.test(f)).length : 0)
const readJson = (f) => (existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : null)

// every finding of `need` has its entry in `have`
const covers = (need, have = {}, done = `${need.length} covered`) => {
  const missing = need.filter((n) => !have[n])
  return [need.length > 0 && missing.length === 0, missing.length ? `missing for ${missing.length}: ${head(missing)}` : done]
}
const rated = (c, test) => c.live.filter((n) => test(c.rating(n)))
function ratingRule(c) {
  const bad = c.rows.filter(differs), open = c.rows.filter(undecided).length
  for (const r of bad) console.log(`  F4 difference: finding ${r.n} shown ${r.shown}, ${r.exception ? `exception ${r.exLevel}` : `rule ${r.level}`} (${r.why})`)
  const agree = `all ${c.live.length - open} decided findings agree; ${open} not decided by the rule (see QUESTIONS)`
  return [c.live.length > 0 && bad.length === 0, bad.length ? `${bad.length} differ` : agree]
}

// Each item: id (as in PARITY.md), what to test. `test` returns [ok, detail].
// `all(n)` = every non-merged finding has an entry; `has` = the field is filled.
const ITEMS = [
  ['F1', 'Findings with permanent numbers', (c) => [c.ids.length > 0, `${c.ids.length} findings`]],
  ['F2', 'Certainty of every finding', (c) => cover(c, 'certainty')],
  ['F3', 'Topic and problem classification of every finding', (c) => cover(c, 'classification')],
  ['F4', 'Importance follows the rating rule (every listed finding’s shown level equals the rule’s, or is a listed exception)', ratingRule],
  ['F5', 'Issue card (kind, test, why it fails) for every finding', (c) => cover(c, 'checks')],
  ['F6', 'Re-check result with date for every finding', (c) => covers(c.live, c.T.recheck?.results, `${size(c.T.recheck?.results)} results`)],
  ['F7', 'Re-check summary and “what changed” history', (c) => [size(c.T.recheck) > 0 && size(c.T.changes) > 0, `recheck ${size(c.T.recheck)}, changes ${size(c.T.changes)}`]],
  ['F8', 'Plain explanation (headline) for the main problems and cards', (c) => [size(c.T.headlines) >= Math.ceil(0.5 * c.live.length) && size(c.T.storyFacts) > 0, `${size(c.T.headlines)} headlines, ${size(c.T.storyFacts)} story facts`]],
  ['F9', 'Severity text (headline, why, who) for every Substantial finding', (c) => covers(rated(c, (r) => r === 'substantial'), c.T.severity)],
  ['F10', '“What this does not mean” for every Substantial and Important finding', (c) => covers(rated(c, (r) => r !== 'small'), c.T.limits)],
  ['F11', 'Shortest fix for at least a fifth of the findings, the substantial ones first', (c) => { const n = size(c.T.fixes); return [n >= Math.ceil(0.2 * c.live.length), `${n} fixes for ${c.live.length} findings`] }],
  ['F12', 'Request texts for the Substantial findings', (c) => covers(rated(c, (r) => r === 'substantial'), c.T.asks)],
  ['F13', 'Institutions named for the findings', (c) => [size(c.T.institutions) > 0, `${size(c.T.institutions)} findings with institutions`]],
  ['F14', 'Context lines', (c) => [size(c.T.context) > 0, `${size(c.T.context)}`]],
  ['M1', 'Contracts with plain English, and the amendment search on the procurement portal', (c) => [size(c.T.contractsAll) > 0 && size(c.T.contracts?.own) > 0, `contracts ${size(c.T.contractsAll)}`]],
  ['M2', 'Budget with sourced total, areas and income', (c) => [!!c.T.budget?.total && size(c.T.budget?.areas) > 0 && size(c.T.budget?.income) > 0, `total ${c.T.budget?.total ?? 'none'}, areas ${size(c.T.budget?.areas)}`]],
  ['M3', 'Readable budget (text version of the scanned budget)', (c) => [!!c.T.readableBudget && existsSync(`public/towns/${c.slug}/documents/${c.T.readableBudget.doc}/pages.json`), c.T.readableBudget ? c.T.readableBudget.doc : 'none']],
  ['M4', 'Council: sessions page, gazette, decisions', (c) => [size(c.T.council?.decisions) > 0 && !!c.T.council?.gazette, `decisions ${size(c.T.council?.decisions)}`]],
  ['D1', 'Legal duties table with dates', (c) => [size(c.T.duties) >= 20 && size(c.T.dutyTopic) > 0, `${size(c.T.duties)} duties`]],
  ['D2', 'Documents list with topics', (c) => [size(c.T.documents) > 0 && size(c.T.docTopic) > 0, `${size(c.T.documents)} documents`]],
  ['D3', 'Late or not published documents', (c) => [size(c.T.callouts?.late) > 0 || !!c.T.callouts?.checked, `late ${size(c.T.callouts?.late)}`]],
  ['D4', 'What the municipality promised', (c) => [size(c.T.promises) > 0, `${size(c.T.promises)}`]],
  ['D5', 'Dead links and unreadable files (callouts)', (c) => [size(c.T.callouts?.broken) + size(c.T.callouts?.unreadable) > 0, `broken ${size(c.T.callouts?.broken)}, unreadable ${size(c.T.callouts?.unreadable)}`]],
  ['D6', 'Legibility results', (c) => [size(c.T.legibility?.items) > 0, `${size(c.T.legibility?.items)} items`]],
  ['S1', 'Schools with duties checked', (c) => [size(c.T.schools) > 0, `${size(c.T.schools)} schools`]],
  ['S2', 'Institutions and agencies list', (c) => [size(c.T.agencies) > 0, `${size(c.T.agencies)} agencies`]],
  ['T1', 'Home page content (problem cards and examples)', (c) => [size(c.T.home?.problem) > 0 && size(c.T.home?.examples) > 0, `problem ${size(c.T.home?.problem)}, examples ${size(c.T.home?.examples)}`]],
  ['T2', 'Tools: problem reporting with map boundary and bodies', (c) => [size(c.T.reporting?.bodies) > 0 && size(c.T.reporting?.boundary) > 0, `bodies ${size(c.T.reporting?.bodies)}`]],
  ['T3', 'Tools: paper trail, FOI starters, notes', (c) => [size(c.T.paperTrail) > 0 && size(c.T.foi?.starters) > 0 && size(c.T.notes) >= 6, `notes ${size(c.T.notes)}`]],
  ['T4', 'Statute link and note', (c) => [!!c.T.statute?.url, c.T.statute?.url ? 'yes' : 'none']],
  ['T5', 'Weekly update flag and corrections address', (c) => [!!c.T.weekly && !!c.T.corrections, `weekly ${!!c.T.weekly}`]],
  ['T6', 'Usability task file', (c) => [size(c.T.usability) > 0 && existsSync(`src/towns/${c.slug}/usability.json`), 'file']],
  ['T7', 'Checklist answers', (c) => [existsSync(`src/towns/${c.slug}/checklist.json`), 'file']],
  ['E1', 'Saved copies of cited pages, no pictures, with `noScreenshot` list kept', (c) => { const n = files(`public/towns/${c.slug}/evidence`, /\.(webp|jpg|png)$/); return [n >= Math.ceil(0.3 * c.live.length), `${n} copies of ${c.live.length} findings`] }],
  ['E2', 'Data downloads (findings and contracts, CSV and JSON)', (c) => { const d = `public/towns/${c.slug}/data`; const n = files(d, /\.(csv|json)$/); return [n >= 4, `${n} files`] }],
  ['E3', 'Certainty download', (c) => [existsSync(`public/towns/${c.slug}/data/${c.slug}-certainty.json`), 'file']],
  ['X1', 'No redesigned-website trace in the place’s files (must stay absent)', (c) => { const bad = ['redesign', 'Redesigned', 'redizajn'].filter((w) => c.text.includes(w)); return [bad.length === 0, bad.join(', ') || 'none'] }],
]

const head = (a) => a.slice(0, 8).join(', ') + (a.length > 8 ? ', …' : '')
function cover(c, field) {
  const v = c.T[field] ?? {}
  const miss = c.live.filter((n) => v[n] === undefined)
  return [c.live.length > 0 && miss.length === 0, miss.length ? `missing for ${miss.length} of ${c.live.length}: ${head(miss)}` : `${c.live.length} of ${c.live.length}`]
}

let failed = false
await withTowns(places, async ({ slug, TOWN, load }) => {
  const { numbered } = await load('/src/town/numbered.ts')
  const entries = numbered(TOWN.findings)
  const live = entries.filter((e) => !e.item.mergedInto).map((e) => e.n)
  const ids = entries.map((e) => e.n)
  // importance: 1 substantial, 2 important, 3 small (the town's priority table)
  const rating = (n) => ({ 1: 'substantial', 2: 'important' }[TOWN.priority?.[n]] ?? 'small')
  let text = ''
  try { text = JSON.stringify(TOWN.home ?? {}) + JSON.stringify(TOWN.notes ?? {}) } catch { /* ignore */ }
  let impRows = []
  try { impRows = compare(slug, TOWN, readJson(`src/towns/${slug}/cards.json`)?.findings ?? {}, live) } catch { /* no cards */ }
  const c = { slug, T: TOWN, live, ids, rating, text, rows: impRows }
  const rows = ITEMS.map(([id, label, test]) => { let r; try { r = test(c) } catch (e) { r = [false, `error: ${e.message}`] } return { id, label, ok: r[0], detail: r[1] } })
  {
    const lacking = rows.filter((r) => !r.ok)
    console.log(`\n${slug}: ${rows.length - lacking.length} of ${rows.length} items present${TOWN.reviewed === false ? ' (reviewed: false)' : ''}`)
    for (const r of rows) console.log(`  ${r.ok ? 'ok     ' : 'MISSING'} ${r.id.padEnd(4)} ${r.label}${r.detail ? ' — ' + r.detail : ''}`)
    if (lacking.length) failed = true
  }
})
process.exit(failed ? 1 : 0)
