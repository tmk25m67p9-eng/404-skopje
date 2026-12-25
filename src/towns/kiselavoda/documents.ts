import type { DocInfo } from '../../town/types'

/**
 * Documents of Kisela Voda listed on its pages on 20 Dec 2026. Nine were downloaded on 21 Dec 2026 with permission (the budget, its revision, the 2025
 * budget, final account and annual report 2025, gazettes 1 and 10, the Q1 report and the 2024 acts); their text is used only where legibility.ts, budget.ts
 * and decisions.ts say so. The 2026 budget has a readable copy on the site since 25 Dec 2026 (kit/latin-codes.py). The others were not downloaded. Each entry says what it is
 * and what the file’s header showed (size and the date the server gives).
 */
const HOLD = { mk: 'Нема читлива копија на овој сајт. Отворете го оригиналот на сајтот на општината.', en: 'There is no readable copy on this site. Open the original on the municipality’s site.' }
const doc = (slug: string, mk: string, en: string, kmk: string, ken: string, fact: [string, string]) => ({ slug, title: { mk, en }, publish: false, kind: { mk: kmk, en: ken }, hold: HOLD, summary: [{ text: { mk: fact[0], en: fact[1] }, page: 1 }] })

export const DOCUMENTS: DocInfo[] = [
  {
    slug: 'budzet-2026', title: { mk: 'Буџет на Општина Кисела Вода за 2026', en: 'Budget of the Municipality of Kisela Voda for 2026' }, publish: true, kind: { mk: 'Буџет', en: 'Budget' },
    summary: [
      { text: { mk: 'Советот го донел буџетот на 30.12.2025, на шестата седница.', en: 'The council adopted the budget on 30 Dec 2025, at its sixth session.' }, page: 1 },
      { text: { mk: 'Приходи во член 1: 1.428.942.319 денари: даночни 408.688.439, неданочни 88.561.600, капитални 44.575.000, дотации 610.340.272, трансфери 268.969.823, донации 7.807.185.', en: 'Revenue in Article 1: 1,428,942,319 denars: taxes 408,688,439, non-tax 88,561,600, capital 44,575,000, grants 610,340,272, transfers 268,969,823, donations 7,807,185.' }, page: 1, checked: true },
      { text: { mk: 'Расходи: 1.578.271.060 денари, од кои 3.000.000 се резерви.', en: 'Spending: 1,578,271,060 denars, of which 3,000,000 are reserves.' }, page: 1, checked: true },
      { text: { mk: 'По намени: плати и надоместоци 674.905.864, капитални расходи 521.742.519, стоки и услуги 303.143.677, субвенции и трансфери 60.039.000, отплата на главница 12.940.000, резерви 3.000.000, камати 2.500.000.', en: 'By purpose: salaries and allowances 674,905,864, capital spending 521,742,519, goods and services 303,143,677, subsidies and transfers 60,039,000, loan repayment 12,940,000, reserves 3,000,000, interest 2,500,000.' }, page: 5, checked: true },
      { text: { mk: 'Ова е буџетот како што е донесен. Во 2026 е менуван двапати, на 22.5.2026 и на 10.9.2026; измените не се вклучени.', en: 'This is the budget as adopted. It was changed twice in 2026, on 22 May and on 10 Sep; the changes are not included.' } },
      { text: { mk: 'Текстот во оригиналот е запишан со латинични кодови од стар фонт и не се пребарува на кирилица. Овде буквите се претворени во кирилица, без машинско читање; грешките во пишувањето се од оригиналот.', en: 'The original’s text is stored in Latin codes from an old font and cannot be searched in Cyrillic. Here the letters are turned into Cyrillic, with no machine reading; the spelling mistakes are the original’s own.' } },
    ],
  },
  doc('rebalans-1-2026', 'Ребаланс бр. 1 на буџетот за 2026', 'Revision no. 1 of the 2026 budget', 'Буџет', 'Budget', ['PDF, 2,8 MB; датотеката е од 24.9.2026 (заглавие); содржи измена на буџетот од 11 седница (22.5.2026): расходи 1.608.399.973. Има и подоцнежна измена од 10.9.2026 во Службен гласник бр. 10.', 'PDF, 2.8 MB; the file is dated 24 Sep 2026 (header); it holds the budget change of the 11th session (22 May 2026): spending 1,608,399,973. A later change of 10 Sep 2026 is in gazette no. 10.']),
  doc('zavrsna-smetka-2025', 'Завршна сметка за 2025', 'Final account for 2025', 'Завршна сметка', 'Final account', ['PDF, 1,3 MB; датотеката е од 10.7.2026 (заглавие). Текстот не е прочитан.', 'PDF, 1.3 MB; the file is dated 10 Jul 2026 (header). Its text was not read.']),
  doc('godisen-izvestaj-2025', 'Годишен извештај за 2025', 'Annual report for 2025', 'Годишен извештај', 'Annual report', ['PDF, 5,2 MB; датотеката е од 10.7.2026 (заглавие). Текстот не е прочитан.', 'PDF, 5.2 MB; the file is dated 10 Jul 2026 (header). Its text was not read.']),
  doc('kvartalen-izvestaj-2026-1', 'Квартален извештај, прв квартал 2026', 'Quarterly report, first quarter 2026', 'Квартален извештај', 'Quarterly report', ['PDF, 305 KB; датотеката е од 24.9.2026 (заглавие). Текстот не е прочитан.', 'PDF, 305 KB; the file is dated 24 Sep 2026 (header). Its text was not read.']),
  doc('glasnik-2026-10', 'Службен гласник бр. 10 од 2026', 'Official gazette no. 10 of 2026', 'Службен гласник', 'Official gazette', ['PDF, 1,4 MB; датотеката е од 3.12.2026 (заглавие). Текстот не е прочитан.', 'PDF, 1.4 MB; the file is dated 3 Dec 2026 (header). Its text was not read.']),
  doc('gragjanski-budzet-2024', 'Граѓански буџет за 2024', 'Citizens’ budget for 2024', 'Граѓански буџет', 'Citizens’ budget', ['PDF, 1,0 MB; датотеката е од 30.5.2024 (заглавие). Текстот не е прочитан.', 'PDF, 1.0 MB; the file is dated 30 May 2024 (header). Its text was not read.']),
]

export const DOC_TOPIC: Record<string, import('../../taxonomy').TopicId> = {
  'budzet-2026': 'money', 'rebalans-1-2026': 'money', 'zavrsna-smetka-2025': 'money', 'godisen-izvestaj-2025': 'money', 'kvartalen-izvestaj-2026-1': 'money', 'glasnik-2026-10': 'decisions', 'gragjanski-budzet-2024': 'money',
}
