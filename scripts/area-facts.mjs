// What the home page of the list of places says about all places together: totals, the findings a visitor can
// try, the problems that repeat, and the outline map. Everything is read from the places' own data, so the page cannot drift from the findings.
// Writes src/areaFacts.json. Run by scripts/export-data.mjs (before every build), or by hand: node scripts/area-facts.mjs
//
// Rules it keeps: totals and examples only, never one place beside another by how much was found; a finding marked
// fixed by a re-check is left out; "found in N places" is a floor, not a comparison.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { homeExamples, standing } from './home-examples.mjs'
import { withTowns } from './towns.mjs'

const root = new URL('..', import.meta.url)
const read = (p) => readFileSync(new URL(p, root), 'utf8')
const json = (p) => JSON.parse(read(p))
const has = (p) => existsSync(new URL(p, root))

const site = json('site.json')
const places = site.places.filter((s) => has(`src/towns/${s}/card.json`) && json(`src/towns/${s}/card.json`).checked && has(`public/towns/${s}/data/${s}-findings.json`))

// The latest re-check of every finding, and what the history says is fixed (src/fixed.ts, as on the places' own pages), read from the places' data itself, however the file is written.
const state = new Map()
if (places.length) await withTowns(places, async ({ slug, TOWN, load }) => {
  for (const [n, r] of Object.entries(TOWN.recheck?.results ?? {})) state.set(`${slug}/${n}`, r.state)
  for (const x of (await load('/src/fixed.ts')).repairs(TOWN.changes)) if (x.status === 'fixed' || x.status === 'partly') state.set(`${slug}/${x.finding}`, x.status)
})
const all = places.flatMap((slug) => json(`public/towns/${slug}/data/${slug}-findings.json`).findings.filter((f) => state.get(`${slug}/${f.number}`) !== 'fixed').map((f) => ({ ...f, slug })))
const byKey = new Map(all.map((f) => [`${f.slug}/${f.number}`, f]))

const examples = homeExamples()
const patterns = Object.entries(examples.patterns).map(([id, keys]) => {
  const found = keys.map((k) => byKey.get(k)).filter(Boolean)
  return { id, count: new Set(found.map((f) => f.slug)).size }
}).filter((p) => p.count > 1)

// What a visitor can try on the home page, and the finding each one stands on: the first in its list that still stands.
const stateOf = (k) => (byKey.has(k) ? state.get(k) ?? 'not' : undefined)
const left = Object.entries(examples.tries).map(([id, keys]) => [id, standing(id === 'budget' ? keys.filter((k) => has(`src/towns/${k.split('/')[0]}/budget-line.ts`)) : keys, stateOf)])
const tries = Object.fromEntries(left.filter(([, keys]) => keys.length).map(([id, [k]]) => { const f = byKey.get(k); return [id, { slug: f.slug, n: f.number }] }))

// The accessibility law over all places: for each duty in the places' law.json, the findings that still stand, and where none was found in what
// was tested. Every other place has no recorded result. In the words the findings already have.
const laws = new Map(places.filter((s) => has(`src/towns/${s}/law.json`)).map((s) => [s, json(`src/towns/${s}/law.json`).rows]))
const access = Object.fromEntries([...new Set([...laws.values()].flatMap(Object.keys))].map((duty) => {
  const found = [...laws].map(([slug, rows]) => ({ slug, findings: (rows[duty]?.found ?? []).map((n) => byKey.get(`${slug}/${n}`)).filter(Boolean).map((f) => ({ n: f.number, title: { mk: f.headline_mk || f.finding_mk, en: f.headline_en || f.finding_en } })) }))
  return [duty, { found: found.filter((x) => x.findings.length), none: [...laws].filter(([, rows]) => rows[duty]?.none).map(([slug]) => slug) }]
}))

// marked as terminated by the portal; the downloads do not carry the mark, so it is read from the place's own file
const ended = places.flatMap((s) => (has(`src/towns/${s}/contracts.json`) ? json(`src/towns/${s}/contracts.json`).contracts.filter((c) => c.terminated) : []))
const contracts = places.flatMap((s) => (has(`public/towns/${s}/data/${s}-contracts.json`) ? json(`public/towns/${s}/data/${s}-contracts.json`).contracts : []))

// What is saved for each finding (public/towns/<town>/evidence/index.json): the Method page gives these numbers as they are.
const saved = new Map(places.map((s) => [s, has(`public/towns/${s}/evidence/index.json`) ? json(`public/towns/${s}/evidence/index.json`).findings : {}]))
const kinds = all.map((f) => { const e = saved.get(f.slug)[f.number]; return !e ? 'none' : e.screenshot && has(`public/towns/${f.slug}/evidence/${e.screenshot}`) ? 'picture' : 'record' })
const evidence = { total: all.length, ...Object.fromEntries(['picture', 'record', 'none'].map((k) => [k, kinds.filter((x) => x === k).length])) }

