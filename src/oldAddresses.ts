import { agencies } from './agencies'
import { appHref, isStation } from './apps/links'
import { splitHash } from './place'
import { findingsHref } from './related'
import { TOPICS } from './taxonomy'
import { MODE } from './town'

/** Old addresses keep working: they land on the new place (docs/IA-REDESIGN.md, section 7). */
const OLD_TAG: Record<string, string> = {
  't-money': 'money',
  't-decisions': 'decisions',
  't-planning': 'environment',
  't-environment': 'environment',
  't-social': 'services',
  't-education': 'schools',
  't-culture': 'services',
  't-economy': 'services',
  't-rights': 'rights',
  't-services': 'services',
  't-safety': 'environment',
  't-access': 'websites',
  't-documents': 'websites',
  't-trust': 'rights',
}
/** The pages about the project moved under one section (3 Dec 2026). They exist in every mode, so these run first. */
const OLD_ABOUT: Record<string, string> = {
  'za-nas': '',
  'kako-rabotime': 'metod',
  merilo: 'metod#merilo',
  znamenca: 'metod#nabavki',
  'vo-tvojot-grad': 'vo-vashiot-grad',
  komplet: 'vo-vashiot-grad/komplet',
  prirachnik: 'vo-vashiot-grad/prirachnik',
  obrasci: 'vo-vashiot-grad/obrasci',
  'otvoren-kod': 'otvoren-kod',
}
const OLD_ANCHOR: Record<string, string> = { '#labels': '#oznaki', '#rules': '#pravila', '#corr': '#corr', '#indep': '#za-kopiranje', '#tests': '#citlivost' }
/** Where an old address leads now, or null when the address is not an old one. */
export function redirected(hash: string): string | null {
  const { slug, rest: own } = splitHash(hash)
  const m = own.replace(/^#\/?/, '').match(/^([^?#]*)(\?[^#]*)?(#.*)?$/)
  if (!m) return null
  // biome-ignore lint/suspicious/noPrototypeBuiltins: Object.hasOwn is newer than the browsers this site is built for
  if (Object.prototype.hasOwnProperty.call(OLD_ABOUT, m[1])) {
    const to = OLD_ABOUT[m[1]]
    const anchor = to.includes('#') || !m[3] ? '' : OLD_ANCHOR[m[3]] ?? m[3]
    return `#/${slug ? `${slug}/` : ''}za-proektot${to ? `/${to}` : ''}${m[2] ?? ''}${anchor}`
  }
  if (MODE === 'area' || MODE === 'unchecked') return null
  if (m[1] === 'proverki' || m[1] === 'alatki') return '#/kako-moze'
  if (m[1] === 'zaednicki') return '#/naodi#po-institucija' // the page of findings shared by several institutions is gone (1 Dec 2026)
  // the tools are pages of "How it could be": their old addresses lead there (or to the list, where this town doesn't have it)
  if (isStation(m[1]) && m[1] !== 'prashaj') return appHref(m[1]) ?? '#/kako-moze'
  // topics and institutions are filters of the findings (3 Dec 2026). A topic or institution that is not there goes to its list.
  const q = new URLSearchParams(m[2] ?? '')
  // the obligations pages moved under one section (3 Dec 2026); filters and anchors travel with them
  const rest = (m[2] ?? '') + (m[3] ?? '')
  if (m[1] === 'nedostasuva') return `#/obvrski/zakon${rest}`
  if (m[1] === 'vetuvanja' || m[1] === 'ucilishta') return `#/obvrski/${m[1]}${rest}`
  if (m[1] === 'problemi' && m[3] === '#late') return '#/obvrski/docni'
  // the public record moved under one section (3 Dec 2026)
  if (m[1] === 'dokumenti' && q.has('d')) return `#/dokumenti/izdanija${rest}`
  if (m[1] === 'citlivost' && m[3] === '#tests') return '#/za-proektot/metod#citlivost'
  const doc = ({ sednici: 'sednici', 'pari-golemi': 'pari', pari: 'pari/veb', citlivost: 'citlivost', problemi: 'linkovi' } as Record<string, string>)[m[1]]
  if (doc) return `#/dokumenti/${doc}${rest}`
  if (m[1] === 'teme') { const x = q.get('t'); return TOPICS.some((y) => y.id === x) ? findingsHref({ t: x! }) : '#/naodi' }
  if (m[1] === 'institucii') { const x = q.get('a'); return agencies().some((y) => y.id === x) ? findingsHref({ i: x! }) : '#/naodi#po-institucija' }
  if (m[1] === 'oznaki') {
    const old = q.get('t') ?? ''
    return OLD_TAG[old] ? findingsHref({ t: OLD_TAG[old] }) : '#/naodi'
  }
  // the importance tabs of the earlier list: ?w=1 opened one, ?v=list the whole list
  if (m[1] === 'naodi' && (q.has('w') || q.get('v') === 'list')) return findingsHref({ v: q.get('w') ?? 'all' }) + (m[3] ?? '')
  return null
}
