// The like-for-like gate: every checked town that the site lists, or that has a checklist, answers every question in
// data/checklist.json, and every substantial finding belongs to a question (or is listed there as excluded, with the reason). So a serious problem found in one town becomes
// a question the others must answer too. A draft town (reviewed: false) only gets warnings.
// Also writes the wiki page that shows the answers side by side (docs/wiki/pages/9-checklist.md); that page is never on the site.
// Usage: npm run check:checklist            check, and say if the wiki page is out of date
//        npm run checklist                  check, and rewrite the wiki page
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { listedWithData, townsWithData, withTowns } from './towns.mjs'

const PAGE = 'docs/wiki/pages/9-checklist.md'
const RATING = { 1: 'substantial', 2: 'important', 3: 'small' }
const ANSWERS = { problem: 'Problem', fine: 'No problem', unchecked: 'Not checked', na: 'Does not apply' }
const list = JSON.parse(readFileSync('data/checklist.json', 'utf8'))
const ids = new Set(list.questions.map((q) => q.id))
const errors = [], towns = []
// every place this site lists must answer; any other town with a checklist is held to it too
const listed = new Set(listedWithData())
const held = townsWithData().filter((s) => listed.has(s) || existsSync(`src/towns/${s}/checklist.json`))

await withTowns(held, async ({ slug, TOWN, load }) => {
  const draft = TOWN.reviewed === false
  const say = (text) => { if (draft) console.warn(`Draft ${slug}: ${text}`); else errors.push(`${slug}: ${text}`) }
  const file = `src/towns/${slug}/checklist.json`
  if (!existsSync(file)) return say(`no ${file}. Answer every question in data/checklist.json there.`)
  const answers = JSON.parse(readFileSync(file, 'utf8'))
  const { numbered } = await load('/src/town/numbered.ts')
  const findings = new Map(numbered(TOWN.findings).map((e) => [e.n, e.item]))
  const duties = await load(`/src/towns/${slug}/duties.ts`).then((m) => JSON.stringify(m)).catch(() => '')
  const weight = (n) => TOWN.priority?.[n] ?? 2
  const used = new Set(), differ = [], reasoned = []

  for (const q of list.questions) {
    const a = answers[q.id]
    if (!a || !ANSWERS[a.answer]) { say(`"${q.id}" has no answer (problem, fine, unchecked or na).`); continue }
    const f = a.findings ?? []
    for (const n of f) { if (!findings.has(n)) say(`"${q.id}" names finding ${n}, which does not exist.`); used.add(n) }
    if (a.duty && !duties.includes(`"id":"${a.duty}"`)) say(`"${q.id}" names the legal duty "${a.duty}", which is not in duties.ts.`)
    // "held": a problem not yet decided how to describe; nothing about it is written down
    if (a.answer === 'problem' && !f.length && !a.duty && !a.held) say(`"${q.id}" says problem but names no finding or legal duty.`)
    if (a.answer === 'fine' && !f.length && !(a.note && a.date)) say(`"${q.id}" says no problem: name the finding, or give a note with its source and a date.`)
    if ((a.answer === 'unchecked' || a.answer === 'na') && !a.note) say(`"${q.id}" is ${ANSWERS[a.answer].toLowerCase()}: say why in a note.`)
    if (a.answer === 'problem' && f.length) {
      const strongest = Math.min(...f.map(weight))
      if (strongest !== q.weight) (a.ratingWhy ? reasoned : differ).push({ q, f, strongest, why: a.ratingWhy })
    }
  }
  for (const id of Object.keys(answers)) if (!ids.has(id)) say(`answers "${id}", which is not a question in data/checklist.json.`)
  const excluded = list.excluded?.[slug] ?? {}
  findings.forEach((_, n) => {
    if (weight(n) === 1 && !used.has(n) && !excluded[n])
      say(`substantial finding ${n} belongs to no question. Name it in an answer, add a question, or exclude it with a reason.`)
  })

  const title = (n) => (TOWN.severity?.[n]?.headline ?? TOWN.headlines?.[n] ?? findings.get(n).what).en
  towns.push({ slug, name: TOWN.name.en, draft, answers, differ, reasoned, title })
})

