import type { Town } from '../../town/types'

const C = 'https://www.centar.gov.mk'
const NA = { t1: 'not-assessed', t3: 'not-assessed', t4: 'not-assessed', t5: 'not-assessed' } as const

/**
 * The legibility scorecard for Centar. Measured on 17 Dec 2026 from five files downloaded that day from centar.gov.mk (nothing is kept):
 * every page was read with a PDF text extractor and counted as "readable" when it yields Cyrillic words (a page with no text, or text in
 * other letters, is not). Only test T2 (real text) was measured; the others stay 'not-assessed'. The numbers match findings 1 and 2.
 */
export const LEGIBILITY: NonNullable<Town['legibility']> = {
  checked: '2026-12-17',
  items: [
    { id: 'budget2026', name: { mk: 'Буџет за 2026', en: 'Budget for 2026' }, format: { mk: 'PDF, 78 страници, 12,0 MB', en: 'PDF, 78 pages, 12.0 MB' },
      facts: { mk: '0 од 78 страници имаат читлив текст: сите се слики без текст.', en: '0 of 78 pages have readable text: all are pictures with no text.' },
      url: `${C}/sites/default/files/medika/doc/budet-na-opshtina-centar-skopje-2026-godina.pdf`, finding: 1, ...NA, t2: 'fail' },
    { id: 'account2025', name: { mk: 'Завршна сметка за 2025', en: 'Final account for 2025' }, format: { mk: 'PDF, 58 страници, 8,1 MB', en: 'PDF, 58 pages, 8.1 MB' },
      facts: { mk: '0 од 58 страници имаат читлив текст: сите се слики без текст.', en: '0 of 58 pages have readable text: all are pictures with no text.' },
      url: `${C}/sites/default/files/2026-05/zavrshna-smetka-na-opshtina-centar-skopje-za-2025-godina.pdf`, finding: 2, ...NA, t2: 'fail' },
    { id: 'report2025', name: { mk: 'Годишен извештај за 2025', en: 'Annual report for 2025' }, format: { mk: 'PDF, 62 страници, 4,4 MB', en: 'PDF, 62 pages, 4.4 MB' },
      facts: { mk: '60 од 62 страници имаат читлив текст; 2 страници се слики без текст.', en: '60 of 62 pages have readable text; 2 pages are pictures with no text.' },
      url: `${C}/sites/default/files/medika/doc/godishen-izveshtaj-na-opshtina-centar-skopje-za-2025-godina.pdf`, finding: 2, ...NA, t2: 'partial' },
    { id: 'citizens2025', name: { mk: 'Граѓански буџет за 2025', en: 'Citizens’ budget for 2025' }, format: { mk: 'PDF, 22 страници, 0,9 MB', en: 'PDF, 22 pages, 0.9 MB' },
      facts: { mk: '22 од 22 страници имаат читлив текст.', en: '22 of 22 pages have readable text.' },
      url: `${C}/sites/default/files/alfa/finansii/gragjanski-budzet-2025-opstina-centar.pdf`, ...NA, t2: 'pass' },
    { id: 'statute', name: { mk: 'Статут на општината', en: 'Statute of the municipality' }, format: { mk: 'PDF, 38 страници, 0,3 MB', en: 'PDF, 38 pages, 0.3 MB' },
      facts: { mk: '37 од 38 страници имаат читлив текст; 1 страница е слика без текст.', en: '37 of 38 pages have readable text; 1 page is a picture with no text.' },
      url: `${C}/sites/default/files/alfa/doc/statut-opstina-centar.pdf`, ...NA, t2: 'partial' },
  ],
}
