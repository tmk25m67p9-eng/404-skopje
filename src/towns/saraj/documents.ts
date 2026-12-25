import type { DocInfo } from '../../town/types'

/**
 * Documents of Saraj looked at on 18 Dec 2026 (piece 10a). The 2024 budget has a readable copy since 25 Dec 2026 (kit/ocr.py).
 * For the others nothing from the text is published: the entry only says what the document is; the count of pages with text is on the legibility page.
 */
const HOLD = { mk: 'Нема читлива копија: текстот не е препишан. Отворете го оригиналот на сајтот на општината.', en: 'No readable copy has been made: the text was not transcribed. Open the original on the municipality’s site.' }

export const DOCUMENTS: DocInfo[] = [
  {
    slug: 'budzet-2024', title: { mk: 'Буџет на Општина Сарај за 2024 (на албански)', en: 'Budget of the Municipality of Saraj for 2024 (in Albanian)' }, publish: true, kind: { mk: 'Буџет', en: 'Budget' },
    summary: [
      { text: { mk: 'Документот е на албански јазик: сајтот го нуди и на тој јазик. Скениран е, па во оригиналот не се пребарува ниту еден збор.', en: 'The document is in Albanian, a language the site offers it in. It is scanned, so not a single word can be searched in the original.' }, page: 1 },
      { text: { mk: 'Вкупно: 672.614.300 денари: од буџетот 285.841.300, од самофинансирачки активности 3.510.000, од дотации 383.263.000. Претходниот буџет е 718.085.303.', en: 'Total: 672,614,300 denars: from the budget 285,841,300, from self-financing activities 3,510,000, from grants 383,263,000. The previous budget is 718,085,303.' }, page: 5, checked: true },
      { text: { mk: 'По намени: плати и надоместоци 370.448.958, капитални расходи 162.210.000, стоки и услуги 93.780.342, субвенции и трансфери 43.075.000, отплата на главница 2.000.000, резерви 1.100.000.', en: 'By purpose: salaries and allowances 370,448,958, capital spending 162,210,000, goods and services 93,780,342, subsidies and transfers 43,075,000, loan repayment 2,000,000, reserves 1,100,000.' }, page: 5, checked: true },
      { text: { mk: 'Најголеми потпрограми: основно образование 373.482.042, општинска администрација 74.337.000, водоснабдување 72.600.000.', en: 'Largest sub-programmes: primary education 373,482,042, municipal administration 74,337,000, water supply 72,600,000.' }, page: 11 },
      { text: { mk: 'Во редовите буквите ë и ç најчесто се прочитани како e и c, а по некој збор има погрешна буква. Знакот ########## стои и во оригиналот: колоната била претесна за бројот.', en: 'In the rows the letters ë and ç are mostly read as e and c, and some words have a wrong letter. The sign ########## is in the original too: the column was too narrow for the number.' }, page: 15 },
      { text: { mk: 'Кај секој ред износите се собрани и се еднакви на вкупниот износ на редот. На 47 места текстот е поправен според сликата на страницата.', en: 'In every row the amounts were added up and equal the row’s total. In 47 places the text was corrected from the picture of the page.' } },
      { text: { mk: 'Ова е буџетот како што е донесен. Подоцнежни измени, ако ги има, не се вклучени.', en: 'This is the budget as adopted. Later changes, if there are any, are not included.' } },
    ],
  },
  { slug: 'zavrsna-smetka-2024', title: { mk: 'Завршна сметка на Општина Сарај за 2024', en: 'Final account of the Municipality of Saraj for 2024' }, publish: false, kind: { mk: 'Завршна сметка', en: 'Final account' }, hold: HOLD },
  { slug: 'predlog-budzet-2026', title: { mk: 'Предлог-буџет на Општина Сарај за 2026', en: 'Draft budget of the Municipality of Saraj for 2026' }, publish: false, kind: { mk: 'Буџет', en: 'Budget' }, hold: HOLD },
  { slug: 'gragjanski-budzet-2024', title: { mk: 'Граѓански буџет за 2024', en: 'Citizens’ budget for 2024' }, publish: false, kind: { mk: 'Граѓански буџет', en: 'Citizens’ budget' }, hold: HOLD },
  { slug: 'statut-2016', title: { mk: 'Статут на Општина Сарај (2016)', en: 'Statute of the Municipality of Saraj (2016)' }, publish: false, kind: { mk: 'Статут', en: 'Statute' }, hold: HOLD },
]

export const DOC_TOPIC: Record<string, import('../../taxonomy').TopicId> = {
  'budzet-2024': 'money', 'zavrsna-smetka-2024': 'money', 'predlog-budzet-2026': 'money', 'gragjanski-budzet-2024': 'money', 'statut-2016': 'decisions',
}
