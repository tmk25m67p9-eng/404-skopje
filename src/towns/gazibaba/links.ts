import type { NamedLink } from '../../town/types'

/** Links our texts call by name, with the address each had on 23 December 2026. How it works: src/text/links.ts. */
export const LINKS: NamedLink[] = [
  { say: ['„Секретар“', '“Secretary”'], url: 'https://gazibaba.gov.mk/?page_id=1825' },
  { say: ['една страница „Раководител“', 'one “Head” page'], url: 'https://gazibaba.gov.mk/?page_id=1852' },
  { say: ['„Регулатива ОУ и ДГ“', '“Regulations for schools and kindergartens”'], url: 'https://gazibaba.gov.mk/zakonska-regulativa-ou-i-detski-gradinki/' },
  { say: ['„Јавни набавки“ од насловната', 'the “Public procurement” link'], url: 'https://gazibaba.gov.mk/javni-nabavki' },
  { say: ['„Веб портал“', '“Web portal”'], url: 'https://grigorprlicev.edu.mk/' },
]
