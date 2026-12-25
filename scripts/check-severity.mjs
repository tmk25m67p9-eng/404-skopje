// Fails when a substantial (priority 1) finding has no severity statement, so a serious problem can never be listed with a flat title.
// Usage: npm run check:severity   (also runs before every build; it looks at every town folder with data)
import { townsWithData, withTowns } from './towns.mjs'
let bad = 0
await withTowns(townsWithData(), ({ slug, TOWN }) => {
  const prio = TOWN.priority, sev = TOWN.severity ?? {}
  if (!prio) return
  for (const [n, w] of Object.entries(prio)) {
    if (w !== 1) continue
    const s = sev[n]
    const ok = s && s.headline?.mk && s.headline?.en && s.why?.mk && s.why?.en && s.who?.mk && s.who?.en
    if (!ok) { console.error(`${slug}: finding ${n} is rated substantial but has no complete severity statement (headline, why, who, in mk and en).`); bad++ }
  }
})
if (bad) { console.error(`\n${bad} problem(s). See src/towns/<town>/severity.ts.`); process.exit(1) }
console.log('check:severity ok: every substantial finding has a severity statement.')
