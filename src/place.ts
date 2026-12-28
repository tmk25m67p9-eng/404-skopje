import { MULTI, PLACE, PLACES } from './town'

/**
 * Addresses when the site holds several places.
 *
 *   #/                      the area's home page (choose a place)
 *   #/karpos                a place's home page
 *   #/karpos/naodi?id=12    a page of a place
 *   #/za-proektot           a page about the project, with no place open
 *   #/karpos/za-proektot    the same page inside a place, so that reading it does not lead out of the place
 *   #/karpos/kako-moze/budzet/iznos  a screen of a tool
 *
 * Pages and data write the short form (#/naodi), meaning "of the place that is open"; this file adds the place's name.
 * With a single town nothing is added, and the addresses stay short.
 */

/** Pages that exist only for a place. The pages about the project, "za-proektot…", "privatnost" and "pristapnost",
 *  are not listed: they are shown both ways. */
const OF_A_PLACE = ['obvrski', 'obvrski/zakon', 'obvrski/vetuvanja', 'obvrski/docni', 'obvrski/ucilishta', 'kako-moze', 'proverki', 'alatki', 'citlivost', 'pari-golemi', 'vetuvanja', 'problemi', 'institucii', 'zaednicki', 'ucilishta', 'dokumenti', 'dokumenti/izdanija', 'dokumenti/sednici', 'dokumenti/pari', 'dokumenti/pari/veb', 'dokumenti/citlivost', 'dokumenti/linkovi', 'sednici', 'nedostasuva', 'teme', 'oznaki', 'pari', 'znamenca', 'naodi', 'prashaj', 'popravi', 'hartija', 'budzet', 'sovet', 'vesti', 'izvestaj']

export const isOfAPlace = (page: string) => OF_A_PLACE.includes(page) || page.startsWith('kako-moze/')

/** Sections whose subpages are pages of their own. */
const NESTED = ['obvrski', 'dokumenti', 'za-proektot', 'kako-moze']

export type Address = { slug?: string; page: string; rest: string }

/** Takes an address apart: the place it names (if any), the page, and the address without the place. */
export function splitHash(hash: string): Address {
  const m = hash.match(/^#\/?([^/?#]*)(.*)$/)
  if (!m) return { page: '', rest: hash }
  const named = MULTI && PLACES.some((p) => p.slug === m[1])
  const rest = named ? `#/${m[2].replace(/^\//, '')}` : hash
  // the subpages of a section (#/obvrski/zakon, #/dokumenti/pari/veb) are pages of their own; elsewhere the first part names the page
  const [first, second, third] = rest.replace(/^#\/?/, '').split(/[?#]/)[0].split('/')
  return { slug: named ? m[1] : undefined, page: NESTED.includes(first) && second ? [first, second, third].filter(Boolean).join('/') : first, rest }
}

const inPlace = (slug: string, rest: string) => (rest === '#/' ? `#/${slug}` : `#/${slug}/${rest.slice(2)}`)

/** The address a link written on a page should carry while a place is open. */
export function linkHref(href: string, here = PLACE?.slug): string {
  if (!MULTI || !href.startsWith('#/')) return href
  const { slug, rest } = splitHash(href)
  return here && !slug ? inPlace(here, rest) : href
}

/** The address to show when someone arrives at `hash`, typed or followed. `#/` always means the area's home page. */
export function settle(hash: string, here = PLACE?.slug): string {
  if (!MULTI || !hash.startsWith('#/')) return hash
  const { slug, page, rest } = splitHash(hash)
  if (slug || !isOfAPlace(page)) return hash
  return here ? inPlace(here, rest) : '#/'
}

/**
 * Keeps every link on the page carrying the open place's name, so that "open in a new tab" and "copy link" keep it too.
 * Links marked data-area lead to the area's home page and are left alone.
 */
export function watchLinks() {
  if (!MULTI || !PLACE) return
  const fix = (a: Element) => {
    if (a.hasAttribute('data-area')) return
    const href = a.getAttribute('href')
    if (!href) return
    const next = linkHref(href)
    if (next !== href) a.setAttribute('href', next)
  }
  const sweep = (root: ParentNode) => root.querySelectorAll('a[href^="#/"]').forEach(fix)
  new MutationObserver((changes) => {
    for (const c of changes) {
      if (c.type === 'attributes') { const el = c.target as Element; if (el.tagName === 'A') fix(el) }
      else c.addedNodes.forEach((n) => { if (n instanceof Element) { if (n.matches('a[href^="#/"]')) fix(n); sweep(n) } })
    }
  }).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['href', 'data-area'] })
  sweep(document)
}
