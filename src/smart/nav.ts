import { agencies } from '../agencies'
import { ABOUT_LINKS } from '../components/AboutNav'
import { AREA, PLACES, SHOW_DRAFTS, TOWN, hasPlace } from '../town'
import { sorted } from './placeList'
import { prototypes } from '../tools'
import type { T } from '../i18n'
import { byBody } from '../town/words'

/** The site's structure in one place: the header, the menu, the footer and the search all read it. Five sections (3 Dec 2026). */
/** area: the link leads to the area's list of places, so it must not be given the open place's name (src/place.ts). */
export type Link = { href: string; label: T; text?: T; icon?: string; area?: boolean }
export type Section = { id: string; label: T; href: string; routes: string[]; links: Link[]; area?: boolean }

/** The one action on the site: the letter tool. */
export const REQUEST: Link = { href: '#/prashaj', label: { mk: 'Пратете барање', en: 'Send a request' } }

/** The list of places on the area's home page. Only "#/" would do nothing for a reader who is already there. */
export const CHOOSE = '#/#places-h'

/** Which section a page belongs to is said once, here. A section a town has nothing for is left out. */
const place = (): Section[] => {
  const obligations: Link[] = [
    ...(TOWN.duties ? [{ href: '#/obvrski/zakon', label: { mk: 'Што законот бара', en: 'What the law requires' } }] : []),
    ...(TOWN.promises ? [{ href: '#/obvrski/vetuvanja', label: byBody({ mk: 'Што општината ветила', en: 'What the municipality promised' }, { mk: 'Што градот ветил', en: 'What the City promised' }) }] : []),
    ...(TOWN.callouts && (TOWN.callouts.late.length || TOWN.callouts.notices) ? [{ href: '#/obvrski/docni', label: { mk: 'Што доцни или не е објавено', en: 'Late or not published' } }] : []),
    ...(TOWN.schools ? [{ href: '#/obvrski/ucilishta', label: { mk: 'Училиштата', en: 'The schools' } }] : []),
  ]
  const documents: Link[] = [
    // a town whose editions are all held back has no editions page on the published site
    ...((TOWN.documents ?? []).some((d) => SHOW_DRAFTS || d.publish) ? [{ href: '#/dokumenti/izdanija', label: { mk: 'Читливи верзии', en: 'Readable editions' } }] : []),
    ...(TOWN.checkedTranscript ? [{ href: '#/dokumenti/sednici', label: { mk: 'Седници на Советот', en: 'Council sessions' } }] : []),
    ...(TOWN.contractsAll ? [{ href: '#/dokumenti/pari', label: { mk: 'Договори и пари', en: 'Contracts and money' } }] : []),
    ...(TOWN.contracts ? [{ href: '#/dokumenti/pari/veb', label: { mk: 'Договори за сајтовите', en: 'Website contracts' } }] : []),
    ...(TOWN.legibility ? [{ href: '#/dokumenti/citlivost', label: { mk: 'Читливост: резултати', en: 'Legibility: results' } }] : []),
    ...(TOWN.callouts ? [{ href: '#/dokumenti/linkovi', label: { mk: 'Мртви линкови и нечитливи PDF', en: 'Dead links and unreadable PDFs' } }] : []),
  ]
  const tools: Link[] = prototypes().map((x) => ({ href: x.href, label: x.title, text: x.text, icon: x.icon }))
  const list: Section[] = [
    {
      id: 'naodi', href: '#/naodi', label: { mk: 'Наоди', en: 'Findings' }, routes: ['naodi', 'teme', 'institucii'],
      links: [
        ...(agencies().length ? [{ href: '#/naodi#po-institucija', label: { mk: 'По институција', en: 'By institution' } }] : []),
      ],
    },
    { id: 'obvrski', href: obligations.length ? '#/obvrski' : '', label: { mk: 'Обврски', en: 'Obligations' }, routes: ['obvrski', 'obvrski/zakon', 'obvrski/vetuvanja', 'obvrski/docni', 'obvrski/ucilishta'], links: obligations },
    { id: 'dokumenti', href: documents.length ? '#/dokumenti' : '', label: { mk: 'Документи', en: 'Documents' }, routes: ['dokumenti', 'dokumenti/izdanija', 'dokumenti/sednici', 'dokumenti/pari', 'dokumenti/pari/veb', 'dokumenti/citlivost', 'dokumenti/linkovi'], links: documents },
    { id: 'kako-moze', href: tools.length ? '#/kako-moze' : '', label: { mk: 'Како може подобро', en: 'How it could be' }, routes: ['kako-moze'], links: tools },
  ]
  return list.filter((s) => s.href)
}

const about = (): Section => ({
  id: 'za', href: '#/za-proektot', label: { mk: 'За проектот', en: 'About the project' },
  routes: [...ABOUT_LINKS.map((l) => l.route), ...['komplet', 'prirachnik', 'obrasci'].map((p) => `za-proektot/vo-vashiot-grad/${p}`)],
  links: ABOUT_LINKS.filter((l) => !l.sideOnly).map((l) => ({ href: `#/${l.route}`, label: l.label })),
})

export function sections(): Section[] {
  const own: Section[] = hasPlace() ? place() : [
    // with no place open, the way into the findings is the list of places: a part of the home page, so never marked as the open page
    { id: 'mesta', href: CHOOSE, area: true, label: AREA.choose, routes: [], links: sorted(PLACES, 'mk').map((p) => ({ href: `#/${p.slug}`, label: p.name })) },
  ]
  return [...own, about()]
}

export const toArea = (l: { area?: boolean }) => (l.area ? { 'data-area': true } : {})

/** A page belongs to the section that lists it or the page above it: a tool's screens belong to the section of the tools. */
export const isIn = (s: Section, route: string) => s.routes.some((r) => route === r || route.startsWith(`${r}/`))

/** aria-current for a section's link: "page" on its own page, "true" on a page inside it. */
export const currentIn = (s: Section, route: string): 'page' | 'true' | undefined =>
  !isIn(s, route) ? undefined : s.href.replace(/^#\/?/, '').split(/[?#]/)[0] === route ? 'page' : 'true'
