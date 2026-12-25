import type { Town } from '../../town/types'

/**
 * Why a substantial finding is serious: headline, why it matters, who it hits. Required for every finding the rule rates Substantial
 * (npm run check:severity). Consequences only, never motive; only what the finding's own source supports.
 * DRAFT, 20 Dec 2026: not approved by a person.
 */
export const SEVERITY: NonNullable<Town['severity']> = {
  1: {
    headline: { mk: 'Скриени линкови за коцкање на насловната', en: 'Hidden gambling links on the home page' },
    why: { mk: 'Сајтот на општината носи 29 линкови до други сајтови што не ги ставила за своите жители, а пребарувачите ги читаат како дел од нејзината страница.', en: 'The municipality’s site carries 29 links to other sites that are not there for its residents, and search engines read them as part of its page.' },
    who: { mk: 'Секој што го отвора сајтот.', en: 'Anyone who opens the site.' },
  },
  12: {
    headline: { mk: 'Буџетите и сметките не се пребаруваат на кирилица', en: 'The budgets and accounts cannot be searched in Cyrillic' },
    why: { mk: 'Буџетот и завршната сметка кажуваат колку пари има општината и за што се трошат. Кога текстот е запишан со латинични кодови, пребарувањето на кирилица не наоѓа ништо, а читачите на екран и преводот не ги читаат правилно.', en: 'The budget and the final account say how much money the municipality has and what it is spent on. When the text is stored as Latin codes, a search in Cyrillic finds nothing, and screen readers and translation do not read it properly.' },
    who: { mk: 'Секој жител што бара податок за парите на општината, и слепите жители.', en: 'Any resident looking for a figure about the municipality’s money, and blind residents.' },
  },
  13: {
    headline: { mk: 'Сликите-линкови на насловната немаат име за читачите на екран', en: 'Picture links on the home page have no name for a screen reader' },
    why: { mk: 'До услуги, документи и други институции од насловната се оди преку слики. Кој не гледа, слуша само „линк“ или адреса и не знае што ќе отвори.', en: 'Services, documents and other institutions are reached from the home page through pictures. Someone who cannot see hears only “link” or an address and does not know what it will open.' },
    who: { mk: 'Слепите и слабовидите жители што користат читач на екран.', en: 'Blind and partially sighted residents who use a screen reader.' },
  },
  16: {
    headline: { mk: 'Прикриена скрипта вчитува код од надворешна адреса', en: 'A disguised script loads code from an outside address' },
    why: { mk: 'Прелистувачот на секој посетител бара код од адреса што не е на општината. Што ќе добие посетителот одлучува тој што ја држи адресата, а не општината.', en: 'Every visitor’s browser asks for code from an address that is not the municipality’s. What the visitor receives is decided by whoever holds that address, not by the municipality.' },
    who: { mk: 'Секој што отвора страница на сајтот.', en: 'Anyone who opens a page of the site.' },
  },
  8: {
    headline: { mk: 'Не најдовме записници од седниците на Советот', en: 'No minutes of Council sessions were found' },
    why: { mk: 'Жител што сака да знае што се рекло и како се гласало на седница не може да го прочита тоа на сајтот. Страницата за одлуки има само акти од 2024.', en: 'A resident who wants to know what was said and how the vote went at a session cannot read it on the site. The decisions page has only acts of 2024.' },
    who: { mk: 'Жителите, новинарите и советниците.', en: 'Residents, journalists and councillors.' },
  },
  28: {
    headline: { mk: "Во училишта не е објавено кому да се пријави злоупотреба", en: "Schools do not publish whom to report wrongdoing to" },
    why: { mk: "Вработен или родител што забележал злоупотреба во училиште треба да знае кому безбедно да му каже.", en: "An employee or parent who notices wrongdoing at a school needs to know whom to tell safely." },
    who: { mk: "Вработените во училиштата, учениците и родителите.", en: "School staff, pupils and parents." },
  },
  32: {
    headline: { mk: "Линк од насловната не води до страница што работи", en: "A home-page link does not lead to a working page" },
    why: { mk: "Жител што сака да провери каков е воздухот добива празна страница.", en: "A resident who wants to check the air gets an empty page." },
    who: { mk: "Жителите на Кисела Вода.", en: "People who live in Kisela Voda." },
  },
  34: {
    headline: { mk: "Ребалансот на буџетот не е објавен како вест", en: "The budget revision was not announced as news" },
    why: { mk: "Измената менува за што се трошат парите во годината. Кој чита само вести не дознава дека е сменет буџетот.", en: "A change alters what the year’s money is spent on. Someone who reads only the news does not learn that the budget changed." },
    who: { mk: "Сите жители на општината.", en: "Everyone who lives in the municipality." },
  },
}
