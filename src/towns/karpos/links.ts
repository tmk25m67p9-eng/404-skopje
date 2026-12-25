import type { NamedLink } from '../../town/types'

/** Links our texts call by name, with the address each had on 23 December 2026. How it works: src/text/links.ts. */
export const LINKS: NamedLink[] = [
  { say: ['банерот „Моја картичка“', '„Мојата картичка“', '“My card” banner', '“My card” leads to an address with no website, and'], url: 'https://mojkarpos.mk/' },
  { say: ['„Пријави проблем“', '“Report a problem”'], url: 'http://pp.e-uslugi.mk/kp/index.php' },
  { say: ['„Пријави.мк“', '„Prijavi.mk“', '“Prijavi.mk”'], url: 'https://mk.prijavi.mk/' },
  { say: ['линкот „Архива“', '“Archive” link'], url: 'http://arhiva.karpos.gov.mk/kategorija/vesti' },
]
