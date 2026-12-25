import type { DocInfo } from '../../town/types'

/**
 * Documents of Centar that were looked at on 17 Dec 2026 (piece 3a). On that day none of them had a readable copy here: the unattended runs do not make
 * readable copies or transcripts of scanned documents, and nothing from a document's text is published. Each entry only says what it is; the
 * count of pages with text is on the legibility page. Their text was not read for names of private people, so nothing of it is shown.
 * Changed 20 Dec 2026: the 2026 budget has a readable copy (kit/ocr.py --turn). Its text was searched for names and names only officials and
 * municipal staff. The summary’s totals were added up and held against the page picture of Article 1. No person has checked it.
 */
const HOLD = { mk: 'Нема читлива копија: текстот не е препишан. Отворете го оригиналот на сајтот на општината.', en: 'No readable copy has been made: the text was not transcribed. Open the original on the municipality’s site.' }

export const DOCUMENTS: DocInfo[] = [
  {
    slug: 'budzet-2026', title: { mk: 'Буџет на Општина Центар за 2026', en: 'Budget of the Municipality of Centar for 2026' }, publish: true, kind: { mk: 'Буџет', en: 'Budget' },
    summary: [
      { text: { mk: 'Советот го донесе на третата седница, на 24.12.2025. Ова е буџетот како што е донесен тогаш; подоцна е менуван, па износите во „Пари и договори“ се поинакви.', en: 'The Council adopted it at its third session on 24 Dec 2025. This is the budget as adopted then; it was changed later, so the figures under “Money and contracts” differ.' }, page: 3 },
      { text: { mk: 'Вкупни приходи: 1.570.238.122 денари: даночни 689.911.000, неданочни 98.600.000, капитални 37.020.000, дотации 577.228.000, трансфери 147.769.494, донации 19.709.628.', en: 'Total revenue: 1,570,238,122 denars: taxes 689,911,000, non-tax 98,600,000, capital 37,020,000, grants 577,228,000, transfers 147,769,494, donations 19,709,628.' }, page: 3, checked: true },
      { text: { mk: 'Вкупни расходи: 1.853.922.140 денари, од кои 1.200.000 резерви.', en: 'Total expenditure: 1,853,922,140 denars, of which 1,200,000 is a reserve.' }, page: 3, checked: true },
      { text: { mk: 'Дефицит: 283.684.018 денари. Се покрива со прилив од 326.884.018 (депозити 318.649.506 и домашно задолжување 8.234.512), минус 43.200.000 отплата на главница.', en: 'Deficit: 283,684,018 denars. It is covered by an inflow of 326,884,018 (deposits 318,649,506 and domestic borrowing 8,234,512), less 43,200,000 repaid on loan principal.' }, page: 3, checked: true },
      { text: { mk: 'Табелите се прочитани машински и има грешки во буквите и бројките: секогаш проверете ја оригиналната страница.', en: 'The tables are machine-read and contain wrong letters and digits: always check the original page.' } },
    ],
  },
  { slug: 'zavrsna-smetka-2025', title: { mk: 'Завршна сметка на Општина Центар за 2025', en: 'Final account of the Municipality of Centar for 2025' }, publish: false, kind: { mk: 'Завршна сметка', en: 'Final account' }, hold: HOLD },
  { slug: 'godisen-izvestaj-2025', title: { mk: 'Годишен извештај на Општина Центар за 2025', en: 'Annual report of the Municipality of Centar for 2025' }, publish: false, kind: { mk: 'Годишен извештај', en: 'Annual report' }, hold: HOLD },
  { slug: 'gragjanski-budzet-2025', title: { mk: 'Граѓански буџет за 2025', en: 'Citizens’ budget for 2025' }, publish: false, kind: { mk: 'Граѓански буџет', en: 'Citizens’ budget' }, hold: HOLD },
  { slug: 'statut', title: { mk: 'Статут на Општина Центар', en: 'Statute of the Municipality of Centar' }, publish: false, kind: { mk: 'Статут', en: 'Statute' }, hold: HOLD },
]

export const DOC_TOPIC: Record<string, import('../../taxonomy').TopicId> = {
  'budzet-2026': 'money', 'zavrsna-smetka-2025': 'money', 'godisen-izvestaj-2025': 'money', 'gragjanski-budzet-2025': 'money', statut: 'decisions',
}
