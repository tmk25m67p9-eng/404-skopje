import type { HomeContent } from '../../town/types'

/** The home page's problem sentence and examples. Each example is a finding in the register (its page has the source, the date and the proof). Written 18 Dec 2026; NOT reviewed. */
export const HOME: HomeContent = {
  problem: {
    mk: 'Законот бара буџетот, одлуките и услугите да бидат јавни и достапни. Општина Бутел објавува многу: записници, дневни редови, гласници, планови. Но во кодот на сајтот има вметнати скрипти од други адреси, а дел од документите не се отвораат или ги нема.',
    en: 'The law asks for the budget, decisions and services to be public and reachable. The Municipality of Butel publishes a lot: minutes, agendas, gazettes, plans. But the site’s code has scripts inserted from other addresses, and some documents do not open or are not there.',
  },
  examples: [
    { n: 6, icon: 'shield-check', title: { mk: 'Скрипти од адреси надвор од општината', en: 'Scripts from addresses outside the municipality' }, why: { mk: '104 од 158 страници носат блок код што се однесува само на iPhone и iPad.', en: '104 of 158 pages carry a block of code that acts only for iPhone and iPad.' } },
    { n: 9, icon: 'bank-fill', title: { mk: 'Во гласникот недостасуваат броеви', en: 'Numbers missing from the gazette' }, why: { mk: 'Во гласникот за 2025 недостасуваат бр. 15 и 16, а три броја ја отвораат датотеката на друг.', en: 'In the 2025 gazette, nos. 15 and 16 are missing and three numbers open another number’s file.' } },
    { n: 7, icon: 'file-text', title: { mk: 'Линкови кон документи што не се отвораат', en: 'Document links that do not open' }, why: { mk: '33 од 456 адреси на документи одговараат „не е пронајдено“.', en: '33 of 456 document addresses answer “not found”.' } },
  ],
}
