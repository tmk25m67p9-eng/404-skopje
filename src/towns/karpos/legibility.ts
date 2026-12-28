import type { Town } from '../../town/types'

const K = 'https://karpos.gov.mk/wp-content/uploads'
const NA = { t1: 'not-assessed', t3: 'not-assessed', t4: 'not-assessed', t5: 'not-assessed' } as const

/**
 * The legibility scorecard for Karpoš. Measured on 29 Nov 2026 from the files downloaded that day (28 PDFs): every page was read with a PDF
 * text extractor and counted as "readable" when it yields Cyrillic words (a text layer in Latin letters, or with wrong letters, is not).
 * Only test T2 (real text) was measured; the others stay 'not-assessed'. The numbers are the ones in findings 1 to 5. Gazette 12 was published again and measured on 24 Dec 2026.
 */
export const LEGIBILITY: NonNullable<Town['legibility']> = {
  checked: '2026-11-29',
  items: [
    { id: 'budget2026', name: { mk: 'Буџет за 2026', en: 'Budget for 2026' }, format: { mk: 'PDF, 30 страници, 0,1 MB', en: 'PDF, 30 pages, 0.1 MB' },
      facts: { mk: '0 од 30 страници имаат читлив текст: текстот е запишан со латинични кодови („BILANS NA PRIHODI“).', en: '0 of 30 pages have readable text: the text is stored as Latin codes (“BILANS NA PRIHODI”).' },
      url: `${K}/2017/08/%D0%91%D1%83%D1%9F%D0%B5%D1%82-%D0%9E%D0%BF%D1%88%D1%82%D0%B8%D0%BD%D0%B0-%D0%9A%D0%B0%D1%80%D0%BF%D0%BE%D1%88-2026.pdf`, finding: 2, ...NA, t2: 'fail' },
    { id: 'revision2026', name: { mk: 'Првиот ребаланс на буџетот за 2026', en: 'First revision of the 2026 budget' }, format: { mk: 'PDF, 40 страници, 3,2 MB', en: 'PDF, 40 pages, 3.2 MB' },
      facts: { mk: '0 од 40 страници имаат читлив текст: 4 се слики без текст, 36 имаат текст со погрешни букви.', en: '0 of 40 pages have readable text: 4 are pictures with no text, 36 have text with the wrong letters.' },
      url: `${K}/2017/08/rebalans-maj-2026.pdf`, finding: 2, ...NA, t2: 'fail' },
    { id: 'annual2025', name: { mk: 'Годишен извештај и годишна сметка за 2025', en: 'Annual report and annual account for 2025' }, format: { mk: 'PDF, 25 страници, 7,2 MB', en: 'PDF, 25 pages, 7.2 MB' },
      facts: { mk: '0 од 25 страници имаат читлив текст: сите се слики.', en: '0 of 25 pages have readable text: all are pictures.' },
      url: `${K}/2017/08/%D0%93%D0%BE%D0%B4%D0%B8%D1%88%D0%B5%D0%BD-%D0%B8%D0%B7%D0%B2%D0%B5%D1%88%D1%82%D0%B0%D1%98-2025.pdf`, finding: 3, ...NA, t2: 'fail' },
    { id: 'gazettes2026', name: { mk: 'Службени гласници 1 до 19/2026', en: 'Official Gazettes 1 to 19/2026' }, format: { mk: '19 PDF, 1.681 страница, 210 MB', en: '19 PDFs, 1,681 pages, 210 MB' },
      facts: { mk: '233 од 1.681 страница имаат читлив текст; 1.273 немаат текст освен заглавието, 175 имаат текст со погрешни букви. Целосно читливи се три: бр. 11, 14 и 15.', en: '233 of 1,681 pages have readable text; 1,273 have no text apart from the header, 175 have text with the wrong letters. Three are readable from start to end: nos. 11, 14 and 15.' },
      url: 'https://karpos.gov.mk/%d1%81%d0%bb%d1%83%d0%b6%d0%b1%d0%b5%d0%bd-%d0%b3%d0%bb%d0%b0%d1%81%d0%bd%d0%b8%d0%ba/', finding: 1, ...NA, t2: 'partial' },
    { id: 'statute', name: { mk: 'Статут на општината', en: 'The Statute' }, format: { mk: 'PDF, 29 страници, 5,4 MB', en: 'PDF, 29 pages, 5.4 MB' },
      facts: { mk: '0 од 29 страници имаат читлив текст: сите се слики.', en: '0 of 29 pages have readable text: all are pictures.' },
      url: `${K}/2017/08/statut-Opstina-Karpos.pdf`, finding: 4, ...NA, t2: 'fail' },
    { id: 'rules', name: { mk: 'Деловник на Советот', en: 'The Council’s Rules of Procedure' }, format: { mk: 'PDF, 33 страници, 1,2 MB', en: 'PDF, 33 pages, 1.2 MB' },
      facts: { mk: '0 од 33 страници имаат читлив текст: текстот има погрешни букви.', en: '0 of 33 pages have readable text: the text has the wrong letters.' },
      url: `${K}/2017/08/delovnik.pdf`, finding: 4, ...NA, t2: 'fail' },
    { id: 'infolist', name: { mk: 'Листа на информации од јавен карактер', en: 'List of public information' }, format: { mk: 'PDF, 6 страници, 2,2 MB', en: 'PDF, 6 pages, 2.2 MB' },
      facts: { mk: '0 од 6 страници имаат читлив текст: 1 е слика, 5 имаат текст со погрешни букви.', en: '0 of 6 pages have readable text: 1 is a picture, 5 have text with the wrong letters.' },
      url: `${K}/2017/08/lista-na-informacii.pdf`, finding: 5, ...NA, t2: 'fail' },
    { id: 'foi2024', name: { mk: 'Годишен извештај за слободен пристап за 2024', en: 'Annual report on free access for 2024' }, format: { mk: 'PDF, 1 страница, 0,1 MB', en: 'PDF, 1 page, 0.1 MB' },
      facts: { mk: '0 од 1 страница има читлив текст. Извештајот за 2025 е една фотографија (JPG).', en: '0 of 1 page has readable text. The 2025 report is a single picture (JPG).' },
      url: `${K}/2025/01/%D0%93%D0%BE%D0%B4%D0%B8%D1%88%D0%B5%D0%BD-%D0%B8%D0%B7%D0%B2%D0%B5%D1%88%D1%82%D0%B0%D1%98-%D0%B7%D0%B0-2024.pdf`, finding: 6, ...NA, t2: 'fail' },
    { id: 'minutes', name: { mk: 'Записници од 17. и 18. седница', en: 'Minutes of the 17th and 18th sessions' }, format: { mk: '2 PDF, 108 страници, 18,8 MB', en: '2 PDFs, 108 pages, 18.8 MB' },
      facts: { mk: '108 од 108 страници имаат читлив текст. Значи дека истата општина може да објавува вистински текст.', en: '108 of 108 pages have readable text. So the same municipality can publish real text.' },
      url: `${K}/2017/08/Zapisnik-18-sednica-realiziran.pdf`, ...NA, t2: 'pass' },
  ],
}
