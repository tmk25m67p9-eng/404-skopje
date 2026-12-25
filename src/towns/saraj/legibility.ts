import type { Town } from '../../town/types'

const S = 'https://saraj.gov.mk/wp-content/uploads'
const NA = { t1: 'not-assessed', t3: 'not-assessed', t4: 'not-assessed', t5: 'not-assessed' } as const

/**
 * The legibility scorecard for Saraj. Measured on 18 Dec 2026 from files downloaded that day from saraj.gov.mk (nothing is kept):
 * every page was read with a PDF text extractor and counted as "readable" when it yields text (a page with no text is not). Only test T2
 * (real text) was measured; the others stay 'not-assessed'. The numbers match findings 1 and 2. The 2026 draft has text, but copying it out
 * gives broken letters, so it is marked "partial" although every page has text.
 */
export const LEGIBILITY: NonNullable<Town['legibility']> = {
  checked: '2026-12-18',
  items: [
    { id: 'budget2024', name: { mk: 'Буџет за 2024', en: 'Budget for 2024' }, format: { mk: 'PDF, 19 страници, 2,9 MB', en: 'PDF, 19 pages, 2.9 MB' },
      facts: { mk: '0 од 19 страници имаат текст што се пребарува: сите се слики.', en: '0 of 19 pages have searchable text: all are pictures.' },
      url: `${S}/2023/12/Buxheti-2024-shqip.pdf`, finding: 1, ...NA, t2: 'fail' },
    { id: 'account2024', name: { mk: 'Завршна сметка за 2024', en: 'Final account for 2024' }, format: { mk: 'PDF, 6 страници, 1,9 MB', en: 'PDF, 6 pages, 1.9 MB' },
      facts: { mk: '0 од 6 страници имаат текст што се пребарува: сите се слики.', en: '0 of 6 pages have searchable text: all are pictures.' },
      url: `${S}/2025/10/Llogaria-perfundimtare-2024-.pdf`, finding: 2, ...NA, t2: 'fail' },
    { id: 'calendar', name: { mk: 'Буџетски календар', en: 'Budget calendar' }, format: { mk: 'PDF, 1 страница, 0,5 MB', en: 'PDF, 1 page, 0.5 MB' },
      facts: { mk: '0 од 1 страница има текст што се пребарува.', en: '0 of 1 page has searchable text.' },
      url: `${S}/2025/10/Kalendari-Buxhetor.pdf`, finding: 1, ...NA, t2: 'fail' },
    { id: 'draft2026', name: { mk: 'Предлог-буџет за 2026', en: 'Draft budget for 2026' }, format: { mk: 'PDF, 6 страници, 34 KB', en: 'PDF, 6 pages, 34 KB' },
      facts: { mk: 'Сите 6 страници имаат текст, но при копирање буквите се нечитливи (на пр. „T~“ за „të“).', en: 'All 6 pages have text, but the letters come out broken when copied (for example “T~” for “të”).' },
      url: `${S}/2024/12/buxhet-2026.pdf`, finding: 1, ...NA, t2: 'partial' },
    { id: 'citizens2024', name: { mk: 'Граѓански буџет за 2024', en: 'Citizens’ budget for 2024' }, format: { mk: 'PDF, 19 страници, 0,8 MB', en: 'PDF, 19 pages, 0.8 MB' },
      facts: { mk: '19 од 19 страници имаат текст.', en: '19 of 19 pages have text.' },
      url: `${S}/2024/07/Граѓански-буџет-на-општина-Сарај-за-2024-година.pdf`, ...NA, t2: 'pass' },
    { id: 'statute', name: { mk: 'Статут на општината (2016)', en: 'Statute of the municipality (2016)' }, format: { mk: 'PDF, 34 страници, 0,8 MB', en: 'PDF, 34 pages, 0.8 MB' },
      facts: { mk: '32 од 34 страници имаат текст; 2 страници се слики без текст.', en: '32 of 34 pages have text; 2 pages are pictures with no text.' },
      url: `${S}/2023/07/Statuti-i-Komunes-se-Sarajit-2016.pdf`, ...NA, t2: 'partial' },
  ],
}
