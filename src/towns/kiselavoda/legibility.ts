import type { Town } from '../../town/types'

const NA = { t1: 'not-assessed', t3: 'not-assessed', t4: 'not-assessed', t5: 'not-assessed' } as const

/**
 * The legibility scorecard for Kisela Voda. Measured on 21 Dec 2026 from nine files downloaded that day from opstinakiselavoda.gov.mk (it was allowed
 * the download; the files stay only in kit/cache, which git ignores): every page was read with the system's PDF text extractor and counted as "readable" when
 * it yields Cyrillic words; a page with no text (a scan) or with text only in Latin letters (an old font's codes) is not. Only test T2 (real text) was measured:
 * pass = every page readable, partial = at least half, fail = under half; the others stay 'not-assessed'. Finding 12 covers the budgets, accounts, annual report and gazettes.
 * Page counts come from the same reading. Written on 21 Dec 2026, NOT reviewed.
 */
export const LEGIBILITY: NonNullable<Town['legibility']> = {
  checked: '2026-12-21',
  items: [
    { id: 'budget2026', name: { mk: 'Буџет за 2026', en: 'Budget for 2026' }, format: { mk: 'PDF, 39 страници, 2,0 MB', en: 'PDF, 39 pages, 2.0 MB' },
      facts: { mk: '1 од 39 страници се пребаруваат на кирилица: 38 со латинични кодови.', en: '1 of 39 pages can be searched in Cyrillic: 38 stored as Latin codes.' },
      url: 'https://opstinakiselavoda.gov.mk/wp-content/uploads/2026/02/budzet-2026.pdf', finding: 12, ...NA, t2: 'fail' },
    { id: 'revision2026', name: { mk: 'Ребаланс на буџетот за 2026 (измена од 22.5.2026)', en: 'Budget revision for 2026 (change of 22 May 2026)' }, format: { mk: 'PDF, 49 страници, 2,8 MB', en: 'PDF, 49 pages, 2.8 MB' },
      facts: { mk: '1 од 49 страници се пребаруваат на кирилица: 48 со латинични кодови.', en: '1 of 49 pages can be searched in Cyrillic: 48 stored as Latin codes.' },
      url: 'https://opstinakiselavoda.gov.mk/wp-content/uploads/2026/09/reb20261.pdf', finding: 12, ...NA, t2: 'fail' },
    { id: 'budget2025', name: { mk: 'Буџет за 2025', en: 'Budget for 2025' }, format: { mk: 'PDF, 40 страници, 2,1 MB', en: 'PDF, 40 pages, 2.1 MB' },
      facts: { mk: '1 од 40 страници се пребаруваат на кирилица: 39 со латинични кодови.', en: '1 of 40 pages can be searched in Cyrillic: 39 stored as Latin codes.' },
      url: 'https://opstinakiselavoda.gov.mk/wp-content/uploads/2025/02/Budzet2025.pdf', finding: 12, ...NA, t2: 'fail' },
    { id: 'final2025', name: { mk: 'Завршна сметка за 2025', en: 'Final account for 2025' }, format: { mk: 'PDF, 102 страници, 1,3 MB', en: 'PDF, 102 pages, 1.3 MB' },
      facts: { mk: '3 од 102 страници се пребаруваат на кирилица: 99 со латинични кодови.', en: '3 of 102 pages can be searched in Cyrillic: 99 stored as Latin codes.' },
      url: 'https://opstinakiselavoda.gov.mk/wp-content/uploads/2026/07/Zav2025.pdf', finding: 12, ...NA, t2: 'fail' },
    { id: 'annual2025', name: { mk: 'Годишен извештај за 2025', en: 'Annual report for 2025' }, format: { mk: 'PDF, 25 страници, 5,2 MB', en: 'PDF, 25 pages, 5.2 MB' },
      facts: { mk: '7 од 25 страници се пребаруваат на кирилица: 1 со латинични кодови, 17 без текст.', en: '7 of 25 pages can be searched in Cyrillic: 1 stored as Latin codes, 17 with no text.' },
      url: 'https://opstinakiselavoda.gov.mk/wp-content/uploads/2026/07/I.-Godisen-izvestaj-za-2025.pdf', finding: 12, ...NA, t2: 'fail' },
    { id: 'gazette10-2026', name: { mk: 'Службен гласник бр. 10 од 2026', en: 'Official gazette no. 10 of 2026' }, format: { mk: 'PDF, 108 страници, 1,4 MB', en: 'PDF, 108 pages, 1.4 MB' },
      facts: { mk: '61 од 108 страници се пребаруваат на кирилица: 47 со латинични кодови.', en: '61 of 108 pages can be searched in Cyrillic: 47 stored as Latin codes.' },
      url: 'https://opstinakiselavoda.gov.mk/wp-content/uploads/2026/12/Sluzben-glasnik-na-Opstina-Kisela-Voda-br.-10-2026.pdf', finding: 12, ...NA, t2: 'partial' },
    { id: 'gazette1-2026', name: { mk: 'Службен гласник бр. 1 од 2026', en: 'Official gazette no. 1 of 2026' }, format: { mk: 'PDF, 232 страници, 1,9 MB', en: 'PDF, 232 pages, 1.9 MB' },
      facts: { mk: '193 од 232 страници се пребаруваат на кирилица: 38 со латинични кодови, 1 без текст.', en: '193 of 232 pages can be searched in Cyrillic: 38 stored as Latin codes, 1 with no text.' },
      url: 'https://opstinakiselavoda.gov.mk/wp-content/uploads/2026/12/Sluzben-glasnik-na-Opstina-Kisela-Voda-br.-1-2026.pdf', finding: 12, ...NA, t2: 'partial' },
    { id: 'quarterly1-2026', name: { mk: 'Квартален извештај, прв квартал 2026', en: 'Quarterly report, first quarter 2026' }, format: { mk: 'PDF, 9 страници, 0,3 MB', en: 'PDF, 9 pages, 0.3 MB' },
      facts: { mk: '0 од 9 страници се пребаруваат на кирилица: 9 без текст.', en: '0 of 9 pages can be searched in Cyrillic: 9 with no text.' },
      url: 'https://opstinakiselavoda.gov.mk/wp-content/uploads/2026/09/I-kvartal-2026.pdf', ...NA, t2: 'fail' },
    { id: 'acts2024', name: { mk: 'Донесени акти во 2024', en: 'Acts adopted in 2024' }, format: { mk: 'PDF, 5 страници, 0,2 MB', en: 'PDF, 5 pages, 0.2 MB' },
      facts: { mk: '5 од 5 страници се пребаруваат на кирилица.', en: '5 of 5 pages can be searched in Cyrillic.' },
      url: 'https://opstinakiselavoda.gov.mk/wp-content/uploads/2024/05/Донесени-акти-во-2024.pdf', ...NA, t2: 'pass' },
  ],
}
