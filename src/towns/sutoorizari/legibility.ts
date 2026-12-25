import type { Town } from '../../town/types'

const S = 'https://sutoorizari.gov.mk/wp-content/uploads'
const NA = { t1: 'not-assessed', t3: 'not-assessed', t4: 'not-assessed', t5: 'not-assessed' } as const

/**
 * The legibility scorecard for Šuto Orizari. Measured on 18 Dec 2026 from files downloaded that day from sutoorizari.gov.mk (nothing is kept):
 * every page was read with a PDF text extractor and counted as "readable" when it yields Cyrillic words (a page with no text, or text in
 * Latin letters from an old font, is not). Only test T2 (real text) was measured; the others stay 'not-assessed'. The numbers match findings 1 to 5.
 */
export const LEGIBILITY: NonNullable<Town['legibility']> = {
  checked: '2026-12-18',
  items: [
    { id: 'budget2026', name: { mk: 'Буџет за 2026', en: 'Budget for 2026' }, format: { mk: 'PDF, 72 страници, 20 MB', en: 'PDF, 72 pages, 20 MB' },
      facts: { mk: '0 од 72 страници имаат текст што се пребарува: сите се слики.', en: '0 of 72 pages have searchable text: all are pictures.' },
      url: `${S}/2026/06/BUDZET2026-SKEN_compressed-1.pdf`, finding: 1, ...NA, t2: 'fail' },
    { id: 'rebalance2-2026', name: { mk: 'Втор ребаланс на буџетот за 2026', en: 'Second revision of the 2026 budget' }, format: { mk: 'PDF, 83 страници, 11 MB', en: 'PDF, 83 pages, 11 MB' },
      facts: { mk: '5 од 83 страници имаат текст што се пребарува; 78 се слики.', en: '5 of 83 pages have searchable text; 78 are pictures.' },
      url: `${S}/2026/11/%D1%86%D0%B5%D0%BB-%D1%80%D0%B5%D0%B1%D0%B0%D0%BB%D0%B0%D0%BD%D1%81-2-%D1%81%D0%BA%D0%B5%D0%BD%D0%B8%D1%80%D0%B0%D0%BD-1_compressed.pdf`, finding: 1, ...NA, t2: 'partial' },
    { id: 'budget2025', name: { mk: 'Буџет за 2025', en: 'Budget for 2025' }, format: { mk: 'PDF, 32 страници, 1 MB', en: 'PDF, 32 pages, 1 MB' },
      facts: { mk: '0 од 32 страници имаат текст со кирилица: 29 имаат текст само со латинични кодови од стар фонт, 3 се слики.', en: '0 of 32 pages have Cyrillic text: 29 have text only as Latin codes from an old font, 3 are pictures.' },
      url: `${S}/2025/04/%D0%91%D1%83%D1%9F%D0%B5%D1%82-%D0%BD%D0%B0-%D0%BE%D0%BF%D1%88%D1%82%D0%B8%D0%BD%D0%B0-%D0%A8%D1%83%D1%82%D0%BE-%D0%9E%D1%80%D0%B8%D0%B7%D0%B0%D1%80%D0%B8-2025.pdf`, finding: 1, ...NA, t2: 'fail' },
    { id: 'account2025', name: { mk: 'Завршна сметка за 2025', en: 'Final account for 2025' }, format: { mk: 'PDF, 73 страници, 1 MB', en: 'PDF, 73 pages, 1 MB' },
      facts: { mk: '3 од 73 страници имаат текст со кирилица; 70 имаат текст само со латинични кодови од стар фонт.', en: '3 of 73 pages have Cyrillic text; 70 have text only as Latin codes from an old font.' },
      url: `${S}/2026/04/%D0%97%D0%B0%D0%B2%D1%80%D1%88%D0%BD%D0%B0-%D1%81%D0%BC%D0%B5%D1%82%D0%BA%D0%B0-%D0%BD%D0%B0-%D0%BE%D0%BF%D1%88%D1%82%D0%B8%D0%BD%D0%B0-%D0%A8%D1%83%D1%82%D0%BE-%D0%9E%D1%80%D0%B8%D0%B7%D1%80%D0%B8-%D0%B7%D0%B0-2025.pdf`, finding: 2, ...NA, t2: 'fail' },
    { id: 'q1-2026', name: { mk: 'Квартален извештај, прв квартал 2026', en: 'Quarterly report, first quarter 2026' }, format: { mk: 'PDF, 4 страници, 1,9 MB', en: 'PDF, 4 pages, 1.9 MB' },
      facts: { mk: '0 од 4 страници имаат текст што се пребарува: сите се слики.', en: '0 of 4 pages have searchable text: all are pictures.' },
      url: `${S}/2026/06/PRV-KVARTAL-2026.pdf`, finding: 5, ...NA, t2: 'fail' },
    { id: 'q4-2025', name: { mk: 'Квартален извештај, четврти квартал 2025', en: 'Quarterly report, fourth quarter 2025' }, format: { mk: 'PDF, 4 страници, 1,7 MB', en: 'PDF, 4 pages, 1.7 MB' },
      facts: { mk: '0 од 4 страници имаат текст што се пребарува: сите се слики.', en: '0 of 4 pages have searchable text: all are pictures.' },
      url: `${S}/2026/06/CETVRT-KVARTAL2025.pdf`, finding: 5, ...NA, t2: 'fail' },
    { id: 'gazette-oct-2026', name: { mk: 'Службен гласник, октомври 2026', en: 'Official gazette, October 2026' }, format: { mk: 'PDF, 202 страници, 14 MB', en: 'PDF, 202 pages, 14 MB' },
      facts: { mk: '106 од 202 страници имаат текст што се пребарува; 96 се слики.', en: '106 of 202 pages have searchable text; 96 are pictures.' },
      url: `${S}/2026/11/%D0%A1%D0%BB.%D0%93%D0%BB%D0%B0%D1%81%D0%BD%D0%B8%D0%BA-%D0%B7%D0%B0-%D0%BC-%D0%9E%D0%BA%D1%82%D0%BE%D0%BC%D0%B2%D1%80%D0%B8_compressed.pdf`, finding: 3, ...NA, t2: 'partial' },
    { id: 'statute', name: { mk: 'Статут на општината', en: 'Statute of the municipality' }, format: { mk: 'PDF, 19 страници, 16 MB', en: 'PDF, 19 pages, 16 MB' },
      facts: { mk: '0 од 19 страници имаат текст што се пребарува: сите се слики.', en: '0 of 19 pages have searchable text: all are pictures.' },
      url: `${S}/2026/03/%D0%A1%D0%A2%D0%90%D0%A2%D0%A3%D0%A2-%D0%9D%D0%90-%D0%9E%D0%9F%D0%A8%D0%A2%D0%98%D0%9D%D0%90-2.pdf`, finding: 4, ...NA, t2: 'fail' },
  ],
}
