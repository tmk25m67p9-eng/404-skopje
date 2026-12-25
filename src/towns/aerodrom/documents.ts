import type { DocInfo } from '../../town/types'

/**
 * Documents of Aerodrom that were counted on 18 Dec 2026 (piece 5a). One budget table has a readable copy since 25 Dec 2026
 * (kit/latin-codes.py). For the others nothing from the text is published: the entry only says what the document is, and the count of pages
 * readable in Cyrillic is on the legibility page. Their text was not read for names of private people, so nothing of it is shown.
 */
const HOLD = { mk: 'Нема читлива копија: текстот не е препишан. Отворете го оригиналот на сајтот на општината.', en: 'No readable copy has been made: the text was not transcribed. Open the original on the municipality’s site.' }

export const DOCUMENTS: DocInfo[] = [
  {
    slug: 'budzet-2026-tabeli', title: { mk: 'Буџет на Општина Аеродром за 2026: расходи по потпрограми', en: 'Budget of the Municipality of Aerodrom for 2026: spending by sub-programme' }, publish: true, kind: { mk: 'Буџет', en: 'Budget' },
    summary: [
      { text: { mk: 'Ова е една од табелите на буџетот за 2026: расходите по потпрограми. Другите делови на буџетот се посебни датотеки на сајтот на општината и не се овде.', en: 'This is one of the tables of the 2026 budget: spending by sub-programme. The other parts of the budget are separate files on the municipality’s site and are not here.' }, page: 1 },
      { text: { mk: 'Вкупни расходи: 2.107.393.000 денари: од буџетот 1.305.167.000, од самофинансирачки активности 89.066.000, од дотации 711.675.000, од донации 1.485.000. Претходниот буџет е 1.659.653.000.', en: 'Total spending: 2,107,393,000 denars: from the budget 1,305,167,000, from self-financing activities 89,066,000, from grants 711,675,000, from donations 1,485,000. The previous budget is 1,659,653,000.' }, page: 1, checked: true },
      { text: { mk: 'Табелата има 52 потпрограми и нивниот збир е еднаков на вкупниот износ. Најголеми се основното образование (559.635.000) и детските градинки (288.432.000).', en: 'The table has 52 sub-programmes, and they add up to the total. The largest are primary education (559,635,000) and kindergartens (288,432,000).' }, page: 12, checked: true },
      { text: { mk: 'Долгите имиња на потпрограмите се пресечени во самиот оригинал.', en: 'Long names of sub-programmes are cut off in the original itself.' }, page: 9 },
      { text: { mk: 'Ова е буџетот како што е донесен. Подоцнежни измени, ако ги има, не се вклучени.', en: 'This is the budget as adopted. Later changes, if there are any, are not included.' } },
      { text: { mk: 'Текстот во оригиналот е запишан со латинични кодови од стар фонт и не се пребарува на кирилица. Овде буквите се претворени во кирилица, без машинско читање; грешките во пишувањето се од оригиналот.', en: 'The original’s text is stored in Latin codes from an old font and cannot be searched in Cyrillic. Here the letters are turned into Cyrillic, with no machine reading; the spelling mistakes are the original’s own.' } },
    ],
  },
  { slug: 'prv-rebalans-2026', title: { mk: 'Прв ребаланс 2026: посебен дел', en: 'First revision 2026: special part' }, publish: false, kind: { mk: 'Буџет', en: 'Budget' }, hold: HOLD },
  { slug: 'predlog-budzet-2027', title: { mk: 'Предлог-буџет за 2027', en: 'Draft budget for 2027' }, publish: false, kind: { mk: 'Буџет', en: 'Budget' }, hold: HOLD },
  { slug: 'godisna-smetka-2025', title: { mk: 'Годишна сметка за 2025 (18 датотеки)', en: 'Annual account for 2025 (18 files)' }, publish: false, kind: { mk: 'Годишна сметка', en: 'Annual account' }, hold: HOLD },
  { slug: 'kvartalen-izvestaj-2025', title: { mk: 'Квартален извештај за 2025', en: 'Quarterly report for 2025' }, publish: false, kind: { mk: 'Квартален извештај', en: 'Quarterly report' }, hold: HOLD },
  { slug: 'zavrsna-smetka-2025', title: { mk: 'Завршна сметка на буџетот за 2025', en: 'Final account of the budget for 2025' }, publish: false, kind: { mk: 'Завршна сметка', en: 'Final account' }, hold: HOLD },
  { slug: 'godisen-izvestaj-2025', title: { mk: 'Годишен извештај за 2025', en: 'Annual report for 2025' }, publish: false, kind: { mk: 'Годишен извештај', en: 'Annual report' }, hold: HOLD },
  { slug: 'statut', title: { mk: 'Статут на Општина Аеродром (две верзии)', en: 'Statute of the Municipality of Aerodrom (two versions)' }, publish: false, kind: { mk: 'Статут', en: 'Statute' }, hold: HOLD },
]

export const DOC_TOPIC: Record<string, import('../../taxonomy').TopicId> = {
  'budzet-2026-tabeli': 'money', 'prv-rebalans-2026': 'money', 'predlog-budzet-2027': 'money', 'godisna-smetka-2025': 'money', 'kvartalen-izvestaj-2025': 'money',
  'zavrsna-smetka-2025': 'money', 'godisen-izvestaj-2025': 'money', statut: 'decisions',
}
