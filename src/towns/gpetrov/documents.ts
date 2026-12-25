import type { DocInfo } from '../../town/types'

/**
 * Scanned documents of Gjorče Petrov. The 2026 procurement plan has a readable copy since 25 Dec 2026 (kit/ocr.py). Of the others none was made:
 * private names must not appear, so the list only says what each document is and why it is held back.
 */
const HOLD = { mk: 'Скениран документ. Читлива копија не е направена: приватни имиња не се објавуваат, а текстот не го проверил човек.', en: 'A scanned document. No readable copy was made: private names are not published, and no person has checked the text.' }

export const DOCUMENTS: DocInfo[] = [
  {
    slug: 'godisen-plan-nabavki-2026', title: { mk: 'Годишен план за јавни набавки 2026', en: 'Annual procurement plan 2026' }, publish: true, kind: { mk: 'План за набавки', en: 'Procurement plan' },
    summary: [
      { text: { mk: 'Планот е од јануари 2026 и има 109 набавки. За секоја стои предметот, шифрата, месецот на почеток, проценетата вредност без ДДВ и видот на постапката.', en: 'The plan is from January 2026 and lists 109 procurements, each with its subject, code, starting month, estimated value without VAT and type of procedure.' }, page: 2 },
      { text: { mk: 'Најголеми набавки: објект за детска градинка 113.500.000 денари, локален пат од Орман до граничниот премин Чашка 40.089.310,17, јавна површина со плоштад и пешачка патека 36.742.439,83.', en: 'Largest procurements: a kindergarten building 113,500,000 denars, a local road from Orman to the Čaška border crossing 40,089,310.17, a public area with a square and a footpath 36,742,439.83.' }, page: 14 },
      { text: { mk: 'Знакот | ги дели колоните од табелата. Износите и шифрите на сите 109 набавки се споредени со сликите на страниците; на 58 места текстот е поправен според сликата. Во зборовите може да има грешки, на пример мали и големи букви.', en: 'The sign | separates the columns of the table. The amounts and codes of all 109 procurements were compared with the pictures of the pages; in 58 places the text was corrected from the picture. The words may still hold mistakes, for example small and capital letters.' } },
    ],
  },
  { slug: 'lista-na-informacii-2024', title: { mk: 'Листа на информации од јавен карактер (2024)', en: 'List of public information (2024)' }, publish: false, kind: { mk: 'Листа на информации', en: 'List of information' }, hold: HOLD },
  { slug: 'izvestaj-informacii-2025', title: { mk: 'Годишен извештај за барањата за информации за 2025', en: 'Annual report on requests for information for 2025' }, publish: false, kind: { mk: 'Извештај', en: 'Report' }, hold: HOLD },
  { slug: 'politika-integritet', title: { mk: 'Политика за интегритет', en: 'Integrity policy' }, publish: false, kind: { mk: 'Политика', en: 'Policy' }, hold: HOLD },
  { slug: 'plan-korupcija-2021', title: { mk: 'Годишен план за спречување корупција (2021)', en: 'Annual corruption-prevention plan (2021)' }, publish: false, kind: { mk: 'План', en: 'Plan' }, hold: HOLD },
]

export const DOC_TOPIC: Record<string, import('../../taxonomy').TopicId> = {
  'godisen-plan-nabavki-2026': 'money', 'lista-na-informacii-2024': 'rights', 'izvestaj-informacii-2025': 'rights', 'politika-integritet': 'rights', 'plan-korupcija-2021': 'rights',
}
