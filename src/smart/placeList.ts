import { FIRST } from '../town'
import type { Place } from '../town/types'
import type { Lang } from '../i18n'

/** The list in reading order: the one site.json names first (here the City), then by name in the reader's language. Never by how much was found. */
export function sorted(places: Place[], lang: Lang): Place[] {
  return [...places].sort((a, b) => Number(b.slug === FIRST) - Number(a.slug === FIRST) || a.name[lang].localeCompare(b.name[lang], lang))
}
