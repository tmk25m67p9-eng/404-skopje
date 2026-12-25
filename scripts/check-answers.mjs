// A town answered with the matrix (src/towns/<town>/answers.json): every check has an outcome for every kind of organisation it applies to,
// every fail and partly names a finding whose card is under the same check, and every finding under a check is named by its answers.
// With --page writes the wiki page of the answers. Usage: node scripts/check-answers.mjs [--page]
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'

const M = JSON.parse(readFileSync('data/matrix.json', 'utf8'))
const WORD = {
  pass: 'Passes',
  partly: 'Partly',
  fail: 'Fails',
  record: 'A record',
  open: 'Not decided',
  'could-not-check': 'Could not check',
  'not-applicable': 'Does not apply',
  held: 'Held back',
  'not-tried': 'Not tried',
}
const ORG = { M: 'Municipality', W: 'Other sites', S: 'Schools', K: 'Kindergartens', C: 'Companies' }
const errors = [], pages = []
for (const slug of readdirSync('src/towns').sort()) {
  const file = `src/towns/${slug}/answers.json`
  if (!existsSync(file)) continue
  const A = JSON.parse(readFileSync(file, 'utf8'))
  const cards = JSON.parse(readFileSync(`src/towns/${slug}/cards.json`, 'utf8')).findings
  if (A.matrix !== M.version) errors.push(`${slug}: the answers are for matrix ${A.matrix}, not ${M.version}.`)
  const named = new Set(), tally = Object.fromEntries(Object.keys(WORD).map((k) => [k, 0]))
  let open = 0
  for (const c of M.checks) {
    const a = A.answers[c.id]
    if (!a) { errors.push(`${slug}: ${c.id} has no answer.`); continue }
    for (const o of c.appliesTo) {
      const v = a.outcomes[o]
      if (!v || !WORD[v[0]]) { errors.push(`${slug} ${c.id}: no outcome for ${ORG[o]}.`); continue }
      tally[v[0]]++
      for (const n of v[1] ?? []) { named.add(n); if (cards[n]?.check !== c.id) errors.push(`${slug} ${c.id}: finding ${n} belongs to ${cards[n]?.check ?? 'no check'}.`) }
      if (['fail', 'partly'].includes(v[0]) && !v[1]?.length) errors.push(`${slug} ${c.id} (${ORG[o]}): ${v[0]} without a finding.`)
    }
    if (c.appliesTo.some((o) => ['not-tried', 'open', 'could-not-check'].includes(a.outcomes[o]?.[0]))) open++
  }
  for (const [n, e] of Object.entries(cards)) if (!named.has(Number(n))) errors.push(`${slug}: finding ${n} (${e.check}) is in no answer.`)
  const none = M.checks.filter((c) => c.appliesTo.every((o) => A.answers[c.id]?.outcomes[o]?.[0] === 'not-tried')).length
  const cell = (s) => String(s ?? '').replace(/\|/g, '/').replace(/\s+/g, ' ')
  const table = (head, rows) => [`| ${head.join(' | ')} |`, `|${head.map(() => '---').join('|')}|`, ...rows.map((r) => `| ${r.map(cell).join(' | ')} |`)].join('\n')
  const name = JSON.parse(readFileSync(`src/towns/${slug}/card.json`, 'utf8')).name.en
  pages.push([`# ${name}: answers to the matrix`, '', `Checked ${A.checked}, matrix ${A.matrix}. **Not reviewed.** Made from \`${file}\` by \`npm run matrix\`; change that file, not this page. Numbers are finding numbers.`, '',
    table(['Measured', 'Count'], [['Checks', M.checks.length], ['Checks not tried for any organisation', none], ['Checks with at least one answer still missing or undecided', open], ...Object.entries(tally).map(([k, v]) => [`Answers: ${WORD[k]}`, v])]), '',
    ...[...new Set(M.checks.map((c) => c.area))].flatMap((area) => [`## ${area}`, table(['Check', 'Question', ...Object.values(ORG), 'Note'],
      M.checks.filter((c) => c.area === area).map((c) => [c.id, c.ask, ...Object.keys(ORG).map((o) => { const v = A.answers[c.id]?.outcomes[o]; return c.appliesTo.includes(o) && v ? WORD[v[0]] + (v[1] ? ` (${v[1].join(', ')})` : '') : '' }), A.answers[c.id]?.note ?? ''])), ''])].join('\n'))
  console.log(`${slug}: ${M.checks.length} checks, ${none} not tried at all, ${open} with an answer missing or undecided.`)
}
if (errors.length) { errors.forEach((e) => console.error(e)); console.error(`\n${errors.length} gap(s) in the answers.`); process.exit(1) }
if (process.argv.includes('--page') && pages.length) writeFileSync('docs/wiki/pages/92-centar-answers.md', pages.join('\n') + '\n')
console.log('check:answers ok')
