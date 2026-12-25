import type { Town } from '../../town/types'

const S = 'https://skopje.gov.mk'
const NA = { t1: 'not-assessed', t3: 'not-assessed', t4: 'not-assessed', t5: 'not-assessed' } as const

/**
 * The legibility scorecard for the City of Skopje. Measured on 18 Dec 2026 from files downloaded that day from skopje.gov.mk (nothing is kept):
 * every page was read with a PDF text extractor and counted as "readable" when it yields text. Only test T2 (real text) was measured; the others stay 'not-assessed'.
 * The numbers match findings 1 and 2. The other final accounts were not downloaded.
 */
export const LEGIBILITY: NonNullable<Town['legibility']> = {
  checked: '2026-12-18',
  items: [
    { id: 'budget2026', name: { mk: "Буџет за 2026", en: "Budget for 2026" }, format: { mk: "PDF, 66 страници, 26 MB", en: "PDF, 66 pages, 26 MB" },
      facts: { mk: '0 од 66 страници имаат текст што се пребарува: сите се слики.', en: '0 of 66 pages have searchable text: all are pictures.' },
      url: `${S}/media/11802/budzet-2026-g.pdf`, finding: 1, ...NA, t2: 'fail' },
    { id: 'budget2025', name: { mk: "Буџет за 2025", en: "Budget for 2025" }, format: { mk: "PDF, 66 страници, 27 MB", en: "PDF, 66 pages, 27 MB" },
      facts: { mk: '0 од 66 страници имаат текст што се пребарува: сите се слики.', en: '0 of 66 pages have searchable text: all are pictures.' },
      url: `${S}/media/11429/budzet-na-grad-skopje-2025.pdf`, finding: 1, ...NA, t2: 'fail' },
    { id: 'reb1', name: { mk: "Изменување на буџетот за 2026 (март 2026)", en: "Amendment to the 2026 budget (March 2026)" }, format: { mk: "PDF, 60 страници, 20 MB", en: "PDF, 60 pages, 20 MB" },
      facts: { mk: '0 од 60 страници имаат текст што се пребарува: сите се слики.', en: '0 of 60 pages have searchable text: all are pictures.' },
      url: `${S}/media/11972/izmeni-i-dopolnuvanja-na-budzet-na-grad-skopje-za-2026-mk.pdf`, finding: 1, ...NA, t2: 'fail' },
    { id: 'reb2', name: { mk: 'Изменување на буџетот за 2026 (31.08.2026)', en: 'Amendment to the 2026 budget (31 Aug 2026)' }, format: { mk: 'PDF, 61 страница, 18 MB', en: 'PDF, 61 pages, 18 MB' },
      facts: { mk: '0 од 61 страница имаат текст што се пребарува: сите се слики.', en: '0 of 61 pages have searchable text: all are pictures.' },
      url: `${S}/media/12223/0-изменување-и-дополнување-на-буџетот-на-град-скопје-за-2026-31082026.pdf`, finding: 1, ...NA, t2: 'fail' },
    { id: 'reb3', name: { mk: "Изменување на буџетот за 2026 (05.11.2026)", en: "Amendment to the 2026 budget (5 Nov 2026)" }, format: { mk: "PDF, 62 страници, 19 MB", en: "PDF, 62 pages, 19 MB" },
      facts: { mk: '0 од 62 страници имаат текст што се пребарува: сите се слики.', en: '0 of 62 pages have searchable text: all are pictures.' },
      url: `${S}/media/12330/скениран-ребаланс-октомври-2026.pdf`, finding: 1, ...NA, t2: 'fail' },
    { id: 'annual2025', name: { mk: "Годишна сметка за 2025", en: "Annual account for 2025" }, format: { mk: "PDF, 47 страници, 12 MB", en: "PDF, 47 pages, 12 MB" },
      facts: { mk: '0 од 47 страници имаат текст што се пребарува: сите се слики.', en: '0 of 47 pages have searchable text: all are pictures.' },
      url: `${S}/media/11948/godisna-smetka-na-budzetot-na-grad-skopje-za-2025-godina.pdf`, finding: 2, ...NA, t2: 'fail' },
    { id: 'q3-2026', name: { mk: 'Извештај за извршување на буџетот, трет квартал 2026', en: 'Budget-execution report, third quarter 2026' }, format: { mk: 'PDF, 22 страници, 2,8 MB', en: 'PDF, 22 pages, 2.8 MB' },
      facts: { mk: '20 од 22 страници имаат текст, на кирилица.', en: '20 of 22 pages have text, in Cyrillic.' },
      url: `${S}/media/12328/квартален-извештај-за-извршување-на-буџетот-на-град-скопје-0101-30092026.pdf`, finding: 3, ...NA, t2: 'pass' },
    { id: 'q4-2025', name: { mk: 'Извештај за извршување на буџетот, 2025 година', en: 'Budget-execution report, year 2025' }, format: { mk: 'PDF, 20 страници, 2,5 MB', en: 'PDF, 20 pages, 2.5 MB' },
      facts: { mk: '19 од 20 страници имаат текст, на кирилица.', en: '19 of 20 pages have text, in Cyrillic.' },
      url: `${S}/media/11831/kvartalen-izvestaj-na-grad-skopje-za-cetvrt-kvartal-2025.pdf`, ...NA, t2: 'pass' },
  ],
}