// The outline map. Longitude is narrowed for this latitude, so that shapes are not stretched.
const K = Math.cos((42 * Math.PI) / 180)
const rings = (slug) => { const g = json(`src/towns/${slug}/boundary.json`).features[0].geometry; return g.type === 'Polygon' ? [g.coordinates[0]] : g.coordinates.map((p) => p[0]) }
// the outline behind the places is that of the place listed first (here the City); without one, the places themselves
const outlined = site.places.filter((s) => s !== site.first && has(`src/towns/${s}/boundary.json`))
const behind = site.first && has(`src/towns/${site.first}/boundary.json`) ? rings(site.first) : outlined.flatMap(rings)
const whole = behind.length ? behind.flat() : [[0, 0], [1, 1]]
const xs = whole.map((p) => p[0] * K), ys = whole.map((p) => -p[1])
const x0 = Math.min(...xs), y0 = Math.min(...ys), scale = 1000 / (Math.max(...xs) - x0)
const pt = ([lon, lat]) => [Math.round((lon * K - x0) * scale), Math.round((-lat - y0) * scale)]
const path = (rs) => rs.map((r) => `M${r.map((p) => pt(p).join(' ')).join('L')}Z`).join('')
const centre = (rs) => { // area centroid of the largest ring
  let best = { a: 0, x: 0, y: 0 }
  for (const r of rs) {
    const q = r.map(pt); let a = 0, x = 0, y = 0
    for (let i = 0, j = q.length - 1; i < q.length; j = i++) { const c = q[j][0] * q[i][1] - q[i][0] * q[j][1]; a += c; x += (q[j][0] + q[i][0]) * c; y += (q[j][1] + q[i][1]) * c }
    if (Math.abs(a) > Math.abs(best.a)) best = { a, x: x / (3 * a), y: y / (3 * a) }
  }
  return [Math.round(best.x), Math.round(best.y)]
}
const map = behind.length === 0 ? null : {
  width: 1000, height: Math.round((Math.max(...ys) - y0) * scale), outline: path(behind),
  shapes: outlined.map((slug) => { const [x, y] = centre(rings(slug)), [dx, dy] = examples.labels[slug] ?? [0, 0]; return { slug, d: path(rings(slug)), x: x + dx, y: y + dy } }),
}

const facts = {
  list: site.places, // scripts/site.mjs uses these totals only for the same list
  checked: places.length, places: site.places.length,
  findings: all.length, substantial: all.filter((f) => f.importance === 'substantial').length,
  contracts: { n: contracts.length, mkd: Math.round(contracts.reduce((a, c) => a + (c.value_mkd || 0), 0)), ended: { n: ended.length, mkd: Math.round(ended.reduce((a, c) => a + (c.value || 0), 0)) } },
  evidence, tries, access, patterns, map,
}
writeFileSync(new URL('src/areaFacts.json', root), `${JSON.stringify(facts)}\n`)

// The same problem in several places (src/elsewhere.ts): standing findings that failed the same check, for the end of a finding's page.
// Left out: CON-03, where every finding is a different mistake; what a check only records; and of the contracts (MON-06) all but the changed ones.
const same = new Map()
for (const slug of places) {
  if (!has(`src/towns/${slug}/cards.json`)) continue
  const cards = json(`src/towns/${slug}/cards.json`).findings
  const changed = new Set(has(`src/towns/${slug}/amendment-findings.json`) ? json(`src/towns/${slug}/amendment-findings.json`).map((x) => x.id) : [])
  for (const [n, { check, outcome }] of Object.entries(cards)) {
    const f = byKey.get(`${slug}/${n}`)
    if (!f || !check || check === 'CON-03' || !['fail', 'partly', 'open'].includes(outcome) || (check === 'MON-06' && !changed.has(f.number))) continue
    same.set(check, [...(same.get(check) ?? []), [slug, f.number, f.headline_mk || f.finding_mk, f.headline_en || f.finding_en]])
  }
}
const groups = [...same.values()].filter((g) => new Set(g.map((x) => x[0])).size > 1)
writeFileSync(new URL('src/sameProblem.json', root), `${JSON.stringify({ list: site.places, groups })}\n`)
console.log(`wrote src/areaFacts.json (${facts.findings} findings from ${facts.checked} places, ${facts.contracts.n} contracts)`)
if (tries.budget) {
  const [shown, ...backups] = left.find(([id]) => id === 'budget')[1]
  console.log(`first card of the home page: ${shown}; backups: ${backups.join(', ') || 'none'}`)
  if (backups.length < 2) console.warn('The first card of the home page is running out of backups: add one to `budget` in the examples.json of the place listed first.')
}
