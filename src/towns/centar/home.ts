import type { HomeContent } from '../../town/types'

/** The home page's problem sentence and four examples. Each example is a finding in the register (its page has the source, the date and the proof). NOT reviewed. */
export const HOME: HomeContent = {
  problem: { mk: 'Законот бара буџетот, одлуките и услугите да бидат јавни и достапни. Центар објавува многу, но дел од тоа не може да се пребара или недостасува.', en: 'The law asks for the budget, decisions and services to be public and within reach. Centar publishes a lot, but some of it cannot be searched or is missing.' },
  examples: [
    { n: 1, icon: 'coins-hand', title: { mk: 'Буџетите се скенирани', en: 'The budgets are scans' }, why: { mk: 'На ниту една од 320-те страници од пет буџетски документи нема текст.', en: 'Not one of the 320 pages of five budget documents has any text.' } },
    { n: 32, icon: 'shield-check', title: { mk: '„Пријави корупција“ е празна', en: '“Report corruption” is empty' }, why: { mk: 'Страницата има само наслов, без лице, телефон или формулар.', en: 'The page has only a heading, with no person, telephone or form.' } },
    { n: 14, icon: 'bank-fill', title: { mk: 'Поканите доаѓаат доцна', en: 'Invitations come late' }, why: { mk: '9 од 14 покани за седници се објавени помалку од 7 дена порано.', en: '9 of 14 session invitations appeared less than 7 days ahead.' } },
    { n: 12, icon: 'file-text', title: { mk: 'Отворени податоци без податоци', en: 'Open data mostly without data' }, why: { mk: 'Од 21 набројан вид податоци, 13 не водат никаде и само еден води до датотека.', en: 'Of 21 kinds of data listed, 13 lead nowhere and only one leads to a file.' } },
  ],
}
