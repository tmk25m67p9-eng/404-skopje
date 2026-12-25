import type { DocInfo } from '../../town/types'

/**
 * Scanned documents of Karpoš read by machine on 29 Nov 2026 (kit/ocr.py). Their text stays on the computer that made it
 * (public/towns/karpos/documents/ is ignored by git) until the project is hosted. The 2026 budget (20 Dec 2026, kit/latin-codes.py: lines of accounts and
 * project names, no person named) and the annual report are published. The annual report was published after kit/private-names.py and a full read of its text found no private individual's
 * name, number, phone or e-mail (6 Dec 2026); the others stay held: private names must not
 * appear, and no person has checked the text yet. A search by pattern found only elected officials' names in the first four;
 * machine reading misspells names, so that is not proof. The gazettes certainly name private people.
 */
const HOLD = { mk: 'Машински прочитан текст што уште не го проверил човек. Приватни имиња не се објавуваат.', en: 'Machine-read text that no person has checked yet. Private names are not published.' }
const HOLD_NAMES = { mk: 'Гласниците содржат имиња на приватни лица. Целиот текст е само за локален преглед.', en: 'The gazettes contain private individuals’ names. The full text is for local viewing only.' }
const gazette = (n: string): DocInfo => ({ slug: `glasnik-${n}-2026`, title: { mk: `Службен гласник ${Number(n)}/2026`, en: `Official Gazette ${Number(n)}/2026` }, publish: false, kind: { mk: 'Службен гласник', en: 'Official Gazette' }, hold: HOLD_NAMES })

export const DOCUMENTS: DocInfo[] = [
  {
    slug: 'budzet-2026', title: { mk: 'Буџет на Општина Карпош за 2026', en: 'Budget of the Municipality of Karpoš for 2026' }, publish: true, kind: { mk: 'Буџет', en: 'Budget' },
    summary: [
      { text: { mk: 'Вкупно: 2.159.676.279 денари: основен буџет 1.332.434.279, самофинансирачки активности 77.551.000, дотации 715.336.000, донации 34.355.000. Во колоната за претходниот буџет стои 1.872.582.953.', en: 'Total: 2,159,676,279 denars: core budget 1,332,434,279, self-financed activities 77,551,000, grants 715,336,000, donations 34,355,000. The column for the previous budget gives 1,872,582,953.' }, page: 1, checked: true },
      { text: { mk: 'Приходи: даночни 569.500.000, неданочни 88.551.000, капитални 22.650.000, трансфери и донации 1.478.975.279.', en: 'Revenue: taxes 569,500,000, non-tax 88,551,000, capital 22,650,000, transfers and donations 1,478,975,279.' }, page: 1, checked: true },
      { text: { mk: 'Расходи: плати и надоместоци 833.921.000, капитални расходи 792.930.279, стоки и услуги 397.997.000, субвенции и трансфери 118.978.000, социјални бенефиции 7.800.000, отплата на главница 6.400.000, камати 1.000.000, резерви 650.000.', en: 'Spending: salaries and allowances 833,921,000, capital spending 792,930,279, goods and services 397,997,000, subsidies and transfers 118,978,000, social benefits 7,800,000, loan principal 6,400,000, interest 1,000,000, reserves 650,000.' }, page: 4, checked: true },
      { text: { mk: 'Советот подоцна го менуваше буџетот, па износите во „Пари и договори“ се поинакви.', en: 'The Council changed the budget later, so the figures under “Money and contracts” differ.' } },
      { text: { mk: 'Текстот во оригиналот е запишан со латинични кодови од стар фонт и не се пребарува на кирилица. Овде буквите се претворени во кирилица, без машинско читање: бројките се како во датотеката.', en: 'The original’s text is stored in Latin codes from an old font and cannot be searched in Cyrillic. Here the letters are turned into Cyrillic, with no machine reading: the figures are as the file has them.' } },
    ],
  },
  {
    slug: 'godisen-izvestaj-2025', title: { mk: 'Годишен извештај и годишна сметка за 2025', en: 'Annual report and annual account for 2025' }, publish: true, kind: { mk: 'Завршна сметка', en: 'Annual account' },
    summary: [
      { text: { mk: 'Објавен во „Службен гласник на Општина Карпош“ број 6 од 11.03.2026; Советот го донел на 10. седница, 10 март 2026.', en: 'Published in the Municipality’s Official Gazette no. 6 of 11 Mar 2026; the Council adopted it at its 10th session on 10 Mar 2026.' }, page: 1 },
      { text: { mk: 'Содржина: извештај за средствата и изворите, за побарувањата и обврските, за реализација на програмите и образложение по сектори.', en: 'Contents: reports on assets and their sources, on receivables and obligations, on the programmes, and an explanation by sector.' }, page: 2 },
      { text: { mk: 'Текстот е прочитан машински и може да има грешки во броевите и во табелите: секогаш проверете ја оригиналната страница.', en: 'The text is machine-read and can contain wrong digits, above all in tables: always check the original page.' } },
    ],
  },
  { slug: 'statut', title: { mk: 'Статут на Општина Карпош', en: 'Statute of the Municipality of Karpoš' }, publish: false, kind: { mk: 'Статут', en: 'Statute' }, hold: HOLD },
  { slug: 'delovnik', title: { mk: 'Деловник за работа на Советот', en: 'The Council’s Rules of Procedure' }, publish: false, kind: { mk: 'Деловник', en: 'Rules of procedure' }, hold: HOLD },
  { slug: 'lista-na-informacii', title: { mk: 'Листа на информации од јавен карактер (2019)', en: 'List of public information (2019)' }, publish: false, kind: { mk: 'Листа на информации', en: 'List of information' }, hold: HOLD },
  ...['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '12', '13', '16', '17', '18', '19'].map(gazette),
]

export const DOC_TOPIC: Record<string, import('../../taxonomy').TopicId> = {
  'budzet-2026': 'money', 'godisen-izvestaj-2025': 'money', statut: 'decisions', delovnik: 'decisions', 'lista-na-informacii': 'rights',
  ...Object.fromEntries(DOCUMENTS.filter((d) => d.slug.startsWith('glasnik-')).map((d) => [d.slug, 'decisions' as const])),
}
