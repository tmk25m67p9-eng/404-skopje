import type { Town } from '../../town/types'

const G = 'https://opstinagpetrov.gov.mk/wp-content/uploads'
const NA = { t1: 'not-assessed', t3: 'not-assessed', t4: 'not-assessed', t5: 'not-assessed' } as const

/**
 * The legibility scorecard for Gjorče Petrov. Measured on 18 Dec 2026 from the files downloaded that day (25 PDFs, list in docs/unattended/downloads/gpetrov.csv): every page was read
 * with a PDF text extractor and counted as "readable" when it yields Cyrillic letters (a text layer in Latin letters, or no text layer, is not).
 * Only test T2 (real text) was measured; the others stay 'not-assessed'. The numbers are the ones in findings 1 to 3 and 27 to 30. Drafted by an unattended run; not approved.
 */
export const LEGIBILITY: NonNullable<Town['legibility']> = {
  checked: '2026-12-18',
  items: [
    { id: 'budget2026', name: { mk: 'Буџет за 2026', en: 'Budget for 2026' }, format: { mk: 'PDF, 50 страници, 1,6 MB', en: 'PDF, 50 pages, 1.6 MB' },
      facts: { mk: '6 од 50 страници имаат читлив текст на кирилица; 44 се со латинични кодови („BILANS NA PRIHODI“).', en: '6 of 50 pages have readable Cyrillic text; 44 are stored as Latin codes (“BILANS NA PRIHODI”).' },
      url: `${G}/budzeti_godini/budzet_2026.pdf`, finding: 27, ...NA, t2: 'partial' },
    { id: 'account2025', name: { mk: 'Завршна сметка за 2025', en: 'Final account for 2025' }, format: { mk: 'PDF, 93 страници, 1,1 MB', en: 'PDF, 93 pages, 1.1 MB' },
      facts: { mk: '8 од 93 страници имаат читлив текст на кирилица; 84 се со латинични кодови, 1 нема текст.', en: '8 of 93 pages have readable Cyrillic text; 84 are stored as Latin codes, 1 has no text.' },
      url: `${G}/zavrsni_smetki/zavrsna_smetka_2025.pdf`, finding: 28, ...NA, t2: 'partial' },
    { id: 'quarterly2025', name: { mk: 'Квартални извештаи за 2025', en: 'Quarterly reports for 2025' }, format: { mk: '4 PDF, 374 страници, 13 MB', en: '4 PDFs, 374 pages, 13 MB' },
      facts: { mk: '25 од 374 страници имаат читлив текст на кирилица; 345 се со латинични кодови.', en: '25 of 374 pages have readable Cyrillic text; 345 are stored as Latin codes.' },
      url: `${G}/kvartalni_izvestai/kvartalen_izvestaj_2025/prv_kvartal_2025.pdf`, finding: 29, ...NA, t2: 'partial' },
    { id: 'gazettes2026', name: { mk: 'Службени гласници 1 до 13/2026 (без бр. 6)', en: 'Official Gazettes 1 to 13/2026 (no. 6 missing)' }, format: { mk: '12 PDF, 1.161 страница, 15 MB', en: '12 PDFs, 1,161 pages, 15 MB' },
      facts: { mk: '407 од 1.161 страница имаат читлив текст на кирилица; 565 се со латинични кодови. На кирилица се бр. 1, 4, 7, 8, 9, 11 и 12.', en: '407 of 1,161 pages have readable Cyrillic text; 565 are stored as Latin codes. Nos. 1, 4, 7, 8, 9, 11 and 12 are in Cyrillic.' },
      url: 'https://opstinagpetrov.gov.mk/sovet-2/sluzhben-glasnik/', finding: 30, ...NA, t2: 'partial' },
    { id: 'statute', name: { mk: 'Статут на општината (пречистен текст)', en: 'The Statute (consolidated text)' }, format: { mk: 'PDF, 38 страници, 0,35 MB', en: 'PDF, 38 pages, 0.35 MB' },
      facts: { mk: '38 од 38 страници имаат читлив текст на кирилица.', en: '38 of 38 pages have readable Cyrillic text.' },
      url: `${G}/statut_na_ogp/statut_na_ogp_2023.pdf`, ...NA, t2: 'pass' },
    { id: 'rules', name: { mk: 'Деловник за работа на Советот', en: 'The Council’s Rules of Procedure' }, format: { mk: 'PDF, 45 страници, 0,47 MB', en: 'PDF, 45 pages, 0.47 MB' },
      facts: { mk: '44 од 45 страници имаат читлив текст на кирилица.', en: '44 of 45 pages have readable Cyrillic text.' },
      url: `${G}/delovnik_za_rabota_na_sovetot/delovnik_za_rabota_na_sovetot.pdf`, ...NA, t2: 'pass' },
    { id: 'procurementplan', name: { mk: 'Годишен план за јавни набавки 2026', en: 'Annual procurement plan 2026' }, format: { mk: 'PDF, 18 страници, 3,6 MB', en: 'PDF, 18 pages, 3.6 MB' },
      facts: { mk: '0 од 18 страници имаат читлив текст: скенирано, без текст.', en: '0 of 18 pages have readable text: a scan with no text.' },
      url: `${G}/javni_nabavki/godisen_plan/godisen-plan-za-javni-nabavki-2026.pdf`, finding: 3, ...NA, t2: 'fail' },
    { id: 'infolist', name: { mk: 'Листа на информации од јавен карактер (2024)', en: 'List of public information (2024)' }, format: { mk: 'PDF, 3 страници, 1,7 MB', en: 'PDF, 3 pages, 1.7 MB' },
      facts: { mk: '0 од 3 страници имаат читлив текст: скенирано, без текст.', en: '0 of 3 pages have readable text: a scan with no text.' },
      url: `${G}/media/informacii_javen_karakter_icon/lista_informacii_javen_karakter_2024.pdf`, finding: 1, ...NA, t2: 'fail' },
    { id: 'foi2025', name: { mk: 'Годишен извештај за барањата за информации за 2025', en: 'Annual report on requests for information for 2025' }, format: { mk: 'PDF, 1 страница, 0,19 MB', en: 'PDF, 1 page, 0.19 MB' },
      facts: { mk: '0 од 1 страница има читлив текст: скенирано, без текст.', en: '0 of 1 page has readable text: a scan with no text.' },
      url: `${G}/media/informacii_javen_karakter_icon/01_238_godisen_izvestaj_2025.pdf`, finding: 2, ...NA, t2: 'fail' },
    { id: 'integrity', name: { mk: 'Политика за интегритет', en: 'Integrity policy' }, format: { mk: 'PDF, 6 страници, 6,5 MB', en: 'PDF, 6 pages, 6.5 MB' },
      facts: { mk: '0 од 6 страници имаат читлив текст: скенирано, без текст.', en: '0 of 6 pages have readable text: a scan with no text.' },
      url: `${G}/media/politika_za_integritet_icon/politika_na_integritet.pdf`, finding: 10, ...NA, t2: 'fail' },
  ],
}
