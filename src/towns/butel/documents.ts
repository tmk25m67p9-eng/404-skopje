import type { DocInfo } from '../../town/types'

/**
 * Documents of Butel that were counted on 18 Dec 2026 (piece 6a). None of them has a readable copy here: the unattended runs do not make
 * readable copies or transcripts of scanned documents, and nothing from a document's text is published. Each entry only says what it is; the
 * count of pages readable in Cyrillic is on the legibility page. Their text was not read for names of private people, so nothing of it is shown.
 */
const HOLD = { mk: 'Нема читлива копија: текстот не е препишан. Отворете го оригиналот на сајтот на општината.', en: 'No readable copy has been made: the text was not transcribed. Open the original on the municipality’s site.' }
const doc = (slug: string, mk: string, en: string, kmk: string, ken: string) => ({ slug, title: { mk, en }, publish: false, kind: { mk: kmk, en: ken }, hold: HOLD })

export const DOCUMENTS: DocInfo[] = [
  {
    slug: 'predlog-budzet-2026', title: { mk: 'Предлог-буџет на Општина Бутел за 2026', en: 'Proposed budget of the Municipality of Butel for 2026' }, publish: true, kind: { mk: 'Буџет', en: 'Budget' },
    summary: [
      { text: { mk: 'Објавениот документ на насловната страница пишува „Предлог-буџет“. Дали усвоениот буџет е објавен не е проверено.', en: 'The published document’s cover says “Proposed budget”. Whether the adopted budget is published was not checked.' }, page: 1 },
      { text: { mk: 'Приходи во член 1: 830.341.458 денари: даночни 184.682.295, неданочни 23.990.000, капитални 4.250.000, дотации 496.258.000, трансфери 121.161.163.', en: 'Revenue in Article 1: 830,341,458 denars: taxes 184,682,295, non-tax 23,990,000, capital 4,250,000, grants 496,258,000, transfers 121,161,163.' }, page: 2, checked: true },
      { text: { mk: 'Расходи: 847.342.000 денари. Разликата од 17.000.542 се покрива од депозити.', en: 'Spending: 847,342,000 denars. The gap of 17,000,542 is covered from deposits.' }, page: 2, checked: true },
      { text: { mk: 'По намени: плати и надоместоци 514.673.000, стоки и услуги 160.793.911, капитални расходи 144.804.089, субвенции и трансфери 22.071.000, социјални бенефиции 3.000.000, резерви 2.000.000.', en: 'By purpose: salaries and allowances 514,673,000, goods and services 160,793,911, capital spending 144,804,089, subsidies and transfers 22,071,000, social benefits 3,000,000, reserves 2,000,000.' }, page: 5, checked: true },
      { text: { mk: 'Текстот во оригиналот е запишан со латинични кодови од стар фонт и не се пребарува на кирилица. Овде буквите се претворени во кирилица, без машинско читање.', en: 'The original’s text is stored in Latin codes from an old font and cannot be searched in Cyrillic. Here the letters are turned into Cyrillic, with no machine reading.' } },
    ],
  },
  doc('budzet-2025', 'Буџет на Општина Бутел за 2025', 'Budget of the Municipality of Butel for 2025', 'Буџет', 'Budget'),
  doc('godisen-izvestaj-2022', 'Годишен извештај за 2022', 'Annual report for 2022', 'Годишен извештај', 'Annual report'),
  doc('kvartalen-izvestaj-2026-1', 'Квартален извештај, прв квартал 2026', 'Quarterly report, first quarter 2026', 'Квартален извештај', 'Quarterly report'),
  doc('plan-nabavki-2026', 'Годишен план за јавни набавки 2026', 'Annual procurement plan 2026', 'План за набавки', 'Procurement plan'),
  doc('statut', 'Статут на општина Бутел (пречистен текст)', 'Statute of the Municipality of Butel (consolidated text)', 'Статут', 'Statute'),
  doc('delovnik', 'Деловник на Советот', 'Council rules of procedure', 'Деловник', 'Rules of procedure'),
  doc('glasnik-2026', 'Службен гласник 2026 (броеви 1, 5 и 10)', 'Official gazette 2026 (nos. 1, 5 and 10)', 'Службен гласник', 'Official gazette'),
]

export const DOC_TOPIC: Record<string, import('../../taxonomy').TopicId> = { 'predlog-budzet-2026': 'money',
  'budzet-2025': 'money', 'godisen-izvestaj-2022': 'money', 'kvartalen-izvestaj-2026-1': 'money', 'plan-nabavki-2026': 'money', statut: 'decisions', delovnik: 'decisions', 'glasnik-2026': 'decisions',
}
