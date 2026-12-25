// The usability score: tests that every measure in data/ux.json is fully written, scores each town's home pages from
// src/towns/<town>/usability.json (written by kit/usability.mjs), and with --page writes the wiki page that ranks them.
// The ranking stays in the wiki: no side-by-side comparison is public until all places are checked equally.
// Usage: npm run ux        (npm run matrix runs it too)
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'

const U = JSON.parse(readFileSync('data/ux.json', 'utf8'))
const errors = []
const pair = (v, where) => { if (!v?.mk?.trim() || !v?.en?.trim()) errors.push(`${where}: needs Macedonian and English text.`) }
for (const k of ['title', 'intro', 'scoring', 'notMeasured', 'limits']) pair(U[k], k)

const step = (v, good, part) => (v <= good ? 2 : v <= part ? 1 : 0)
/** One rule per measure: 2, 1, 0, or undefined when the page gave nothing to measure. */
const RULES = {
  fits: ({ phone }) => (phone ? (!phone.scrollsSideways ? 2 : phone.layoutWidth <= 395 ? 1 : 0) : undefined),
  menu: ({ phone }) => ({ 'opens with a button': 2, 'on screen': 2, 'could not be opened': 0 })[phone?.menu],
  targets: ({ phone }) => (phone?.tapTargets ? step(phone.smallTapTargets / phone.tapTargets, 0.05, 0.2) : undefined),
  text: ({ phone }) => (phone?.mainTextPx ? (phone.mainTextPx >= 16 ? 2 : phone.mainTextPx >= 14 ? 1 : 0) : undefined),
  speed: ({ load }) => (!load ? undefined : load.timedOut ? 0 : load.mainVisibleMs ? step(load.mainVisibleMs, 4000, 10000) : undefined),
  weight: ({ load }) => (load?.bytes ? step(load.bytes, 1_500_000, 3_000_000) : undefined),
  choices: ({ navigation }) => (navigation?.topLevelItems ? step(navigation.topLevelItems, 7, 10) : undefined),
  search: ({ navigation }) => (navigation ? (navigation.searchVisible ? 2 : navigation.searchOffered ? 1 : 0) : undefined),
}
for (const m of U.measures) {
  for (const k of ['name', 'principle', 'good', 'bad', 'why', 'limit']) pair(m[k], `${m.id}.${k}`)
  if (m.part) pair(m.part, `${m.id}.part`)
  if (!RULES[m.key]) errors.push(`${m.id}: no scoring rule for "${m.key}".`)
}

const towns = []
for (const slug of readdirSync('src/towns').sort()) {
  const file = `src/towns/${slug}/usability.json`
  if (!existsSync(file)) continue
  const data = JSON.parse(readFileSync(file, 'utf8'))
  const names = new Map(
    ['', '-schools']
      .flatMap((x) => (existsSync(`kit/sites/${slug}${x}.json`) ? JSON.parse(readFileSync(`kit/sites/${slug}${x}.json`, 'utf8')) : []))
      .map((s) => [s.id, s.name?.en ?? s.name]),
  )
  const rows = (data.proxies?.pages ?? []).filter((p) => p.kind === 'home' && p.version === 'today').map((p) => {
    const points = p.error ? [] : U.measures.map((m) => RULES[m.key]?.(p))
    const got = points.filter((x) => x !== undefined)
    const score = got.length >= U.minimum ? Math.round((100 * got.reduce((a, b) => a + b, 0)) / (2 * got.length)) : undefined
    return { name: names.get(p.site) ?? p.site, checked: p.checked, points, measured: got.length, score, error: p.error }
  })
  rows.sort((a, b) => (b.score ?? -1) - (a.score ?? -1) || a.name.localeCompare(b.name))
  rows.forEach((r, i) => { r.rank = r.score === undefined ? undefined : i && rows[i - 1].score === r.score ? rows[i - 1].rank : i + 1 })
  if (rows.length) towns.push({ slug, rows })
}
if (errors.length) { errors.forEach((e) => console.error(e)); console.error(`\n${errors.length} gap(s) in the usability score.`); process.exit(1) }

if (process.argv.includes('--page')) {
  const cell = (s) => String(s).replace(/\|/g, '/').replace(/\[/g, '(').replace(/\]/g, ')').replace(/\s+/g, ' ')
  const table = (head, body) => [`| ${head.join(' | ')} |`, `|${head.map(() => '---').join('|')}|`, ...body.map((r) => `| ${r.map(cell).join(' | ')} |`)].join('\n')
  const page = [
    '# Usability scores', '',
    `**Draft ${U.version}.** ${U.intro.en} Made from \`data/ux.json\` and each town’s measurements by \`npm run ux\`. **This ranking is not on the site.**`, '',
    U.scoring.en, '', U.limits.en, '',
    '## The measures', table(['No.', 'Measure', 'Principle', '2 points', '1 point', '0 points'], U.measures.map((m) => [m.id, m.name.en, m.principle.en, m.good.en, m.part?.en ?? '', m.bad.en])), '',
    ...towns.flatMap((t) => [
      `## ${t.slug[0].toUpperCase()}${t.slug.slice(1)}`,
      `Measured ${[...new Set(t.rows.map((r) => r.checked))].join(', ')}. Points per measure, 01 to 0${U.measures.length}; a dash means not measured.`, '',
      table(['Rank', 'Site', 'Score of 100', ...U.measures.map((m) => m.id.slice(3))], t.rows.map((r) => [r.rank ?? '', r.name, r.score ?? (r.error ? 'did not open' : `not scored (${r.measured} measured)`), ...U.measures.map((_, i) => r.points[i] ?? '-')])), '',
    ]),
    '## Not measured', U.notMeasured.en, '',
  ].join('\n')
  writeFileSync('docs/wiki/pages/99-usability.md', page)
}
for (const t of towns) console.log(`${t.slug}: ${t.rows.filter((r) => r.score !== undefined).length} of ${t.rows.length} home pages scored.`)
console.log(`check:ux ok: ${U.measures.length} measures complete.`)
