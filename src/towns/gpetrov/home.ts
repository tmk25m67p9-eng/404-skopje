import type { HomeContent } from '../../town/types'

/** The home page's problem sentence and four examples. Each example is a finding in the register (its page has the source, the date and the proof). Drafted 18 Dec 2026; not approved. */
export const HOME: HomeContent = {
  problem: {
    mk: 'Законот бара одлуките, парите и услугите да бидат јавни и достапни. Ѓорче Петров објавува многу, но дел од тоа не може да се пребара или да се прочита: листата на информации е скенирана, а на насловната нема 112.',
    en: 'The law asks for decisions, money and services to be public and easy to reach. Gjorče Petrov publishes a lot, but part of it cannot be searched or read: the list of information is a scan, and the home page has no 112.',
  },
  examples: [
    { n: 1, icon: 'file-text', title: { mk: 'Листата на информации е скенирана', en: 'The list of information is a scan' }, why: { mk: 'Три страници без текст што може да се пребара, од 2024.', en: 'Three pages with no text that can be searched, from 2024.' } },
    { n: 8, icon: 'bank-fill', title: { mk: 'Нема гласник број 6', en: 'No gazette number 6' }, why: { mk: 'Бројките 1 до 5 и 7 до 13 се на страницата, а 6 го нема.', en: 'Numbers 1 to 5 and 7 to 13 are on the page; 6 is not.' } },
    { n: 12, icon: 'eye-slash', title: { mk: 'Слики без опис', en: 'Pictures with no description' }, why: { mk: 'На насловната 40 од 45 слики немаат опис за читачи на екран.', en: 'On the home page 40 of 45 pictures have no description for screen readers.' } },
    { n: 27, icon: 'coins-hand', title: { mk: 'Буџетот не се пребарува', en: 'The budget cannot be searched' }, why: { mk: '44 од 50 страници не се пребаруваат на кирилица.', en: '44 of 50 pages cannot be searched in Cyrillic.' } },
  ],
}
