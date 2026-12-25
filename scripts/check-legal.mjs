// Every article reference ("чл. 7", "Art. 7") in the site's text must be attributable to a law in src/laws.tsx (or to the town's own
// statute, named in its data), so that <Legal> can link it to the exact page of the source. Fails the build otherwise.
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { openSource, townsWithData, withTowns } from './towns.mjs'
const walk = (d, skip) =>
  readdirSync(d).flatMap((f) => {
    const p = join(d, f)
    if (p === skip) return []
    return statSync(p).isDirectory() ? walk(p, skip) : /\.(tsx?|json)$/.test(p) && !p.endsWith('laws.tsx') ? [p] : []
  })
let bad = 0, total = 0
// The finding cards are not drawn through <Legal>: each card shows its own linked sources. So an article named in
// cards.json must be one of those sources (data/matrix.json), or sit beside links to the body's own statute or rules.
const M = JSON.parse(readFileSync('data/matrix.json', 'utf8'))
const checkCards = (f) => {
  for (const [n, e] of Object.entries(JSON.parse(readFileSync(f, 'utf8')).findings)) {
    const c = M.checks.find((x) => x.id === e.check)
    const sources = [c?.basis, ...(c?.also ?? [])].map((code) => M.requirements[code]).filter((r) => r?.url)
    const cited = new Set(sources.flatMap((r) => r.article.en.replace(/\([^)]*\)/g, '').match(/\d+/g) ?? []))
    for (const [field, value] of Object.entries(e)) {
      for (const m of JSON.stringify(value).matchAll(/(?:чл\.|Art\.)\s*(\d+)/g)) {
        total++
        const ok = field === 'local' ? value.links?.some((l) => l.url?.startsWith('https://')) : cited.has(m[1])
        if (!ok) { console.error(`${f}: finding ${n}, "${m[0]}" is not among the linked sources of its card`); bad++ }
      }
    }
  }
}
const check = (files, legalHits) => {
  for (const f of files) {
    if (f.endsWith('cards.json')) { checkCards(f); continue }
    const s = readFileSync(f, 'utf8')
    for (const m of s.matchAll(/(чл\.|Art\.)\s*\d+/g)) {
      total++
      const win = s.slice(Math.max(0, m.index - 500), m.index + 120)
      const hit = legalHits(win).some((h) => h.kind === 'art' && win.slice(h.at, h.end).startsWith(m[0]))
      if (!hit) { console.error(`${f}: "${m[0]}" cannot be tied to a law named in src/laws.tsx`); bad++ }
    }
  }
}
await withTowns(townsWithData(), async ({ slug, load }) => check(walk(`src/towns/${slug}`), (await load('/src/laws.tsx')).legalHits))
// shared text is read with no town open: it may rely only on national laws
{
  const v = await openSource()
  check(walk('src', join('src', 'towns')), (await v.ssrLoadModule('/src/laws.tsx')).legalHits)
  await v.close()
}
if (bad) { console.error(`\n${bad} article reference(s) without a source link.`); process.exit(1) }
console.log(`check:legal ok: ${total} article references, each tied to a law.`)
