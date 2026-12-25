// Tests the matrix (data/matrix.json), in force since 19 December 2026: every check is complete, and every earlier finding, legal duty, school duty
// and checklist question has exactly the place data/matrix-seeds.json gives it. Writes the wiki pages that show the matrix.
// It is not part of the build yet, and no test yet stops a place being marked checked with answers missing. Also tests the card of every check and finding, and data/method.json.
// Usage: npm run check:matrix     test only
//        npm run matrix           test, and rewrite the wiki pages 93, 94 and 96 to 98
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { townsWithData, withTowns } from './towns.mjs'

const M = JSON.parse(readFileSync('data/matrix.json', 'utf8'))
const S = JSON.parse(readFileSync('data/matrix-seeds.json', 'utf8'))
const Q = JSON.parse(readFileSync('data/checklist.json', 'utf8'))
const errors = []
const X = JSON.parse(readFileSync('data/matrix-index2026.json', 'utf8'))
const by = new Map()
const NEED = ['id', 'v', 'area', 'ask', 'appliesTo', 'basis', 'level', 'method', 'sample', 'fail', 'evidence', 'rating', 'recheck']
for (const c of M.checks) {
  for (const k of NEED) if (c[k] === undefined || c[k] === '' || (Array.isArray(c[k]) && !c[k].length)) errors.push(`${c.id}: "${k}" is missing.`)
  if (by.has(c.id)) errors.push(`${c.id}: used twice.`)
  by.set(c.id, c)
  if (!M.basis[c.basis]) errors.push(`${c.id}: basis "${c.basis}" is not listed.`)
  for (const o of c.appliesTo) if (!M.organisations[o]) errors.push(`${c.id}: organisation "${o}" is not listed.`)
  if (!['script', 'hand', 'judgement'].includes(c.method)) errors.push(`${c.id}: unknown method.`)
  if (!M.ratings[c.rating]) errors.push(`${c.id}: unknown rating.`)
  for (const w of `${c.sample} ${c.fail}`.match(/\b[A-Z]{4,}\b/g) ?? []) if (!M.protocols[w] && !['DMARC', 'WCAG'].includes(w)) errors.push(`${c.id}: names the protocol ${w}, which is not written.`)
}
// Every check is written to the card standard (wiki page "The standard every issue must meet"): a missing field fails.
const BOTH = ['requirement', 'steps', 'why', 'who', 'importance', 'limits', 'passes']
const text = (v) => typeof v === 'string' && v.trim().length > 1
const both = (v, where) => {
  if (!v || !text(v.mk) || !text(v.en)) return errors.push(`${where}: needs Macedonian and English text.`)
  if (!/[\u0400-\u04FF]/.test(v.mk)) errors.push(`${where}: the Macedonian text has no Cyrillic letters.`)
  if (/[\u0400-\u04FF]/.test(v.en)) errors.push(`${where}: the English text has Cyrillic letters.`)
}
const rests = (b) => (b === 'WCAG' ? 'standard' : b === 'RULES' ? 'body-rule' : b === 'OWN' ? 'best-practice' : 'law')
for (const group of ['about', 'restsOn']) for (const [k, v] of Object.entries(M.labels?.[group] ?? {})) { both(v.name, `label ${k}`); both(v.means, `label ${k}`) }
for (const c of M.checks) {
  if (!M.labels?.about?.[c.about]) errors.push(`${c.id}: label "about" is missing or unknown.`)
  if (!M.labels?.restsOn?.[c.restsOn]) errors.push(`${c.id}: label "restsOn" is missing or unknown.`)
  if (c.restsOn !== rests(c.basis)) errors.push(`${c.id}: rests on "${c.restsOn}" but its basis ${c.basis} says "${rests(c.basis)}".`)
  const card = c.card ?? {}
  for (const k of BOTH) both(card[k], `${c.id}: card.${k}`)
  if (c.restsOn !== 'best-practice') both(card.beyond, `${c.id}: card.beyond (what here is our own rule)`)
  else if (card.beyond) both(card.beyond, `${c.id}: card.beyond`)
  if (card.ratingOpen) both(card.ratingOpen, `${c.id}: card.ratingOpen`)
  for (const k of ['ask', 'sample', 'fail', 'evidence', ...(c.partly ? ['partly'] : [])]) if (!text(card.mk?.[k])) errors.push(`${c.id}: card.mk.${k} is missing.`)
  for (const code of c.also ?? []) if (!M.requirements?.[code]) errors.push(`${c.id}: related source ${code} has no requirement entry.`)
  const req = M.requirements?.[c.basis]
  if (!req) errors.push(`${c.id}: no requirement entry for basis ${c.basis}.`)
  if (c.basis === 'WCAG' && !c.criteria?.length) errors.push(`${c.id}: names no success criterion.`)
  for (const x of c.criteria ?? []) if (!x.sc || !x.level || !x.url?.startsWith('https://')) errors.push(`${c.id}: a success criterion is incomplete.`)
}
for (const code of Object.keys(M.protocols)) { both(M.protocolNames?.[code], `protocol ${code}: name`); if (!text(M.mk?.protocols?.[code])) errors.push(`protocol ${code}: no Macedonian text.`) }
for (const k of ['organisations', 'outcomes', 'couldNotCheck', 'ratings']) for (const key of Object.keys(M[k])) if (!text(M.mk?.[k]?.[key])) errors.push(`mk.${k}.${key} is missing.`)
if (M.mk?.gate?.length !== M.gate.length) errors.push('mk.gate does not match gate.')
if (M.mk?.unread?.length !== M.unread.length) errors.push('mk.unread does not match unread.')
for (const [code, r] of Object.entries(M.requirements ?? {})) {
  both(r.name, `requirement ${code}: name`); both(r.copy, `requirement ${code}: copy`)
  if (!['read', 'recorded', 'own'].includes(r.state)) errors.push(`requirement ${code}: state must be read, recorded or own.`)
  if (r.state !== 'own') {
    both(r.article, `requirement ${code}: article`)
    if (!r.url?.startsWith('https://') || !/^\d{4}-\d\d-\d\d$/.test(r.readOn ?? ''))
      errors.push(`requirement ${code}: needs a link and the date it was read.`)
  }
}
const place = (kind, key, id) => { if (!by.has(id)) errors.push(`${kind} ${key}: check ${id} does not exist.`) }
// Ratings come from the definitions: every check names a ground, and its rating is that ground's level.
for (const c of M.checks.filter((c) => c.rating !== 'info')) {
  const g = M.ratingGrounds?.grounds?.[M.ratingGrounds.checks?.[c.id]]
  if (!g) errors.push(`${c.id}: no ground for its rating.`)
  else if (g.level !== c.rating) errors.push(`${c.id}: rated ${c.rating}, but its ground gives ${g.level}.`)
}
for (const [k, g] of Object.entries(M.ratingGrounds?.grounds ?? {})) both(g.text, `rating ground ${k}`)
const used = new Map(M.checks.map((c) => [c.id, { findings: 0, duties: 0 }]))
const changes = [], counts = [], cards = []
let method
const W = JSON.parse(readFileSync('data/method.json', 'utf8'))
// Every Macedonian and English pair of the Method page is complete, and its tools and examples name checks that exist.
const walk = (v, where) => {
  if (Array.isArray(v)) return v.forEach((x, i) => walk(x, `${where}[${i}]`))
  if (!v || typeof v !== 'object') return
  if ('mk' in v || 'en' in v) return both(v, `method.json ${where}`)
  for (const [k, x] of Object.entries(v)) if (!['expect', 'areas'].includes(k)) walk(x, `${where}.${k}`)
}
walk(W, '')
for (const x of W.tools) {
  if (!x.checks.length) errors.push(`method.json: the tool ${x.id} names no check.`)
  for (const id of x.checks) if (!by.has(id)) errors.push(`method.json: the tool ${x.id} names check ${id}, which does not exist.`)
}
for (const t of W.triage) if (!W.states[t.state]) errors.push(`method.json: unknown triage state ${t.state}.`)
for (const c of M.checks) if (!W.areas[c.area]) errors.push(`method.json: the area "${c.area}" has no Macedonian name.`)
for (const [k, id] of Object.entries(S.duties)) { place('duty', k, id); if (used.has(id)) used.get(id).duties++ }
for (const [k, id] of Object.entries(S.schoolDuties)) { place('school duty', k, id); if (used.has(id)) used.get(id).duties++ }
for (let i = 1; i <= X.total; i++) {
  const id = X.checks[i],
    why = X.leftOut[i]
  if (!id === !why) errors.push(`openness index ${i}: needs a check or a reason, one of the two.`)
  else if (id) place('openness index', i, id)
}
for (const q of Q.questions) { const ids = S.questions[q.id]; if (!ids?.length) errors.push(`checklist question ${q.id} has no check.`); else ids.forEach((id) => place('question', q.id, id)) }

