/**
 * The 17th session of the Council of Butel, called for 13 November 2026. The five items are those of the agenda in the mayor's order of 6 Nov 2026
 * (a PDF of 2 pages, read on 18 Dec 2026); they are PROPOSALS on the agenda, not decisions: the minutes of the 17th session are not on the site
 * (the minutes page stops at the 16th), so the outcome and the votes are not known. The plain sentences are ours. The gazette entry is the newest
 * issue that opens (no. 9, 31 Aug 2026). No private individuals' names are copied. Written by an unattended run on 18 Dec 2026, NOT reviewed.
 */
import type { Decision } from '../../town/types'

export const GAZETTE_PAGE = 'https://opstinabutel.gov.mk/%d1%81%d0%bb%d1%83%d0%b6%d0%b1%d0%b5%d0%bd-%d0%b3%d0%bb%d0%b0%d1%81%d0%bd%d0%b8%d0%ba-%d0%bd%d0%b0-%d0%be%d0%bf%d1%88%d1%82%d0%b8%d0%bd%d0%b0-%d0%b1%d1%83%d1%82%d0%b5%d0%bb/'

export const DECISIONS: Decision[] = [
  { n: 1, topic: 'money', title: 'Предлог – Измени и дополнувања на буџетот на општина Бутел за 2026 година',
    plain: { mk: 'На дневниот ред е предлог буџетот за 2026 да се измени; исходот не е објавен.', en: 'The agenda has a proposal to amend the 2026 budget; the outcome is not published.' } },
  { n: 2, topic: 'planning', title: 'Предлог – План за изменување на програмите за развој на општина Бутел за 2026 година',
    plain: { mk: 'На дневниот ред е предлог да се измени планот на програмите за развој за 2026.', en: 'The agenda has a proposal to amend the plan of development programmes for 2026.' } },
  { n: 3, topic: 'planning', title: 'Предлог – План на програмите за развој на општина Бутел за 2027 година',
    plain: { mk: 'На дневниот ред е предлог за планот на програмите за развој за 2027.', en: 'The agenda has a proposal for the plan of development programmes for 2027.' } },
  { n: 4, topic: 'planning', title: 'Предлог – Одлука за „техничка исправка во ДУП за Измена и дополна, Бутел 1, лесна индустрија ул. Боца Иванова“',
    plain: { mk: 'На дневниот ред е предлог за техничка исправка во детален урбанистички план за зоната „Бутел 1, лесна индустрија“.', en: 'The agenda has a proposal for a technical correction to the detailed urban plan for the “Butel 1, light industry” zone.' } },
  { n: 5, topic: 'planning', title: 'Предлог – Одлука за „техничка исправка во ДУП за Населба Радишани“',
    plain: { mk: 'На дневниот ред е предлог за техничка исправка во детален урбанистички план за населбата Радишани.', en: 'The agenda has a proposal for a technical correction to the detailed urban plan for the Radišani settlement.' } },
]
