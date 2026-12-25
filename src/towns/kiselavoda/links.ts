import type { NamedLink } from '../../town/types'

/** Links our texts call by name, with the address each had on 23 December 2026. How it works: src/text/links.ts. */
export const LINKS: NamedLink[] = [
  { say: ['линкот „Годишна програма“ на насловната', '“Annual programme” link on the home page'], url: 'https://ooupartenijazografski.edu.mk/wp-content/uploads/2021/04/Godisna-programa-2020-21-compressed.pdf' },
  { say: ['„Годишна програма 2026/2027“', '“Annual programme 2026/2027”'], url: 'https://klimentohridskidracevo.edu.mk/%D0%B3%D0%BE%D0%B4%D0%B8%D1%88%D0%BD%D0%B0-%D0%BF%D1%80%D0%BE%D0%B3%D1%80%D0%B0%D0%BC%D0%B0-2022-2023-2/' },
  { say: ['„Годишен финансиски план 2022г“', '“Annual financial plan 2022”'], url: 'https://klimentohridskidracevo.edu.mk/%D0%B3%D0%BE%D0%B4%D0%B8%D1%88%D0%B5%D0%BD-%D1%84%D0%B8%D0%BD%D0%B0%D0%BD%D1%81%D0%B8%D1%81%D0%BA%D0%B8-%D0%BF%D0%BB%D0%B0%D0%BD/' },
  { say: ['„8 Март“ има линк „Годишна програма“', '“8 Mart” has a link “Annual programme”'], url: 'https://www.jdg-8mart-skopje.org.mk/index.php/za-nas/godisna-programa' },
  { say: ['„Весели Цветови“ има линк „Годишна програма“', '“Veseli Cvetovi” has a link “Annual programme”'], url: 'https://www.veselicvetovi.mk/index.php/programa/programa' },
  { say: ['“Administration” links'], none: 'the advice is to make them links; they are not links yet' },
]
