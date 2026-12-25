import type { Town } from '../../town/types'

const NA = { t1: 'not-assessed', t3: 'not-assessed', t4: 'not-assessed', t5: 'not-assessed' } as const
const B = 'https://business.gazibaba.gov.mk/media/PDF/budzet/2026'
const G = 'https://gazibaba.gov.mk/wp-content/uploads'

/**
 * The legibility scorecard for Gazi Baba. Measured on 18 Dec 2026 from the files downloaded that day (10 PDFs, 5.5 MB): every page was read with a PDF
 * text extractor and counted as "readable" when its text is mostly Cyrillic (a text layer in Latin letters or codes is not). Only test T2 (real text)
 * was measured; the others stay 'not-assessed'. Page counts are by program; the numbers are those in findings 15 to 24.
 */
export const LEGIBILITY: NonNullable<Town['legibility']> = {
  checked: '2026-12-18',
  items: [
    { id: 'budget2026', name: { mk: 'Буџет за 2026', en: 'Budget for 2026' }, format: { mk: 'PDF, 71 страница, 0,9 MB', en: 'PDF, 71 pages, 0.9 MB' },
      facts: { mk: '11 од 71 страница имаат читлив текст на кирилица, а 11 се мешани (описи на кирилица, дел со кодови); 48 се со латинични кодови („SOVET NA OP{TINA“), а 1 има само еден ред со кодови.', en: '11 of 71 pages have readable Cyrillic text and 11 are mixed (Cyrillic descriptions, part in codes); 48 are stored as Latin codes (“SOVET NA OP{TINA”), and 1 has a single line of codes.' },
      url: `${B}/01_Budzet2026_Binder.pdf`, finding: 15, ...NA, t2: 'fail' },
    { id: 'citizens2026', name: { mk: 'Граѓански буџет за 2026', en: 'Citizens’ budget for 2026' }, format: { mk: 'PDF, 21 страница, 1,0 MB', en: 'PDF, 21 pages, 1.0 MB' },
      facts: { mk: '21 од 21 страница имаат читлив текст на кирилица.', en: '21 of 21 pages have readable Cyrillic text.' },
      url: `${B}/02_gragjanski_budzet_2026.pdf`, finding: 16, ...NA, t2: 'pass' },
    { id: 'quarter2', name: { mk: 'Квартален извештај, втор квартал 2026', en: 'Quarterly report, second quarter 2026' }, format: { mk: 'PDF, 38 страници, 0,9 MB', en: 'PDF, 38 pages, 0.9 MB' },
      facts: { mk: '38 од 38 страници имаат читлив текст на кирилица.', en: '38 of 38 pages have readable Cyrillic text.' },
      url: `${B}/04_kvartal2.pdf`, finding: 17, ...NA, t2: 'pass' },
    { id: 'infolist', name: { mk: 'Листа на информации од јавен карактер', en: 'List of public information' }, format: { mk: 'PDF, 2 страници, 0,2 MB', en: 'PDF, 2 pages, 0.2 MB' },
      facts: { mk: '2 од 2 страници имаат читлив текст на кирилица; листата е усвоена на 27.2.2014.', en: '2 of 2 pages have readable Cyrillic text; the list was adopted on 27 Feb 2014.' },
      url: `${G}/2023/04/lista_informacii_od_javen_karakter.pdf`, finding: 20, ...NA, t2: 'pass' },
    { id: 'requests-reports', name: { mk: 'Годишни извештаи за барањата за информации, 2022 до 2025', en: 'Annual reports on requests for information, 2022 to 2025' }, format: { mk: '4 PDF, 9 страници, 2,0 MB', en: '4 PDFs, 9 pages, 2.0 MB' },
      facts: { mk: '0 од 9 страници имаат текст: сите се скенирани.', en: '0 of 9 pages have text: all are scans.' },
      url: `${G}/2026/01/godisen-izvestaj-2025-godina.pdf`, finding: 21, ...NA, t2: 'fail' },
    { id: 'minutes18', name: { mk: 'Записник од 18-та седница', en: 'Minutes of the 18th session' }, format: { mk: 'PDF, 5 страници, 0,1 MB', en: 'PDF, 5 pages, 0.1 MB' },
      facts: { mk: '5 од 5 страници имаат читлив текст на кирилица.', en: '5 of 5 pages have readable Cyrillic text.' },
      url: 'https://gazibaba.gov.mk/zapisnici-od-sednici/', finding: 22, ...NA, t2: 'pass' },
    { id: 'statute', name: { mk: 'Статут на општината', en: 'The Statute' }, format: { mk: 'PDF, 24 страници, 0,4 MB', en: 'PDF, 24 pages, 0.4 MB' },
      facts: { mk: '24 од 24 страници имаат читлив текст на кирилица.', en: '24 of 24 pages have readable Cyrillic text.' },
      url: 'https://www.gazibaba.gov.mk/wp-content/uploads/2023/05/statut_ogb_precisten_tekst_maj_2023.pdf', finding: 24, ...NA, t2: 'pass' },
  ],
}