const cell = (s) => String(s).replace(/\|/g, '/').replace(/\[/g, '(').replace(/\]/g, ')').replace(/\s+/g, ' ')
const short = (s) => (s.length <= 90 ? s : s.slice(0, 90).replace(/\s+\S*$/, '') + '…')
const answerCell = (t, q) => {
  const a = t.answers[q.id]
  if (!a) return '**No answer**'
  const word = a.answer === 'problem' ? '**Problem**' : ANSWERS[a.answer]
  const bits = (a.findings ?? []).map((n) => `${short(t.title(n))} (${n})`)
  const why = a.held ? `Held back. ${a.held}` : a.note ?? ''
  return cell([word, [...bits, why].filter(Boolean).join('; ')].filter(Boolean).join(': '))
}
const count = (t, k) => list.questions.filter((q) => t.answers[q.id]?.answer === k).length
const table = (head, rows) => [`| ${head.join(' | ')} |`, `|${head.map(() => '---').join('|')}|`, ...rows.map((r) => `| ${r.join(' | ')} |`)].join('\n')

const topics = [...new Set(list.questions.map((q) => q.topic))]
const page = [
  '# Like-for-like checklist',
  '',
  `The same ${list.questions.length} questions for every municipality. Made from \`data/checklist.json\` and each town's answers by \`npm run checklist\`; change those files, not this page. It is not on the site: no side-by-side counts are published until all places are checked equally.`,
  '',
  '## Where each town stands',
  table(['Town', 'Problem', 'No problem', 'Not checked', 'Does not apply', 'Rated differently from the default'],
    towns.map((t) => [t.name + (t.draft ? ' (draft)' : ''), count(t, 'problem'), count(t, 'fine'), count(t, 'unchecked'), count(t, 'na'), t.differ.length])),
  '',
  ...topics.flatMap((topic) => [`## ${topic}`, table(['Question (default rating)', ...towns.map((t) => t.name)],
    list.questions.filter((q) => q.topic === topic).map((q) => [cell(`${q.ask} (${RATING[q.weight]})`), ...towns.map((t) => answerCell(t, q))])), '']),
  '## Ratings that differ from the default',
  `The default ratings are ${list.ratingsStatus === 'proposed' ? 'proposed, not decided' : 'agreed'}. No finding's rating was changed to match them.`,
  '',
  table(['Town', 'Question', 'Default', 'Rated now', 'Findings'],
    towns.flatMap((t) => t.differ.map((d) => [t.name, cell(d.q.ask), RATING[d.q.weight], RATING[d.strongest], cell(d.f.map((n) => `${short(t.title(n))} (${n})`).join('; '))]))),
  '',
  '## Rated differently, with a reason given',
  table(['Town', 'Question', 'Rated', 'Why'], towns.flatMap((t) => t.reasoned.map((d) => [t.name, cell(d.q.ask), RATING[d.strongest], cell(d.why)]))),
  '',
  '## What counts as a problem',
  table(['Question', 'Problem when'], list.questions.map((q) => [cell(q.ask), cell(q.problem)])),
  '',
  '## Left out, with the reason',
  table(['Town', 'Finding', 'Why it is not a question'], towns.flatMap((t) => Object.entries(list.excluded?.[t.slug] ?? {}).map(([n, why]) => [t.name, cell(`${short(t.title(Number(n)))} (${n})`), cell(why)]))),
  '',
  '## How to use it',
  '- A new municipality answers every question in its own `checklist.json` before it is marked checked; the build stops otherwise.',
  '- A new substantial finding must belong to a question. If none fits, add one; the check then asks every checked town to answer it.',
  '- "Problem" and "No problem" rest on a finding, a legal duty row, or a note with its source and date. "Not checked" says why.',
  '',
].join('\n')

if (errors.length) { for (const e of errors) console.error(e); console.error(`\n${errors.length} gap(s) in the like-for-like checklist (data/checklist.json).`); process.exit(1) }
if (process.argv.includes('--page')) {
  writeFileSync(PAGE, page); console.log(`wrote ${PAGE}`)
  for (const t of towns) console.log(`${t.slug}: ${count(t, 'problem')} problem, ${count(t, 'fine')} no problem, ${count(t, 'unchecked')} not checked, ${count(t, 'na')} does not apply; ${t.differ.length} rated differently from the default.`)
} else if (existsSync(PAGE) && readFileSync(PAGE, 'utf8') !== page) console.log(`${PAGE} is older than the data: npm run checklist writes it anew.`)
console.log('check:checklist ok: every checked town answers every question, and every substantial finding belongs to one.')
