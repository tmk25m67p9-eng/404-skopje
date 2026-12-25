import type { Town } from '../../town/types'
import { BUDGET_PDF } from './budget'

const S = 'https://cair.gov.mk/wp-content/uploads'
const NA = { t1: 'not-assessed', t3: 'not-assessed', t4: 'not-assessed', t5: 'not-assessed' } as const

/**
 * The legibility scorecard for Čair. Measured on 22 Dec 2026 from files downloaded with permission (they stay in kit/cache, which git ignores):
 * every page was read with a PDF text extractor and counted as "readable" when it yields words. Only test T2 (real text) was measured.
 */
export const LEGIBILITY: NonNullable<Town['legibility']> = {
  checked: '2026-12-22',
  items: [
    { id: 'budget2026', name: { mk: 'Буџет за 2026', en: 'Budget for 2026' }, format: { mk: 'PDF, 42 страници, 0,6 MB', en: 'PDF, 42 pages, 0.6 MB' },
      facts: { mk: '0 од 42 страници имаат текст што се пребарува: сите се слики.', en: '0 of 42 pages have searchable text: all are pictures.' },
      url: BUDGET_PDF, finding: 22, ...NA, t2: 'fail' },
    { id: 'account2023', name: { mk: 'Завршна сметка за 2023', en: 'Final account for 2023' }, format: { mk: 'PDF, 36 страници, 0,5 MB', en: 'PDF, 36 pages, 0.5 MB' },
      facts: { mk: '0 од 36 страници имаат текст што се пребарува: сите се слики.', en: '0 of 36 pages have searchable text: all are pictures.' },
      url: `${S}/2024/06/Llogaria-perfundimtare-2023.pdf`, finding: 3, ...NA, t2: 'fail' },
    { id: 'q4-2023', name: { mk: 'Квартален извештај, четврти квартал 2023', en: 'Quarterly report, fourth quarter 2023' }, format: { mk: 'PDF, 4 страници, 0,4 MB', en: 'PDF, 4 pages, 0.4 MB' },
      facts: { mk: '0 од 4 страници имаат текст што се пребарува: сите се слики.', en: '0 of 4 pages have searchable text: all are pictures.' },
      url: `${S}/2024/10/kvartal-4-2023.pdf`, ...NA, t2: 'fail' },
    { id: 'q3-2023', name: { mk: 'Квартален извештај, трет квартал 2023', en: 'Quarterly report, third quarter 2023' }, format: { mk: 'PDF, 4 страници, 0,4 MB', en: 'PDF, 4 pages, 0.4 MB' },
      facts: { mk: '0 од 4 страници имаат текст што се пребарува: сите се слики.', en: '0 of 4 pages have searchable text: all are pictures.' },
      url: `${S}/2024/10/kvartal-3-2023.pdf`, ...NA, t2: 'fail' },
    { id: 'q2-2023', name: { mk: 'Квартален извештај, втор квартал 2023', en: 'Quarterly report, second quarter 2023' }, format: { mk: 'PDF, 4 страници, 0,4 MB', en: 'PDF, 4 pages, 0.4 MB' },
      facts: { mk: '0 од 4 страници имаат текст што се пребарува: сите се слики.', en: '0 of 4 pages have searchable text: all are pictures.' },
      url: `${S}/2024/10/kvartal-2-2023.pdf`, ...NA, t2: 'fail' },
    { id: 'q1-2023', name: { mk: 'Квартален извештај, прв квартал 2023', en: 'Quarterly report, first quarter 2023' }, format: { mk: 'PDF, 5 страници, 0,3 MB', en: 'PDF, 5 pages, 0.3 MB' },
      facts: { mk: '0 од 5 страници имаат текст што се пребарува: сите се слики.', en: '0 of 5 pages have searchable text: all are pictures.' },
      url: `${S}/2024/10/kvartal-1-2023.pdf`, ...NA, t2: 'fail' },
    { id: 'gazette14-2026', name: { mk: 'Службен гласник бр. 14 од 2026', en: 'Official gazette no. 14 of 2026' }, format: { mk: 'PDF, 28 страници, 0,7 MB', en: 'PDF, 28 pages, 0.7 MB' },
      facts: { mk: 'Сите 28 страници имаат текст што се пребарува.', en: 'All 28 pages have searchable text.' },
      url: `${S}/2026/12/Fleta-Zyrtare-nr.14.pdf`, ...NA, t2: 'pass' },
    { id: 'budget2025', name: { mk: 'Буџет за 2025', en: 'Budget for 2025' }, format: { mk: 'PDF, 33 страници, 0,6 MB', en: 'PDF, 33 pages, 0.6 MB' },
      facts: { mk: '0 од 33 страници имаат текст што се пребарува: сите се слики.', en: '0 of 33 pages have searchable text: all are pictures.' },
      url: `${S}/2025/02/%D0%91%D0%A3%D0%8F%D0%95%D0%A2-%D0%9D%D0%90-%D0%9E%D0%9F%D0%A8%D0%A2%D0%98%D0%9D%D0%90-2025.pdf`, ...NA, t2: 'fail' },
    { id: 'budget2024', name: { mk: 'Буџет за 2024', en: 'Budget for 2024' }, format: { mk: 'PDF, 37 страници, 0,5 MB', en: 'PDF, 37 pages, 0.5 MB' },
      facts: { mk: '0 од 37 страници имаат текст што се пребарува: сите се слики.', en: '0 of 37 pages have searchable text: all are pictures.' },
      url: `${S}/2024/06/%D0%91%D1%83%D1%9F%D0%B5%D1%82-2024.pdf`, ...NA, t2: 'fail' },
    { id: 'account2021', name: { mk: 'Завршна сметка за 2021', en: 'Final account for 2021' }, format: { mk: 'PDF, 45 страници, 6,9 MB', en: 'PDF, 45 pages, 6.9 MB' },
      facts: { mk: '0 од 45 страници имаат текст што се пребарува: сите се слики.', en: '0 of 45 pages have searchable text: all are pictures.' },
      url: `${S}/2022/12/Llogaria-perfundimtare-2021-%D0%97%D0%B0%D0%B2%D1%80%D1%88%D0%BD%D0%B0-%D1%81%D0%BC%D0%B5%D1%82%D0%BA%D0%B0-2021.pdf`, ...NA, t2: 'fail' },
    { id: 'citizens2024', name: { mk: 'Граѓански буџет за 2024', en: 'Citizens’ budget for 2024' }, format: { mk: 'PDF, 20 страници, 0,7 MB', en: 'PDF, 20 pages, 0.7 MB' },
      facts: { mk: 'Сите 20 страници имаат текст што се пребарува.', en: 'All 20 pages have searchable text.' },
      url: `${S}/2024/08/%D0%93%D1%80%D0%B0%D1%93%D0%B0%D0%BD%D1%81%D0%BA%D0%B8-%D0%B1%D1%83%D1%9F%D0%B5%D1%82-%D0%BD%D0%B0-%D0%BE%D0%BF%D1%88%D1%82%D0%B8%D0%BD%D0%B0-%D0%A7%D0%B0%D0%B8%D1%80-%D0%B7%D0%B0-2024-%D0%B3%D0%BE%D0%B4%D0%B8%D0%BD%D0%B0.pdf`, ...NA, t2: 'pass' },
    { id: 'rules2021', name: { mk: 'Деловник на Советот (2021)', en: 'Council’s rules of procedure (2021)' }, format: { mk: 'PDF, 35 страници, 0,3 MB', en: 'PDF, 35 pages, 0.3 MB' },
      facts: { mk: 'Сите 35 страници имаат текст што се пребарува.', en: 'All 35 pages have searchable text.' },
      url: `${S}/2024/11/RREGULLORJA-E-KESHILLIT-2021-1.pdf`, ...NA, t2: 'pass' },
  ],
}
