import type { DocInfo } from '../../town/types'

/**
 * Documents of Gazi Baba that were opened and counted on 18 Dec 2026. The 2026 budget has a readable copy since 25 Dec 2026 (kit/latin-codes.py).
 * The others are held back: no text is published, only the counts in legibility.ts.
 */
const HOLD = { mk: 'Само бројот на читливи страници е запишан; текстот не е објавен.', en: 'Only the count of readable pages is recorded; the text is not published.' }

export const DOCUMENTS: DocInfo[] = [
  { slug: 'lista-na-informacii', title: { mk: 'Листа на информации од јавен карактер (усвоена 2014)', en: 'List of public information (adopted 2014)' }, publish: false, kind: { mk: 'Листа на информации', en: 'List of information' }, hold: HOLD },
  { slug: 'izvestai-barana-2022-2025', title: { mk: 'Годишни извештаи за барањата за информации, 2022 до 2025', en: 'Annual reports on requests for information, 2022 to 2025' }, publish: false, kind: { mk: 'Годишни извештаи', en: 'Annual reports' }, hold: HOLD },
  {
    slug: 'budzet-2026', title: { mk: 'Буџет на Општина Гази Баба за 2026', en: 'Budget of the Municipality of Gazi Baba for 2026' }, publish: true, kind: { mk: 'Буџет', en: 'Budget' },
    summary: [
      { text: { mk: 'Советот го донел буџетот на 24.12.2025, на седмата седница. Документот ги содржи општиот и посебниот дел, образложението, развојните програми до 2028 и билансите за 2027 и 2028.', en: 'The council adopted the budget on 24 Dec 2025, at its seventh session. The document holds the general and special parts, the explanation, the development programmes to 2028 and the balances for 2027 and 2028.' }, page: 1 },
      { text: { mk: 'Приходи во член 1: 1.932.558.956 денари: даночни 367.985.086, неданочни 54.490.000, капитални 214.500.000, дотации 758.409.425, трансфери 524.577.448, донации 12.596.997.', en: 'Revenue in Article 1: 1,932,558,956 denars: taxes 367,985,086, non-tax 54,490,000, capital 214,500,000, grants 758,409,425, transfers 524,577,448, donations 12,596,997.' }, page: 1, checked: true },
      { text: { mk: 'Расходи: 2.000.814.256 денари, од кои 1.500.000 се резерви. Разликата од 68.255.300 се покрива од депозити.', en: 'Spending: 2,000,814,256 denars, of which 1,500,000 are reserves. The gap of 68,255,300 is covered from deposits.' }, page: 1, checked: true },
      { text: { mk: 'Најмногу пари се предвидени за капитални расходи: 790.289.617 денари. За плати и надоместоци се предвидени 724.337.640, а за стоки и услуги 358.403.995.', en: 'Most money is planned for capital spending: 790,289,617 denars. Salaries and allowances get 724,337,640, and goods and services 358,403,995.' }, page: 3 },
      { text: { mk: 'Ова е буџетот како што е донесен. Подоцнежни измени, ако ги има, не се вклучени.', en: 'This is the budget as adopted. Later changes, if there are any, are not included.' } },
      { text: { mk: 'Текстот во оригиналот е запишан со латинични кодови од стар фонт и не се пребарува на кирилица. Овде буквите се претворени во кирилица, без машинско читање; грешките во пишувањето се од оригиналот.', en: 'The original’s text is stored in Latin codes from an old font and cannot be searched in Cyrillic. Here the letters are turned into Cyrillic, with no machine reading; the spelling mistakes are the original’s own.' } },
    ],
  },
]

export const DOC_TOPIC: Record<string, import('../../taxonomy').TopicId> = {
  'lista-na-informacii': 'rights', 'izvestai-barana-2022-2025': 'rights', 'budzet-2026': 'money',
}
