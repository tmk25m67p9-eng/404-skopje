import type { DocInfo } from '../../town/types'

/**
 * Documents of the City of Skopje looked at on 18 Dec 2026 (piece 12a). The 2026 budget has a readable copy since 25 Dec 2026 (kit/ocr.py).
 * For the others nothing from the text is published: the entry only says what the document is; the count of pages with text is on the legibility page.
 */
const HOLD = { mk: 'Нема читлива копија: текстот не е препишан. Отворете го оригиналот на сајтот на Градот.', en: 'No readable copy has been made: the text was not transcribed. Open the original on the City’s site.' }

export const DOCUMENTS: DocInfo[] = [
  {
    slug: 'budzet-2026', title: { mk: 'Буџет на Град Скопје за 2026', en: 'Budget of the City of Skopje for 2026' }, publish: true, kind: { mk: 'Буџет', en: 'Budget' },
    summary: [
      { text: { mk: 'Советот на Градот го донел буџетот на 25.12.2025, на петтата седница. Документот е скениран, па во оригиналот не се пребарува ниту еден збор и ниту еден број.', en: 'The City Council adopted the budget on 25 Dec 2025, at its fifth session. The document is scanned, so not a single word or number can be searched in the original.' }, page: 1 },
      { text: { mk: 'Приходи во член 1: 7.636.872.370 денари: даночни 3.289.862.000, неданочни 514.421.000, капитални 166.530.000, дотации 3.054.395.000, трансфери 448.108.000, донации 163.556.370.', en: 'Revenue in Article 1: 7,636,872,370 denars: taxes 3,289,862,000, non-tax 514,421,000, capital 166,530,000, grants 3,054,395,000, transfers 448,108,000, donations 163,556,370.' }, page: 1, checked: true },
      { text: { mk: 'Расходи: 8.633.472.370 денари, од кои 12.000.000 се резерви. Дефицитот е 996.600.000.', en: 'Spending: 8,633,472,370 denars, of which 12,000,000 are reserves. The deficit is 996,600,000.' }, page: 1, checked: true },
      { text: { mk: 'Најголеми од 43-те програми: средно образование 2.870.132.370 денари, општинска администрација 1.175.387.000, локални патишта 1.026.000.000 и јавен превоз 920.000.000. Сите 43 заедно даваат 8.805.472.370, колку и вкупниот износ на табелата.', en: 'Largest of the 43 programmes: secondary education 2,870,132,370 denars, municipal administration 1,175,387,000, local roads 1,026,000,000 and public transport 920,000,000. All 43 together give 8,805,472,370, the same as the table’s total.' }, page: 14, checked: true },
      { text: { mk: 'Ова е буџетот како што е донесен. Во 2026 е менуван трипати; измените не се вклучени.', en: 'This is the budget as adopted. It was changed three times in 2026; the changes are not included.' } },
      { text: { mk: 'Кај секој ред во табелите износите се собрани и се еднакви на вкупниот износ на редот. Насловите на колоните, шифрите на програмите и дел од зборовите се поправени според сликите на страниците, на 205 места.', en: 'In every row of the tables the amounts were added up and equal the row’s total. The column headings, the programme codes and some of the words were corrected from the pictures of the pages, in 205 places.' } },
    ],
  },
  { slug: 'budget2025', title: { mk: "Буџет за 2025", en: "Budget for 2025" }, publish: false, kind: { mk: "Буџет", en: 'Budget' }, hold: HOLD },
  { slug: 'reb1', title: { mk: "Изменување на буџетот за 2026 (март 2026)", en: "Amendment to the 2026 budget (March 2026)" }, publish: false, kind: { mk: "Буџет", en: 'Budget' }, hold: HOLD },
  { slug: 'reb2', title: { mk: 'Изменување на буџетот за 2026 (31.08.2026)', en: 'Amendment to the 2026 budget (31 Aug 2026)' }, publish: false, kind: { mk: 'Буџет', en: 'Budget' }, hold: HOLD },
  { slug: 'reb3', title: { mk: "Изменување на буџетот за 2026 (05.11.2026)", en: "Amendment to the 2026 budget (5 Nov 2026)" }, publish: false, kind: { mk: "Буџет", en: 'Budget' }, hold: HOLD },
  { slug: 'annual2025', title: { mk: "Годишна сметка за 2025", en: "Annual account for 2025" }, publish: false, kind: { mk: "Годишна сметка", en: 'Annual account' }, hold: HOLD },
]

export const DOC_TOPIC: Record<string, import('../../taxonomy').TopicId> = { 'budzet-2026': 'money', budget2025: 'money', reb1: 'money', reb2: 'money', reb3: 'money', annual2025: 'money' }
