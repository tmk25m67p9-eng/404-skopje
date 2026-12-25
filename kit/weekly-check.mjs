#!/usr/bin/env node
/**
 * The weekly check: opens the addresses behind the findings and notes what changed since the last run. It never edits a finding, recheck.ts or changes.ts.
 *
 *   npm run check:weekly                    asks every site, writes state.json and LATEST.md (about 8 minutes: what did not open is tried again after 5)
 *   npm run check:weekly -- --monday        no network: the list for the Monday run (add --since 2026-12-14 for flags older than this week's)
 *   npm run check:weekly -- --out <folder>  keeps its two files somewhere else (standard: docs/unattended/weekly, which is not in the public copy)
 *
 * The manners are those of kit/lib/polite.mjs. Files are asked for by their headers only. The procurement portal is asked once: the addresses there
 * are views inside one page. What is kept is answers, dates and fingerprints, never the text of a page. If nothing at all answers, the fault is
 * probably this computer's connection: nothing is saved, and the command fails.
 */
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs'
import { parseArgs } from 'node:util'
import { askRobotsAgain, politeFetch, robotsSeen } from './lib/polite.mjs'
import { PORTAL, addressesOf, compare, monday, readTexts, report, secondLook, toAsk, visit, visitAll } from './lib/weekly.mjs'

const { values: opt } = parseArgs({ options: { out: { type: 'string', default: 'docs/unattended/weekly' }, monday: { type: 'boolean' }, since: { type: 'string' } } })
const json = (f) => JSON.parse(readFileSync(f, 'utf8'))
const iso = (ms) => new Date(ms).toISOString().slice(0, 10)
const started = Date.now(), date = iso(started)
if (opt.since && !/^\d{4}-\d{2}-\d{2}$/.test(opt.since)) { console.error('--since needs a date such as 2026-12-14'); process.exit(1) }

const places = json('site.json').places.filter((p) => existsSync(`public/towns/${p}/data/${p}-findings.json`))
const files = places.map((p) => json(`public/towns/${p}/data/${p}-findings.json`))
const names = Object.fromEntries(places.map((p) => [p, json(`src/towns/${p}/card.json`).name.en]))
const cited = addressesOf(files)
const STATE = `${opt.out}/state.json`
const state = existsSync(STATE) ? json(STATE) : {} // a damaged file stops the run here: better than starting the counting again

if (opt.monday) {
  process.stdout.write(monday({ state, files, cited, names, date, since: opt.since ?? iso(started - 6 * 864e5) }))
  process.exit(0)
}

const tools = { get: politeFetch, seen: robotsSeen }
const urls = toAsk(cited)
console.log(`${Object.keys(cited).length} addresses in the findings, ${urls.length} to ask`)
const first = await visitAll(urls, { ...tools, say: console.log })
if (!Object.values(first.results).some((r) => r.kind === 'ok')) { console.error('No site answered: probably no connection here. Nothing was saved.'); process.exit(1) }
const pause = (n) => { console.log(`${n} did not open; trying them again in 5 minutes`); return new Promise((r) => setTimeout(r, 5 * 60e3)) }
const { results, sites, opened } = await secondLook(first, { ...tools, pause, again: askRobotsAgain })
if (opened) console.log(`${opened} opened the second time`)
const p = await visit(`https://${PORTAL}/PublicAccess/home.aspx`, tools)
console.log('reading new and changed pages a second time')
await readTexts(results, state, (u) => visit(u, tools))
const done = compare(state, { date, results, sites, portal: { up: p.kind === 'ok', detail: p.detail } })

mkdirSync(opt.out, { recursive: true })
const save = (f, s) => { writeFileSync(`${f}.new`, s); renameSync(`${f}.new`, f) }
const text = report({ ...done, before: state.date, cited, names, seconds: (Date.now() - started) / 1000 })
save(`${opt.out}/LATEST.md`, text)
save(STATE, JSON.stringify(done.state, null, 1) + '\n')
console.log(`\n${text}\nTook ${Math.round((Date.now() - started) / 1000)} seconds.`)
