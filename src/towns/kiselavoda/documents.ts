import type { DocInfo } from '../../town/types'

/**
 * Documents of Kisela Voda listed on its pages on 20 Dec 2026. Nine were downloaded on 21 Dec 2026 with permission (the budget, its revision, the 2025
 * budget, final account and annual report 2025, gazettes 1 and 10, the Q1 report and the 2024 acts); their text is used only where legibility.ts, budget.ts
 * and decisions.ts say so. The readable copies stay on this computer (git ignores them). The others were not downloaded. Each entry says what it is and what the file’s header showed
 * (size and the date the server gives). No readable copy exists.
 */
const HOLD = { mk: 'Датотеката не е преземена; нема читлива копија. Отворете го оригиналот на сајтот на општината.', en: 'The file was not downloaded; no readable copy exists. Open the original on the municipality’s site.' }
const doc = (slug: string, mk: string, en: string, kmk: string, ken: string, fact: [string, string]) => ({ slug, title: { mk, en }, publish: false, kind: { mk: kmk, en: ken }, hold: HOLD, summary: [{ text: { mk: fact[0], en: fact[1] }, page: 1 }] })

export const DOCUMENTS: DocInfo[] = [
  doc('budzet-2026', 'Буџет на Општина Кисела Вода за 2026', 'Budget of the Municipality of Kisela Voda for 2026', 'Буџет', 'Budget', ['PDF, 1,9 MB; датотеката е од 16.2.2026 (заглавие). Текстот не е прочитан.', 'PDF, 1.9 MB; the file is dated 16 Feb 2026 (header). Its text was not read.']),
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
