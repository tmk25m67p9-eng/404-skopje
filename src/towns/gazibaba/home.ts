import type { HomeContent } from '../../town/types'

/** The home page's problem sentence and four examples. Each example is a finding in the register (its page has the source, the date and the proof). Drafted 18 Dec 2026; NOT reviewed. */
export const HOME: HomeContent = {
  problem: { mk: 'Законот бара буџетот, одлуките и информациите да бидат јавни и достапни. Гази Баба објавува многу, но дел од тоа тешко се користи: табели со латинични кодови, скенирани извештаи и страници што не се отвораат.', en: 'The law asks for the budget, decisions and information to be public and reachable. Gazi Baba publishes a lot, but some of it is hard to use: tables stored as Latin codes, scanned reports and pages that do not open.' },
  examples: [
    { n: 15, icon: 'coins-hand', title: { mk: 'Буџетот главно не се пребарува на кирилица', en: 'Most of the budget cannot be searched in Cyrillic' }, why: { mk: 'На 48 од 71 страница на буџетот за 2026 текстот е со латинични кодови, па пребарување на македонски не го наоѓа.', en: 'On 48 of the 71 pages of the 2026 budget the text is stored as Latin codes, so a search in Macedonian does not find it.' } },
    { n: 22, icon: 'bank-fill', title: { mk: 'Записниците запираат на 18-та седница', en: 'The minutes stop at the 18th session' }, why: { mk: '19-та седница е во архивата од 3 ноември 2026, но на страницата нема записник од неа.', en: 'The 19th session has been in the archive since 3 November 2026, but the minutes page has none for it.' } },
    { n: 20, icon: 'mail-open', title: { mk: 'Листата на информации е од 2014', en: 'The list of information is from 2014' }, why: { mk: 'Листата на информации што општината ги има е усвоена пред дванаесет години.', en: 'The list of the information the municipality holds was adopted twelve years ago.' } },
    { n: 2, icon: 'link-slash', title: { mk: 'Три линка од менито водат до „404“', en: 'Three menu links lead to “404”' }, why: { mk: 'Секретар, една страница „Раководител“ и регулатива за училиштата и градинките не се отвораат.', en: 'Secretary, one “Head” page and the regulations for schools and kindergartens do not open.' } },
  ],
}
