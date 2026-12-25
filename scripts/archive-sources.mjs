// Saves every cited address to the Internet Archive and records the address it returns, in src/towns/<town>/archive.json.
// Run by hand on launch day (it contacts web.archive.org):      VITE_TOWN=karpos node scripts/archive-sources.mjs
// See what it would send, without sending anything:            VITE_TOWN=karpos node scripts/archive-sources.mjs --dry-run
// Addresses that show private people's data are never sent: the archive would keep a copy.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { listedWithData, withTowns } from './towns.mjs'

const DRY = process.argv.includes('--dry-run')
/** Findings whose cited page shows private people's names, mobile numbers or private addresses. */
const PERSONAL = {}
/** Official gazette files carry payment decisions with private people's full names. */
const GAZETTE = (u) => { try { u = decodeURIComponent(u) } catch { /* as written */ } return /(glasnik|гласник)[^/]*\.pdf$/i.test(u) }
const PAUSE = 15000

await withTowns(listedWithData(), async ({ slug, TOWN, load }) => {
  if (!TOWN.findings) return
  const { LAWS } = await load('/src/laws.tsx')
  const urls = new Set()
  const walk = (v) => {
    if (typeof v === 'string') { if (/^https?:\/\/\S+$/.test(v)) urls.add(v) }
    else if (v && typeof v === 'object') Object.values(v).forEach(walk)
  }
  const { archive: _done, ...data } = TOWN
  walk(data)
  walk(LAWS.map((l) => l.url))
  const { numbered } = await load('/src/town/numbered.ts')
  const items = new Map(numbered(TOWN.findings).map((e) => [e.n, e.item]))
  const evidence = `public/towns/${slug}/evidence/index.json`
  const captured = existsSync(evidence) ? JSON.parse(readFileSync(evidence, 'utf8')).findings : {}
  const never = new Set((PERSONAL[slug] ?? []).flatMap((n) => [items.get(n)?.href, captured[n]?.url]).filter(Boolean))
  for (const c of Object.values(captured)) if (c.screenshotLeftOut) never.add(c.url)
  const list = [...urls].filter((u) => !never.has(u) && !GAZETTE(u) && !/web\.archive\.org|youtube\.com|youtu\.be/.test(u)).sort()

  const file = `src/towns/${slug}/archive.json`
  const saved = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {}
  const todo = list.filter((u) => !saved[u])
  console.log(`${slug}: ${list.length} cited addresses, ${todo.length} not saved yet, ${[...urls].filter((u) => never.has(u) || GAZETTE(u)).length} left out (personal data)`)
  if (DRY) { todo.forEach((u) => console.log(u)); return }
  for (const u of todo) {
    try {
      const r = await fetch(`https://web.archive.org/save/${u}`, { headers: { 'user-agent': 'source-archiver' }, signal: AbortSignal.timeout(120000) })
      const where = r.headers.get('content-location')
      const got = where ? new URL(where, 'https://web.archive.org').href : r.url
      if (r.ok && /\/web\/\d{14}/.test(got)) { saved[u] = got; writeFileSync(file, JSON.stringify(saved, null, 1) + '\n'); console.log('saved', u) }
      else console.log('NOT saved', r.status, u)
    } catch (e) { console.log('NOT saved', e.message, u) }
    await new Promise((x) => setTimeout(x, PAUSE))
  }
})
