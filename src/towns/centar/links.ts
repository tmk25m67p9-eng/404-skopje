import type { NamedLink } from '../../town/types'

/** Links our texts call by name, with the address each had on 23 December 2026. How it works: src/text/links.ts. */
export const LINKS: NamedLink[] = [
  { say: ['линкот „Мој буџет“', '“My budget” link'], url: 'https://mojbudzet.centar.gov.mk/' },
  { say: ['линкот „Контакт“ на листата', '“Contact” link on the list'], url: 'https://www.centar.gov.mk/sloboden-pristap-informacii/informacii-javen-karakter' },
  { say: ['линкот „Програми“', '“Programmes” link'], url: 'https://centarjadro.mk/programi' },
  { say: ['линкот „Контакт центар: 072/251-251“', 'link “Contact centre: 072/251-251”'], none: 'it dials a telephone number, and the finding is that it is the wrong one' },
  { say: ['“scroll down” link'], none: 'a button that moves the page, not a link to another page' },
]