await withTowns(townsWithData().filter((t) => S.findings[t]), async ({ slug, TOWN, load }) => {
  const { numbered } = await load('/src/town/numbered.ts')
  const all = numbered(TOWN.findings), items = new Map(all.map((e) => [e.n, e.item])), map = S.findings[slug]
  const title = (n) => (TOWN.severity?.[n]?.headline ?? TOWN.headlines?.[n] ?? items.get(n).what).en
  all.forEach(({ n }) => {
    const id = map[n]
    if (!id) return errors.push(`${slug} finding ${n} has no check.`)
    place(`${slug} finding`, n, id)
    const c = by.get(id); if (!c) return
    used.get(id).findings++
    const now = TOWN.priority?.[n] ?? 2, record = TOWN.classification?.[n]?.[1] === 'on-record' || c.rating === 'info'
    // biome-ignore lint/suspicious/noThenProperty: “then” is a column of this report, not a promise
    if (!record && now !== c.rating) changes.push({ town: TOWN.name.en, n, title: title(n), now, then: c.rating, id })
  })
  for (const n of Object.keys(map)) if (!items.has(Number(n))) errors.push(`${slug}: the seeds name finding ${n}, which does not exist.`)
  const duties = await load(`/src/towns/${slug}/duties.ts`).then((m) => m.DUTIES)
  for (const d of duties) if (!S.duties[d.id]) errors.push(`${slug}: legal duty ${d.id} has no check.`)
  const schools = await load(`/src/towns/${slug}/schools.ts`).then((m) => m.SCHOOL_DUTIES ?? []).catch(() => [])
  for (const d of schools) if (!S.schoolDuties[d.id]) errors.push(`${slug}: school duty ${d.id} has no check.`)
  counts.push({ name: TOWN.name.en, findings: items.size, duties: duties.length, schools: schools.length })

  // Every finding has a card: its check's card and what is particular to it, with nothing empty.
  const file = `src/towns/${slug}/cards.json`
  if (!existsSync(file)) return errors.push(`${slug}: ${file} is missing: every finding needs a card.`)
  const C = JSON.parse(readFileSync(file, 'utf8'))
  const { findingCard, gaps } = await load('/src/method/card.ts')
  if (C.matrix !== M.version) errors.push(`${slug}: the cards are written for matrix ${C.matrix}, not ${M.version}.`)
  for (const k of Object.keys(C.findings)) if (!items.has(Number(k))) errors.push(`${slug}: a card for finding ${k}, which does not exist.`)
  all.forEach(({ n }) => {
    const e = C.findings[n]
    if (!e) return errors.push(`${slug} finding ${n}: no card.`)
    if (e.check !== map[n]) errors.push(`${slug} finding ${n}: the card names ${e.check}, the seeds ${map[n]}.`)
    if (!['fail', 'partly', 'pass', 'record', 'open'].includes(e.outcome)) return errors.push(`${slug} finding ${n}: unknown outcome.`)
    both(e.misses, `${slug} finding ${n}: misses`); both(e.unsure, `${slug} finding ${n}: unsure`)
    if (e.local) {
      both(e.local, `${slug} finding ${n}: local`)
      if (!e.local.links?.length || e.local.links.some((l) => !l.url?.startsWith('https://') || !l.label?.mk || !l.label?.en))
        errors.push(`${slug} finding ${n}: the body’s own rule needs a link to the document.`)
    }
    if (e.proposed) for (const k of ['headline', 'why', 'note']) both(e.proposed[k], `${slug} finding ${n}: proposed.${k}`)
    const c = by.get(e.check)
    if (!c?.card) return
    if (e.outcome === 'partly' && !c.partly) errors.push(`${slug} finding ${n}: "partly", but ${c.id} has no partly rule.`)
    const card = findingCard(M, TOWN, n, e, C.findingsReviewedUpTo)
    for (const k of gaps(card)) errors.push(`${slug} finding ${n}: the card field "${k}" is empty.`)
    cards.push(card)
  })
  method ??= (await load('/src/method/page.ts')).methodPage(M, W)
  // The worked examples must still agree with the cards they describe.
  for (const x of W.examples.filter((x) => x.town === slug)) {
    const e = C.findings[x.n], w = x.expect, now = TOWN.priority?.[x.n] ?? 2
    if (
      !e ||
      e.check !== w.check ||
      e.outcome !== w.outcome ||
      (w.rating && now !== w.rating) ||
      (w.certainty && TOWN.certainty?.[x.n] !== w.certainty)
    )
      errors.push(`method.json: the example on ${slug} finding ${x.n} no longer matches its card.`)
  }
})
if (errors.length) { errors.forEach((e) => console.error(e)); console.error(`\n${errors.length} gap(s) in the matrix.`); process.exit(1) }

