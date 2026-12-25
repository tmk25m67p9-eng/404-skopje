import type { DocInfo } from '../../town/types'

/**
 * Documents of Gazi Baba that were opened and counted on 18 Dec 2026 (their text was NOT made readable or kept: the runbook forbids readable copies
 * of scanned documents). Each is held back: no text is published, only the counts in legibility.ts.
 */
const HOLD = { mk: 'Само бројот на читливи страници е запишан; текстот не е објавен.', en: 'Only the count of readable pages is recorded; the text is not published.' }

export const DOCUMENTS: DocInfo[] = [
  { slug: 'lista-na-informacii', title: { mk: 'Листа на информации од јавен карактер (усвоена 2014)', en: 'List of public information (adopted 2014)' }, publish: false, kind: { mk: 'Листа на информации', en: 'List of information' }, hold: HOLD },
  { slug: 'izvestai-barana-2022-2025', title: { mk: 'Годишни извештаи за барањата за информации, 2022 до 2025', en: 'Annual reports on requests for information, 2022 to 2025' }, publish: false, kind: { mk: 'Годишни извештаи', en: 'Annual reports' }, hold: HOLD },
  { slug: 'budzet-2026', title: { mk: 'Буџет за 2026', en: 'Budget for 2026' }, publish: false, kind: { mk: 'Буџет', en: 'Budget' }, hold: HOLD },
]

export const DOC_TOPIC: Record<string, import('../../taxonomy').TopicId> = {
  'lista-na-informacii': 'rights', 'izvestai-barana-2022-2025': 'rights', 'budzet-2026': 'money',
}
