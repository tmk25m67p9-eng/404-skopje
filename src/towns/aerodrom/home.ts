import type { HomeContent } from '../../town/types'

/** The home page's problem sentence and examples. Each example is a finding in the register (its page has the source, the date and the proof). NOT reviewed. */
export const HOME: HomeContent = {
  problem: {
    mk: 'Законот бара буџетот, одлуките и услугите да бидат јавни и достапни. Аеродром објавува многу: буџети, гласници, записници. Но дел од документите не може да се пребара, а листата на информации има линкови што водат никаде.',
    en: 'The law asks for the budget, decisions and services to be public and reachable. Aerodrom publishes a lot: budgets, gazettes, minutes. But some documents cannot be searched, and the list of information has links that lead nowhere.',
  },
  examples: [
    { n: 6, icon: 'coins-hand', title: { mk: 'Табелите од буџетот не се пребаруваат на кирилица', en: 'The budget tables cannot be searched in Cyrillic' }, why: { mk: 'Ниту една од 62 страници од табелите на буџетот за 2026 и првата измена не се пребарува со кирилица.', en: 'None of the 62 pages of the 2026 budget tables and first revision can be searched in Cyrillic.' } },
    { n: 2, icon: 'file-text', title: { mk: 'Годишните сметки се скенирани', en: 'The annual accounts are scans' }, why: { mk: 'Ниту една од 79 прочитани страници од годишната сметка за 2025 нема текст.', en: 'None of the 79 pages read of the 2025 annual account has text.' } },
    { n: 8, icon: 'bank-fill', title: { mk: 'Поканите доаѓаат доцна', en: 'Invitations come late' }, why: { mk: '10 од 13 покани за седници се објавени помалку од 7 дена порано.', en: '10 of 13 session invitations appeared less than 7 days ahead.' } },
    { n: 9, icon: 'mail-open', title: { mk: 'Листата на информации води никаде', en: 'The list of information leads nowhere' }, why: { mk: '35 од 90 линкови на листата не отвораат ништо.', en: '35 of 90 links on the list open nothing.' } },
  ],
}
