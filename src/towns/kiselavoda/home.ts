import type { HomeContent } from '../../town/types'

/** The home page's problem sentence and examples. Each example is a finding in the register (its page has the source, the date and the proof). Written 20 Dec 2026; NOT reviewed. */
export const HOME: HomeContent = {
  problem: {
    mk: 'Законот бара одлуките и документите на општината да бидат јавни и достапни. Општина Кисела Вода објавува буџети и завршни сметки за повеќе години, кварталните извештаи до втората четвртина од 2026 и службени гласници. Но во кодот на насловната има скриен блок со линкови до други сајтови, а за седниците на Советот нема записници и дневни редови од новиот совет.',
    en: 'The law asks for the municipality’s decisions and documents to be public and reachable. The Municipality of Kisela Voda publishes budgets and final accounts for several years, quarterly reports up to the second quarter of 2026, and official gazettes. But the home page’s code holds a hidden block of links to other sites, and for Council sessions there are no minutes and no agendas of the new council.',
  },
  examples: [
    { n: 1, icon: 'shield-check', title: { mk: 'Скриени линкови на насловната', en: 'Hidden links on the home page' }, why: { mk: '29 линкови до 19 сајтови, скриени од посетителот.', en: '29 links to 19 sites, hidden from the visitor.' } },
    { n: 5, icon: 'bank-fill', title: { mk: 'Не најдовме изјава за пристапност', en: 'No accessibility statement was found' }, why: { mk: 'Пребарувањето враќа 7 објави за инклузија, ниту една не е изјава.', en: 'The search returns 7 posts about inclusion, none of them a statement.' } },
    { n: 8, icon: 'file-text', title: { mk: 'Не најдовме записници од седниците', en: 'No minutes of sessions were found' }, why: { mk: 'Страницата за одлуки има само акти од 2024.', en: 'The decisions page has only acts of 2024.' } },
  ],
}
