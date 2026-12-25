/** The date written in a source line (“checked in a browser, 24 Nov 2026”, “site scan, 17.11.2026”), as 2026-11-24; empty when it has none.
 *  It can be a check date or a publication date, so pages call it the source’s date. */
const MON: Record<string, number> = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12 }
const iso = (y: string, m: string | number, d: string) => `${y}-${String(m).padStart(2, '0')}-${d.padStart(2, '0')}`
export function sourceDate(en: string) {
  let m = en.match(/(\d{1,2})\.\s?(\d{1,2})\.\s?(20\d\d)/)
  if (m) return iso(m[3], m[2], m[1])
  m = en.match(/(\d{1,2})\s+([A-Z][a-z]{2})[a-z]*\s+(20\d\d)/)
  if (m && MON[m[2].toLowerCase()]) return iso(m[3], MON[m[2].toLowerCase()], m[1])
  return ''
}