const cell = (s) => String(s).replace(/\|/g, '/').replace(/\[/g, '(').replace(/\]/g, ')').replace(/\s+/g, ' ')
const table = (head, rows) => [`| ${head.join(' | ')} |`, `|${head.map(() => '---').join('|')}|`, ...rows.map((r) => `| ${r.map(cell).join(' | ')} |`)].join('\n')
const RATE = { 1: 'Substantial', 2: 'Important', 3: 'Small', info: 'Record' }
const org = (c) => (c.appliesTo.length === 5 ? 'All' : c.appliesTo.map((o) => M.organisations[o].replace(/^(Its|Municipality’s) /, '')).join(', '))
const areas = [...new Set(M.checks.map((c) => c.area))]
const n = (f) => M.checks.filter(f).length
const fresh = M.checks.filter((c) => !used.get(c.id).findings && !used.get(c.id).duties)

const page = [
  '# The matrix', '',
  `**Version ${M.version}, ${M.status}.** ${M.note} Made from \`data/matrix.json\` by \`npm run matrix\`; change that file, not this page. ${M.checks.length} checks. ${M.city}`, '',
  table(['Measured', 'Count'], [['Checks', M.checks.length], ['Based on a law or a named standard', n((c) => c.level === 'law or named standard')], ['Our own standard', n((c) => c.level === 'own standard')], ['Records, never a fail', n((c) => c.level === 'record')], ['Done by script (to be written)', n((c) => c.method === 'script')], ['By hand', n((c) => c.method === 'hand')], ['By judgement', n((c) => c.method === 'judgement')], ['New: no earlier finding or duty behind them', fresh.length]]), '',
  '## Outcomes', table(['Outcome', 'When'], Object.entries(M.outcomes)), '',
  '## "Could not check" is allowed only for', table(['Reason', 'Meaning'], Object.entries(M.couldNotCheck)), '',
  '## Ratings', table(['Rating', 'Means'], [...Object.entries(M.ratings).filter(([k]) => k !== 'rule').map(([k, v]) => [RATE[k] ?? k, v]), ['Rule', M.ratings.rule]]), '',
  '## Gate', M.gate.map((g) => `- ${g}`).join('\n'), '',
  '## Rules of procedure', table(['Name', 'Rule'], Object.entries(M.protocols)), '',
  '## Which organisations', table(['Letter', 'Organisation'], Object.entries(M.organisations)), '',
  ...areas.flatMap((a) => [`## ${a}`, table(['Check', 'Question', 'Applies to', 'Fails when', 'What is read, and what is saved', 'Rating and basis'], M.checks.filter((c) => c.area === a).map((c) => [c.id, c.ask, org(c), c.fail + (c.partly ? ` Partly: ${c.partly}` : ''), `${c.sample}. Saved: ${c.evidence}. By ${c.method}, ${c.recheck === 'deadline' ? 'at each deadline' : c.recheck}.`, `${RATE[c.rating]}. ${M.basis[c.basis]}`])), '']),
  '## Beside the openness index (2026)', `${Object.keys(X.checks).length} of its ${X.total} indicators have a check here; ${Object.keys(X.leftOut).length} are left out, each with a reason. ${M.checks.filter((c) => !Object.values(X.checks).includes(c.id)).length} checks here have no counterpart there. ${X.source}`, '',
  table(['Check', 'Index indicators'], [...new Set(Object.values(X.checks))].sort().map((id) => [id, Object.entries(X.checks).filter(([, v]) => v === id).map(([k]) => k).join(', ')])), '',
  table(['Indicator left out', 'Why'], Object.entries(X.leftOut).map(([k, v]) => [k, v])), '',
  '## Borrowed from others', table(['Source', 'What was taken', 'How far it was read'], M.borrowed.map((b) => [`LINK ${b.from} ${b.url}`, b.taken, b.read])).replace(/LINK (.*?) (https:\/\/\S+) \|/g, '[$1]($2) |'), '',
  '## Not read yet', M.unread.map((u) => `- ${u}`).join('\n'), '',
].join('\n')

