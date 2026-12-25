// Lists findings that claim something is empty / missing / not found and whose
// source line does not say it was checked in a browser. SEED rule 29.
// Informational: exits 0. Run with --strict to fail on any unproven claim.
import { readFileSync } from 'node:fs'
const slug = process.argv.slice(2).find((a) => !a.startsWith('--')) ?? 'karpos'
const src = readFileSync(new URL(`../src/towns/${slug}/findings.ts`, import.meta.url), 'utf8').split('\n')
const ABSENCE = /\b(is empty|are empty|empty\.|no page|nothing published|not found|has no content|no content|does not exist)\b|е празна|се празни|нема страница|не е пронајден|нема содржина/i
const BROWSER = /browser|прелистувач/i
const out = []
src.forEach((line, i) => {
  if (!line.includes("what: {")) return
  const en = (line.match(/en: '((?:[^'\\]|\\.)*)'/) || [])[1] || ''
  if (ABSENCE.test(en) && !BROWSER.test(line)) out.push(`${i + 1}: ${en.slice(0, 110)}`)
})
console.log(out.length ? `Absence claims without a browser check (${out.length}):\n` + out.join('\n') : 'All absence claims name a browser check.')
if (process.argv.includes('--strict') && out.length) process.exit(1)
