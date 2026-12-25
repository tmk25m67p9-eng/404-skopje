import { TOWN } from './town'
import { severityOf } from './priority'
import type { Entry } from './record'
import type { T } from './i18n'

/** The request letter's text for a finding (the same one the finding page offers): the written ask if there is one, else a generic request naming the finding. */
export function askTextOf(r: Entry, t: (s: T) => string): string {
  const ask = TOWN.asks?.[r.n]
  const askTitle = t(severityOf(r.n)?.headline ?? TOWN.headlines?.[r.n] ?? r.item.what)
  const askUrl = r.item.href ? ` (${r.item.href})` : ''
  return ask ? t(ask) : r.problem === 'on-record'
    ? t({ mk: `Документите што се однесуваат на: „${askTitle}“${askUrl}.`, en: `The documents that relate to: “${askTitle}”${askUrl}.` })
    : t({ mk: `Во врска со: „${askTitle}“${askUrl}. (1) која служба е одговорна за ова; (2) дали постои план или рок за поправка; (3) документите поврзани со ова.`, en: `Regarding: “${askTitle}”${askUrl}. (1) which unit is responsible for this; (2) any plan or deadline for fixing it; (3) the documents that relate to it.` })
}
