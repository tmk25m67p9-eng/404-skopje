/**
 * Finds the words in quotation marks inside a text, marks included, so that they stand apart from our own words (decided 23 December 2026): „betpark“, „display: none“, “not found”. A quotation inside another one belongs to the outer one; a mark
 * with no partner is left alone. The sign “ closes a quotation opened with „ and opens one in English.
 */
export function findQuotes(text: string): [number, number][] {
  const out: [number, number][] = []
  const open: { at: number; sign: string }[] = []
  for (const m of text.matchAll(/[„“”]/g)) {
    const last = open[open.length - 1]
    if (m[0] === '„' || (m[0] === '“' && last?.sign !== '„')) { open.push({ at: m.index!, sign: m[0] }); continue }
    if (!last) continue
    open.pop()
    if (!open.length && m.index! > last.at + 1) out.push([last.at, m.index! + 1])
  }
  return out
}