const moving = [
  '# Moving to the matrix', '',
  'Written before the matrix came into force on 19 December 2026. The rating table below compares each finding with its check’s full rating; a “partly” result takes one step lower, as the [finding cards](#cards) show. Made by `npm run matrix`.', '',
  '## Everything earlier has a place',
  table(['Town', 'Findings placed', 'Legal duties placed', 'School duties placed'], counts.map((c) => [c.name, c.findings, c.duties, c.schools])), '',
  'A place is not an answer: each town still has to answer every check by its sample and rule. Old findings were read with other samples and thresholds, so some may change or fall away.', '',
  '## Checks with nothing behind them yet', table(['Check', 'Question'], fresh.map((c) => [c.id, c.ask])), '',
  `## Ratings that would change (${changes.length})`,
  'Where the check’s rating differs from the finding’s rating today. This is the most it would change: many of these are single or partial cases that the check would answer “partly”, one step lower.', '',
  table(['Town', 'Finding', 'Check', 'Now', 'By the check'], changes.map((x) => [x.town, `${x.title} (${x.n})`, x.id, RATE[x.now], RATE[x.then]])), '',
].join('\n')

// The Method page, the same words as the preview on the site.
const link = (c, lang) => (c.href ? `[${cell(c.t[lang])}](${c.href.replace(/\(/g, '%28').replace(/\)/g, '%29')})` : cell(c[lang]))
const methodWiki = (lang) => [
  `# ${method.title[lang]}${lang === 'mk' ? ' (македонски)' : ''}`, '', method.status[lang], '',
  lang === 'mk' ? 'Изградено од `data/matrix.json` и `data/method.json` со `npm run matrix`; се менуваат тие датотеки.' : 'Made from `data/matrix.json` and `data/method.json` by `npm run matrix`; change those files, not this page.', '',
  ...method.sections.flatMap((s) => [`## ${s.title[lang]}`, ...s.blocks.map((b) => {
    if ('p' in b) return b.p[lang] + '\n'
    if ('list' in b) return b.list.map((x) => `- ${x[lang]}`).join('\n') + '\n'
    // a worked example links to the site, which the wiki cannot open
    if ('h' in b) return `### ${b.h[lang]}\n`
    return (
      [
        `| ${b.table.head.map((h) => cell(h[lang])).join(' | ')} |`,
        `|${b.table.head.map(() => '---').join('|')}|`,
        ...b.table.rows.map((r) => `| ${r.map((c) => link(c, lang)).join(' | ')} |`),
      ].join('\n') + '\n'
    )
  }), '']),
].join('\n')

