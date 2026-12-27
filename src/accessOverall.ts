/** The accessibility law over all places: what was counted (scripts/area-facts.mjs), and the words for it. */
import type { T } from './i18n'
import { DUTIES } from './accessDuties'
import { AREA, FACTS, PLACES } from './town'

export const LAW_PAGE = 'zakon-za-pristapnost'
export const lawHref = (duty: string) => `#/${LAW_PAGE}#${duty}`

const of = PLACES.length
/** "in all 11", "in 8 of 11"; "at least" where some place has no recorded result, because the number is then a floor. */
const inPlaces = (n: number, sure: boolean): T => n === of ? { mk: `Проблем во сите ${of} општини`, en: `Problem in all ${of} municipalities` }
  : sure ? { mk: `Проблем во ${n} од ${of} општини`, en: `Problem in ${n} of ${of} municipalities` }
  : { mk: `Проблем во барем ${n} од ${of} општини`, en: `Problem in at least ${n} of ${of} municipalities` }

/** The duties with their results, those with a problem in the most places first; the ones nobody could check last. */
export const overall = () => DUTIES.map((d) => {
  const { found = [], none = [] } = FACTS?.access?.[d.id] ?? {}
  const unknown = PLACES.map((p) => p.slug).filter((s) => !none.includes(s) && !found.some((x) => x.slug === s))
  return { d, found, none, unknown, label: inPlaces(found.length, !unknown.length) }
}).sort((a, b) => b.found.length - a.found.length)

/** How many places have at least one problem under the law. */
export const placesWithProblem = () => new Set(overall().flatMap((x) => x.found.map((f) => f.slug))).size

/** Said where a duty has no result anywhere. */
export const whyNot = (id: string, why: T): T => (id === 'captions' ? { mk: 'Снимките на општините не се проверени.', en: 'The recordings of the municipalities have not been checked.' } : why)
export const lawLead = (): T => ({
  mk: `Сајтовите на општините треба да може да ги користат сите, и оние што не гледаат, не слушаат или не користат глувче. Тоа го бара Законот за пристапност, а за сајтовите што веќе постојат важи од 1 јануари 2027. Ова е што најдовме во општините пред тој датум. ${AREA.counted?.mk ?? ''} Ова не е правна оценка дали некој го прекршил законот.`,
  en: `Everyone should be able to use a municipality’s website, including people who cannot see, hear or use a mouse. The accessibility law requires it, and for websites already online it applies from 1 January 2027. This is what we found in the municipalities before that date. ${AREA.counted?.en ?? ''} It is not a legal judgement that anyone has broken the law.`,
})
export const lawTitle = (): T => {
  const n = placesWithProblem()
  return {
    mk: `Од 1 јануари сајтовите мора да бидат пристапни. Проблеми има во ${n === of ? `сите ${of}` : `${n} од ${of}`} општини.`,
    en: `From 1 January, websites must be accessible. There are problems in ${n === of ? `all ${of}` : `${n} of ${of}`} municipalities.`,
  }
}
