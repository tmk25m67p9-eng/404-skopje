// Guards the label rules (docs/IA-REDESIGN.md 5.4) in every town folder with data. Fails the build when:
//  - a finding has no topic or no kind of problem, or one that is not in the closed lists (src/taxonomy.ts);
//  - the classification names a finding that does not exist;
//  - a legal duty or a readable document has no topic;
//  - a finding has neither a severity statement nor a hand-written headline (cards must never split the text automatically).
// A town written by `npm run new-town` has no findings yet, so there is nothing to check.
import { townsWithData, withTowns } from './towns.mjs'
let bad = 0, total = 0
await withTowns(townsWithData(), async ({ slug, TOWN: T, load }) => {
  const tax = await load('/src/taxonomy.ts')
  // the register is read from the findings directly, so it is always the open town's
  const { numbered } = await load('/src/town/numbered.ts')
  const rows = numbered(T.findings).map((e) => e.n)
  const topics = new Set(tax.TOPICS.map((t) => t.id)), problems = new Set(tax.PROBLEMS.map((p) => p.id))
  const fail = (m) => { console.error(`${slug}: ${m}`); bad++ }
  total += rows.length
  for (const n of rows) {
    const c = T.classification?.[n]
    if (!c) { fail(`finding ${n}: no classification`); continue }
    if (!topics.has(c[0])) fail(`finding ${n}: topic "${c[0]}" is not in the closed list`)
    if (!T.severity?.[n] && !T.headlines?.[n]) fail(`finding ${n}: no headline (add it to headlines.ts)`)
    if (!problems.has(c[1])) fail(`finding ${n}: kind of problem "${c[1]}" is not in the closed list`)
  }
  for (const n of Object.keys(T.classification ?? {})) if (!rows.includes(Number(n))) fail(`classification names finding ${n}, which does not exist`)
  for (const d of T.duties ?? []) if (!topics.has(T.dutyTopic?.[d.id])) fail(`duty ${d.id}: no topic`)
  for (const d of T.documents ?? []) if (!topics.has(T.docTopic?.[d.slug])) fail(`document ${d.slug}: no topic`)
})
if (bad) { console.error(`\n${bad} label-rule problem(s).`); process.exit(1) }
console.log(`check:ia ok: ${total} findings, each with one topic and one kind of problem from the closed lists`)
