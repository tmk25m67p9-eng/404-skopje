import { SHOW_DRAFTS, TOWN, hasPlace, visibleStations } from './town'
import { appHref, appOf } from './apps/links'
import { splitHash } from './place'
import type { T } from './i18n'
import { byBody } from './town/words'

/** Every tool a reader can open, with one plain sentence each. The home page and the "How it could be" page both read this list. */
export type Tool = { id: string; href: string; icon: string; title: T; text: T }

const ABOUT: Record<string, { icon: string; title: T; text: T }> = {
  popravi: { icon: 'exclamation-circle', title: { mk: 'Пријавете проблем', en: 'Report a problem' }, text: { mk: 'Пријавете дупка, темна улица или полн контејнер и следете што се случува.', en: 'Report a pothole, a dark street or a full bin, and follow what happens.' } },
  prashaj: { icon: 'send', title: { mk: 'Пратете барање', en: 'Send a request' }, text: byBody({ mk: 'Составете писмо со кое, според законот, барате информација од општината.', en: 'Write a letter that asks the municipality for information, as the law allows.' }, { mk: 'Составете писмо со кое законски барате информација од градот.', en: 'Write a letter that asks the City for information, as the law allows.' }) },
  dokumenti: { icon: 'file-text', title: { mk: 'Читливи документи', en: 'Readable documents' }, text: { mk: 'Скенирани документи претворени во текст што може да се пребарува.', en: 'Scanned documents turned into text you can search.' } },
  budzet: { icon: 'coins-hand', title: { mk: 'Каде оди денарот', en: 'Where the denar goes' }, text: { mk: 'Видете на што се трошат парите од буџетот.', en: 'See what the budget money is spent on.' } },
  sovet: { icon: 'bank-fill', title: { mk: 'Што одлучи Советот', en: 'What the council decided' }, text: { mk: 'Гласајте за вистински прашања и видете што одлучи Советот.', en: 'Vote on real questions and see what the council decided.' } },
  sednici: { icon: 'video-recorder', title: { mk: 'Седници на Советот', en: 'Council sessions' }, text: { mk: 'Пример: пребарајте што е кажано на една седница и прескокнете на тоа место во видеото.', en: 'An example: search what was said at one session and jump to that moment in the video.' } },
  hartija: { icon: 'folder-check', title: { mk: 'Барања преку интернет', en: 'Applications online' }, text: { mk: 'Поднесете барање без да печатите и без да чекате на шалтер.', en: 'Apply without printing or queuing at a counter.' } },
  vesti: { icon: 'bell', title: { mk: 'Известувања', en: 'Notices' }, text: { mk: 'Важните известувања, по тема.', en: 'The important notices, by topic.' } },
  izvestaj: { icon: 'laptop', title: { mk: 'Проверка на страниците', en: 'Site report card' }, text: { mk: 'Што не работи на официјалните сајтови, со линкови.', en: 'What does not work on the official sites, with links.' } },
}
const ORDER = ['popravi', 'prashaj', 'dokumenti', 'budzet', 'sovet', 'sednici', 'hartija', 'vesti', 'izvestaj']

export function tools(): Tool[] {
  if (!hasPlace()) return []
  const shown = new Set(visibleStations().map((s) => s.slug as string))
  return ORDER.flatMap((id) => {
    const href = id === 'dokumenti' ? ((TOWN.documents ?? []).some((d) => SHOW_DRAFTS || d.publish) ? '#/dokumenti/izdanija' : undefined)
      : id === 'sednici' ? (TOWN.checkedTranscript ? '#/dokumenti/sednici' : undefined)
        : shown.has(id) ? appHref(id) : undefined
    return href ? [{ id, href, ...ABOUT[id] }] : []
  })
}

export const toolTitle = (id: string): T => ABOUT[id].title
/** Whether an address opens a prototype tool. */
export const isTool = (href: string) => !!appOf(splitHash(href).page)
/** The prototypes only: the letter tool, the readable documents and the sessions are real and live elsewhere. */
export const prototypes = () => tools().filter((x) => isTool(x.href))
