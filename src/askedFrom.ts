import { TOWN } from './town'
import { numbered } from './town/numbered'
import type { T } from './i18n'

/** The pages, besides a finding, that open the letter writer with a request filled in. */
const PAGES = new Map<string, T>([
  ['#/obvrski/zakon', { mk: 'Што законот бара да биде јавно', en: 'What the law says must be public' }],
  ['#/obvrski/docni', { mk: 'Што доцни или не е објавено', en: 'Late or not published' }],
  ['#/dokumenti/linkovi', { mk: 'Мртви линкови и нечитливи PDF', en: 'Dead links and unreadable PDFs' }],
])

/**
 * Where a request was started, for the link back. Anyone can write anything into an address and share it, so what stands there only
 * picks one of the pages this site knows: the link and its words are always the site's own, never copied from the address.
 */
export function askedFrom(back: string | null): { href: string; label: T } | null {
  if (!back) return null
  const id = Number(back.match(/^#\/naodi\?id=([1-9]\d{0,4})$/)?.[1])
  if (id) return numbered(TOWN.findings).some((e) => e.n === id) ? { href: `#/naodi?id=${id}`, label: { mk: `Наод № ${id}`, en: `Finding № ${id}` } } : null
  for (const [href, label] of PAGES) if (href === back) return { href, label }
  return null
}
