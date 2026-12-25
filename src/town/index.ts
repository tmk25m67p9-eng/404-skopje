import type { Place, StationSlug, Town } from './types'
import { STATIONS, type Station } from '../stations'
import { setBodyKind } from './words'
import { setLinks } from '../text/links'
import { AREA, FACTS, FIRST, MULTI, PLACES } from 'virtual:site'

export { AREA, FACTS, FIRST, MULTI, PLACES }

/**
 * Where the reader is:
 *   single     the site holds one town
 *   place      one of several places is open
 *   unchecked  the open place has not been checked yet, so there is nothing to show about it
 *   area       no place is open: the area's home page and the pages about the project
 */
export type Mode = 'single' | 'place' | 'unchecked' | 'area'

/** A town with no data: only its names. Used for the area as a whole and for a place not checked yet. */
const bare = (slug: string, name: Town['name'], fullName: Town['name'], site = ''): Town => ({ slug, name, fullName, site, checked: '', ready: [], today: {} })

/**
 * The place being shown. One page load shows one place: main.tsx calls openPlace() before any page is imported, and
 * going to another place reloads the page (src/place.ts). So any module may read TOWN when it is first run.
 */
export let TOWN: Town = bare('area', AREA.name, AREA.name)
export let PLACE: Place | undefined
export let MODE: Mode = 'area'

export async function openPlace(slug?: string) {
  PLACE = MULTI ? PLACES.find((p) => p.slug === slug) : PLACES[0]
  if (!PLACE) { MODE = 'area'; TOWN = bare('area', AREA.name, AREA.name) }
  else if (!PLACE.load) { MODE = 'unchecked'; TOWN = { ...bare(PLACE.slug, PLACE.name, PLACE.fullName, PLACE.site), law: PLACE.draftLaw } }
  else {
    MODE = MULTI ? 'place' : 'single'; TOWN = await PLACE.load()
    // a place whose findings nobody has written yet is not checked, whatever its card says: on a built site it says so
    // and nothing else. While developing, the draft stays visible.
    if (!TOWN.findings && !import.meta.env.DEV) { MODE = 'unchecked'; TOWN = bare(PLACE.slug, PLACE.name, PLACE.fullName, PLACE.site) }
  }
  setBodyKind(TOWN.kind)
  setLinks(TOWN.links)
  // one address for the whole list (site.json), so that no place is left without it; a town's own comes first
  TOWN = { ...TOWN, photo: PLACE?.photo, corrections: TOWN.corrections ?? AREA.corrections }
}

/** True while a place with data is open: only then are there findings and tools. */
export const hasPlace = () => MODE === 'single' || MODE === 'place'

/** In dev every station shows (unfinished ones with a banner); a published build shows only the ready ones. */
export const SHOW_DRAFTS = import.meta.env.DEV

function isReady(slug: StationSlug) {
  return TOWN.ready.includes(slug)
}

export function visibleStations(): Station[] {
  if (!hasPlace()) return []
  return STATIONS.filter((s) => SHOW_DRAFTS || isReady(s.slug as StationSlug)).map((s, i) => ({
    ...s,
    n: i + 1,
    title: TOWN.stationText?.[s.slug as StationSlug]?.title ?? s.title,
    question: TOWN.stationText?.[s.slug as StationSlug]?.question ?? s.question,
  }))
}

/** The plain page of a place, with all its findings and an address of its own (scripts/place-pages.mjs); only the list of places with an address has them. */
export const plainPage = (slug: string, lang: 'mk' | 'en') => (MULTI && AREA.address ? `./${lang === 'en' ? 'en/' : ''}${slug}/` : undefined)

/** A public file of the open place (public/towns/<slug>/…): evidence, readable documents, photos, data downloads. */
export const townFile = (path: string) => `./towns/${TOWN.slug}/${path}`
