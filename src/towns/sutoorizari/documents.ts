import type { DocInfo } from '../../town/types'

/**
 * Documents of Šuto Orizari looked at on 18 Dec 2026 (piece 11a). None has a readable copy here: the unattended runs do not make readable
 * copies or transcripts of scanned documents, and nothing from a document's text is published. Each entry only says what it is; the count
 * of pages with text is on the legibility page.
 */
const HOLD = { mk: 'Нема читлива копија: текстот не е препишан. Отворете го оригиналот на сајтот на општината.', en: 'No readable copy has been made: the text was not transcribed. Open the original on the municipality’s site.' }

export const DOCUMENTS: DocInfo[] = [
  { slug: 'budzet-2026', title: { mk: 'Буџет на Општина Шуто Оризари за 2026', en: 'Budget of the Municipality of Šuto Orizari for 2026' }, publish: false, kind: { mk: 'Буџет', en: 'Budget' }, hold: HOLD },
  { slug: 'rebalans-2-2026', title: { mk: 'Втор ребаланс на буџетот за 2026', en: 'Second revision of the 2026 budget' }, publish: false, kind: { mk: 'Буџет', en: 'Budget' }, hold: HOLD },
  {
    slug: 'budzet-2025', title: { mk: 'Буџет на Општина Шуто Оризари за 2025', en: 'Budget of the Municipality of Šuto Orizari for 2025' }, publish: true, kind: { mk: 'Буџет', en: 'Budget' },
    summary: [
      { text: { mk: 'Вкупно: 434.004.949 денари: основен буџет 160.295.090, самофинансирачки активности 6.327.000, дотации 264.382.859, донации 1.000.000, кредити 2.000.000.', en: 'Total: 434,004,949 denars: core budget 160,295,090, self-financed activities 6,327,000, grants 264,382,859, donations 1,000,000, loans 2,000,000.' }, page: 1, checked: true },
      { text: { mk: 'Расходи: плати и надоместоци 245.494.823, капитални расходи 87.095.595, стоки и услуги 84.763.789, субвенции и трансфери 7.420.742, отплата на главница 7.200.000, камати 1.200.000, социјални бенефиции 700.000, резерви 130.000.', en: 'Spending: salaries and allowances 245,494,823, capital spending 87,095,595, goods and services 84,763,789, subsidies and transfers 7,420,742, loan principal 7,200,000, interest 1,200,000, social benefits 700,000, reserves 130,000.' }, page: 7, checked: true },
      { text: { mk: 'Ова е буџетот за 2025. Буџет за 2026 овде не е прочитан.', en: 'This is the 2025 budget. No 2026 budget was read here.' } },
      { text: { mk: 'Текстот во оригиналот е запишан со латинични кодови од стар фонт и не се пребарува на кирилица. Овде буквите се претворени во кирилица, без машинско читање.', en: 'The original’s text is stored in Latin codes from an old font and cannot be searched in Cyrillic. Here the letters are turned into Cyrillic, with no machine reading.' } },
    ],
  },
  { slug: 'zavrsna-smetka-2025', title: { mk: 'Завршна сметка за 2025', en: 'Final account for 2025' }, publish: false, kind: { mk: 'Завршна сметка', en: 'Final account' }, hold: HOLD },
  { slug: 'statut', title: { mk: 'Статут на Општина Шуто Оризари', en: 'Statute of the Municipality of Šuto Orizari' }, publish: false, kind: { mk: 'Статут', en: 'Statute' }, hold: HOLD },
]

export const DOC_TOPIC: Record<string, import('../../taxonomy').TopicId> = {
  'budzet-2026': 'money', 'rebalans-2-2026': 'money', 'budzet-2025': 'money', 'zavrsna-smetka-2025': 'money', 'statut': 'decisions',
}