// What the finding cards show.
const OUT = { fail: 'Fails', partly: 'Partly', pass: 'Passes', record: 'A record', open: 'Not yet decided' }
const towns = [...new Set(cards.map((c) => c.town))]
const name = (slug) => counts[townsWithData().filter((t) => S.findings[t]).indexOf(slug)].name
const row = (c) => [c.n, c.issue.en, c.id, RATE[c.rating.now], c.rating.byCheck && c.rating.byCheck !== c.rating.now ? RATE[c.rating.byCheck] : '', OUT[c.outcome]]
const cardsPage = [
  '# Finding cards', '',
  'Every finding as a card, made from its check and `src/towns/<town>/cards.json`. The full cards are in the [Method preview](#run). **Nothing on the public site changed, and no rating changed.** The card texts are not yet reviewed. Made by `npm run matrix`.', '',
  '## What the check decides today',
  table(['Town', 'Cards', ...Object.values(OUT)], towns.map((t) => { const x = cards.filter((c) => c.town === t); return [name(t), x.length, ...Object.keys(OUT).map((k) => x.filter((c) => c.outcome === k).length)] })), '',
  ...towns.flatMap((t) => {
    const x = cards.filter((c) => c.town === t)
    return [
      `## ${name(t)}: not yet decided by the check`, table(['Finding', 'Check', 'Rated now', 'Why not decided'], x.filter((c) => c.outcome === 'open').map((c) => [`${c.issue.en} (${c.n})`, c.id, RATE[c.rating.now], c.misses.en])), '',
      `## ${name(t)}: every card`, table(['No.', 'Issue', 'Check', 'Rated now', 'By the check, if different', 'Outcome'], x.map(row)), '',
    ]
  }),
  '## Proposed wording, not applied', table(['Town', 'Finding', 'Proposed headline', 'Proposed reason', 'Note'], cards.filter((c) => c.proposed).map((c) => [name(c.town), `${c.issue.en} (${c.n})`, c.proposed.headline.en, c.proposed.why.en, c.proposed.note.en])), '',
  '## The grounds of the ratings', M.ratingGrounds.rule.en, '',
  table(['Level', 'Ground', 'Checks'], Object.entries(M.ratingGrounds.grounds).map(([k, g]) => [RATE[g.level], g.text.en, Object.entries(M.ratingGrounds.checks).filter(([, x]) => x === k).map(([id]) => id).join(', ')])), '',
].join('\n')

if (process.argv.includes('--page')) {
  const pages = { '93-matrix': page, '94-matrix-moving': moving, '96-method': methodWiki('en'), '97-method-mk': methodWiki('mk'), '98-cards': cardsPage }
  for (const [file, text] of Object.entries(pages)) writeFileSync(`docs/wiki/pages/${file}.md`, text)
  console.log(`wrote ${Object.keys(pages).length} wiki pages`)
}
const up = changes.filter((c) => c.then < c.now).length
console.log(`openness index: ${Object.keys(X.checks).length} matched, ${Object.keys(X.leftOut).length} left out.`)
console.log(`${M.checks.length} checks; ${counts.map((c) => `${c.name} ${c.findings} findings placed`).join(', ')}; ${fresh.length} checks new; ${changes.length} ratings would change (${up} up, ${changes.length - up} down).`)
console.log(`check:matrix ok: ${M.checks.length} check cards and ${cards.length} finding cards complete; every finding, duty and question has a place.`)
