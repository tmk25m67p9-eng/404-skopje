import type { Town } from '../../town/types'

const A = 'https://aerodrom.gov.mk/wp-content/uploads'
const NA = { t1: 'not-assessed', t3: 'not-assessed', t4: 'not-assessed', t5: 'not-assessed' } as const

/**
 * The legibility scorecard for Aerodrom. Measured on 18 Dec 2026 from files downloaded that day from aerodrom.gov.mk (nothing is kept;
 * docs/unattended/downloads/aerodrom.csv): every page was read with a PDF text extractor and counted as "readable" when it yields Cyrillic
 * words (a page with no text, or text only in Latin letters, is not). Only test T2 (real text) was measured; the others stay 'not-assessed'.
 * The numbers match findings 1, 2 and 6. Written by an unattended run, NOT reviewed.
 */
export const LEGIBILITY: NonNullable<Town['legibility']> = {
  checked: '2026-12-18',
  items: [
    { id: 'budget2026', name: { mk: 'Буџет за 2026: биланси и посебен дел', en: 'Budget for 2026: balances and special part' }, format: { mk: 'PDF, 3 датотеки, 27 страници', en: 'PDF, 3 files, 27 pages' },
      facts: { mk: '0 од 27 страници се пребаруваат на кирилица: текстот е со латинични кодови од стар фонт.', en: '0 of 27 pages can be searched in Cyrillic: the text is stored as Latin codes from an old font.' },
      url: `${A}/2026/03/07a-Bilans-PosebenDel-Rash_B26-Potst_-26_12_2025.pdf`, finding: 6, ...NA, t2: 'fail' },
    { id: 'rebalance1', name: { mk: 'Прв ребаланс 2026: посебен дел', en: 'First revision 2026: special part' }, format: { mk: 'PDF, 35 страници, 2,9 MB', en: 'PDF, 35 pages, 2.9 MB' },
      facts: { mk: '0 од 35 страници се пребаруваат на кирилица: текстот е со латинични кодови.', en: '0 of 35 pages can be searched in Cyrillic: the text is stored as Latin codes.' },
      url: `${A}/2026/07/07-PosebenDel-STAVKA-1REB.26-09.07.2026.pdf`, finding: 6, ...NA, t2: 'fail' },
    { id: 'rebalance2', name: { mk: 'Предлог за втор ребаланс 2026', en: 'Proposal for the second revision 2026' }, format: { mk: 'PDF, 43 страници, 2,7 MB', en: 'PDF, 43 pages, 2.7 MB' },
      facts: { mk: '6 од 43 страници се пребаруваат на кирилица; другите 37 се со латинични кодови.', en: '6 of 43 pages can be searched in Cyrillic; the other 37 are stored as Latin codes.' },
      url: `${A}/2026/11/%D0%9F%D1%80%D0%B5%D0%B4%D0%BB%D0%BE%D0%B3-%D0%B7%D0%B0-%D0%B2%D1%82%D0%BE%D1%80-%D1%80%D0%B5%D0%B1%D0%B0%D0%BB%D0%B0%D0%BD%D1%81-%D0%BD%D0%B0-%D0%B1%D1%83%D1%9F%D0%B5%D1%82-2026.pdf`, finding: 6, ...NA, t2: 'partial' },
    { id: 'budget2027', name: { mk: 'Предлог-буџет за 2027', en: 'Draft budget for 2027' }, format: { mk: 'PDF, 74 страници, 3,0 MB', en: 'PDF, 74 pages, 3.0 MB' },
      facts: { mk: '22 од 74 страници се пребаруваат на кирилица; 46 се со латинични кодови, 6 немаат текст.', en: '22 of 74 pages can be searched in Cyrillic; 46 are stored as Latin codes, 6 have no text.' },
      url: `${A}/2026/12/%D0%9F%D1%80%D0%B5%D0%B4%D0%BB%D0%BE%D0%B3-%D0%B1%D1%83%D1%9F%D0%B5%D1%82-%D0%BD%D0%B0-%D0%9E%D0%BF%D1%88%D1%82%D0%B8%D0%BD%D0%B0-%D0%90%D0%B5%D1%80%D0%BE%D0%B4%D1%80%D0%BE%D0%BC-%D0%B7%D0%B0-2027.pdf`, finding: 6, ...NA, t2: 'partial' },
    { id: 'quarterly2025', name: { mk: 'Квартален извештај за 2025', en: 'Quarterly report for 2025' }, format: { mk: 'PDF, 20 страници, 5,7 MB', en: 'PDF, 20 pages, 5.7 MB' },
      facts: { mk: '0 од 20 страници се пребаруваат на кирилица: 8 се слики, 12 се со латинични кодови.', en: '0 of 20 pages can be searched in Cyrillic: 8 are pictures, 12 are stored as Latin codes.' },
      url: `${A}/2026/09/%D0%9A%D0%B2%D0%B0%D1%80%D1%82%D0%B0%D0%BB%D0%B5%D0%BD-%D0%B8%D0%B7%D0%B2%D0%B5%D1%88%D1%82%D0%B0%D1%98-2025.pdf`, finding: 1, ...NA, t2: 'fail' },
    { id: 'accounts2025', name: { mk: 'Годишна сметка за 2025 (4 од 18 датотеки)', en: 'Annual account for 2025 (4 of 18 files)' }, format: { mk: 'PDF, 4 датотеки, 79 страници, 15,5 MB', en: 'PDF, 4 files, 79 pages, 15.5 MB' },
      facts: { mk: '0 од 79 страници имаат текст: сите се слики.', en: '0 of 79 pages have text: all are pictures.' },
      url: `${A}/2026/03/%D0%93%D0%BE%D0%B4%D0%B8%D1%88%D0%BDa-%D1%81%D0%BC%D0%B5%D1%82%D0%BAa-%D0%B7%D0%B0-2025-%D0%B3%D0%BE%D0%B4%D0%B8%D0%BD%D0%B0-1.pdf`, finding: 2, ...NA, t2: 'fail' },
    { id: 'accounts2024', name: { mk: 'Годишна сметка за 2024', en: 'Annual account for 2024' }, format: { mk: 'PDF, 189 страници, 39,8 MB', en: 'PDF, 189 pages, 39.8 MB' },
      facts: { mk: '0 од 189 страници имаат текст: сите се слики.', en: '0 of 189 pages have text: all are pictures.' },
      url: `${A}/2026/09/%D0%93%D0%BE%D0%B4%D0%B8%D1%88%D0%BD%D0%B0-%D1%81%D0%BC%D0%B5%D1%82%D0%BA%D0%B0-2024.pdf`, finding: 2, ...NA, t2: 'fail' },
    { id: 'final2025', name: { mk: 'Завршна сметка на буџетот за 2025', en: 'Final account of the budget for 2025' }, format: { mk: 'PDF, 4 страници, 0,7 MB', en: 'PDF, 4 pages, 0.7 MB' },
      facts: { mk: '4 од 4 страници се читливи (одлуката; табелите се во гласникот и во годишната сметка).', en: '4 of 4 pages are readable (the decision; the tables are in the gazette and the annual account).' },
      url: `${A}/2026/09/00-Zavrsna-s-ka-2025-10.03.2026.pdf`, ...NA, t2: 'pass' },
    { id: 'report2025', name: { mk: 'Годишен извештај за 2025', en: 'Annual report for 2025' }, format: { mk: 'PDF, 31 страница, 11,7 MB', en: 'PDF, 31 pages, 11.7 MB' },
      facts: { mk: '30 од 31 страница се читливи; 1 е слика без текст.', en: '30 of 31 pages are readable; 1 is a picture with no text.' },
      url: `${A}/2026/09/%D0%93%D0%BE%D0%B4%D0%B8%D1%88%D0%B5%D0%BD-%D0%B8%D0%B7%D0%B2%D0%B5%D1%88%D1%82%D0%B0%D1%98-2025.pdf`, ...NA, t2: 'partial' },
    { id: 'citizens2026', name: { mk: 'Граѓански буџет за 2026', en: 'Citizens’ budget for 2026' }, format: { mk: 'PDF, 22 страници, 2,1 MB', en: 'PDF, 22 pages, 2.1 MB' },
      facts: { mk: '22 од 22 страници се читливи.', en: '22 of 22 pages are readable.' },
      url: `${A}/2026/10/%D0%93%D1%80%D0%B0%D1%93%D0%B0%D0%BD%D1%81%D0%BA%D0%B8-%D0%B1%D1%83%D1%9F%D0%B5%D1%82-2026.pdf`, ...NA, t2: 'pass' },
    { id: 'explanation2026', name: { mk: 'Образложение на буџетот за 2026', en: 'Explanation of the 2026 budget' }, format: { mk: 'PDF, 19 страници, 1,1 MB', en: 'PDF, 19 pages, 1.1 MB' },
      facts: { mk: '19 од 19 страници се читливи.', en: '19 of 19 pages are readable.' },
      url: `${A}/2026/03/09-Obrazlozenie-B_2026.pdf`, ...NA, t2: 'pass' },
    { id: 'gazette', name: { mk: 'Службен гласник бр. 15, втор дел', en: 'Official gazette no. 15, second part' }, format: { mk: 'PDF, 214 страници, 19,8 MB', en: 'PDF, 214 pages, 19.8 MB' },
      facts: { mk: '214 од 214 страници се читливи.', en: '214 of 214 pages are readable.' },
      url: `${A}/2026/04/%D0%A1%D0%9B%D0%A3%D0%96%D0%91%D0%95%D0%9D-%D0%93%D0%9B%D0%90%D0%A1%D0%9D%D0%98%D0%9A-%D0%91%D0%A0-15_compressed-vtor-del-2.pdf`, ...NA, t2: 'pass' },
  ],
}
