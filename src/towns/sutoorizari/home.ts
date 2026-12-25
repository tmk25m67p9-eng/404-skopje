import type { HomeContent } from '../../town/types'

/** The home page's problem sentence and four examples. Each example is a finding in the register (its page has the source, the date and the proof). Written 18 Dec 2026, NOT reviewed. */
export const HOME: HomeContent = {
  problem: { mk: 'Законот бара буџетот, одлуките и услугите да бидат јавни и достапни. Шуто Оризари објавува многу документи, но голем дел од нив се слики или со латинични кодови од стар фонт и не може да се пребараат.', en: 'The law asks for the budget, decisions and services to be public and accessible. Šuto Orizari publishes many documents, but a large part of them are pictures or stored as Latin codes from an old font and cannot be searched.' },
  examples: [
    { n: 1, icon: 'coins-hand', title: { mk: 'Буџетите не може да се пребараат', en: 'The budgets cannot be searched' }, why: { mk: 'Буџетот за 2026 е скениран, на 72 страници, без текст.', en: 'The 2026 budget is a 72-page scan with no text.' } },
    { n: 2, icon: 'file-text', title: { mk: 'Завршната сметка е во стар фонт', en: 'The final account is in an old font' }, why: { mk: '70 од 73 страници се со латинични кодови од стар фонт.', en: '70 of 73 pages are stored as Latin codes from an old font.' } },
    { n: 3, icon: 'bank-fill', title: { mk: 'Скоро половина од два гласника се слики', en: 'Nearly half of two gazette issues is pictures' }, why: { mk: '97 од 208 страници во два изданија немаат текст.', en: '97 of 208 pages in two issues have no text.' } },
    { n: 7, icon: 'shield-check', title: { mk: 'Слики без опис', en: 'Pictures without a description' }, why: { mk: 'Календарот и организациската шема се само слики.', en: 'The calendar and the organisation chart are only pictures.' } },
  ],
}
