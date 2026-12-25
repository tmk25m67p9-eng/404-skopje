/**
 * One line per finding (its number is its place in findings.ts): how much it matters, its topic, the kind of problem,
 * how sure we are (0 to 100), the yardstick area, and a short headline. Written by an unattended run on 18 Dec 2026; NOT approved.
 * After adding or moving a finding, change the numbers here, in severity.ts and in cards.json.
 *
 * Importance comes from the check (data/matrix.json): 1 substantial, 2 important, 3 small; "partly" is one step lower;
 * a dated record is small; a result that passes or is open keeps the level written here (listed in QUESTIONS-aerodrom.md).
 * Certainty: 90 and over checked directly that day; 80 to 89 with small gaps; under 80 check again (the reason is on the finding's card).
 */
import type { T } from '../../i18n'
import type { ProblemId, TopicId } from '../../taxonomy'

type Row = [weight: 1 | 2 | 3, topic: TopicId, problem: ProblemId, certainty: number, area: string, headline?: T]
const h = (mk: string, en: string): T => ({ mk, en })

export const ROWS: Record<number, Row> = {
  1: [2, 'money', 'cant-read', 90, 'K', h('Ниту една страница од кварталниот извештај за 2025 не се пребарува', 'No page of the 2025 quarterly report can be searched')],
  2: [2, 'money', 'cant-read', 88, 'K', h('Годишните сметки за 2025 и 2024 се скенирани', 'The 2025 and 2024 annual accounts are scans')],
  3: [2, 'money', 'not-found', 72, 'E', h('Нема извештај за третиот квартал од 2026', 'No third-quarter 2026 report was found')],
  4: [3, 'money', 'on-record', 92, 'E', h('208 договори, околу 2.591 милион денари', '208 contracts, about 2,591 million denars')],
  5: [3, 'money', 'on-record', 92, 'E', h('Најголемиот договор на порталот, „Смарт Аеродром“, е раскинат', 'The portal’s largest contract, “Smart Aerodrom”, was terminated')],
  6: [1, 'money', 'cant-read', 88, 'K', h('Табелите во буџетот за 2026 не се пребаруваат на кирилица', 'The tables of the 2026 budget cannot be searched in Cyrillic')],
  7: [3, 'decisions', 'on-record', 80, 'K', h('Две верзии на Статутот, а не се кажува која важи', 'Two versions of the Statute, and no word on which applies')],
  8: [2, 'decisions', 'wrong', 85, 'F', h('Десет од 13 покани за седници се објавени помалку од 7 дена порано', 'Ten of 13 session invitations appear less than 7 days ahead')],
  9: [2, 'rights', 'cant-open', 90, 'D', h('35 од 90 линкови во листата на информации водат никаде', '35 of 90 links in the list of information lead nowhere')],
  10: [2, 'websites', 'wrong', 88, 'A', h('Ниту една тестирана страница не поминува', 'No tested page passes the access rules')],
  11: [3, 'websites', 'wrong', 92, 'J', h('Две страници од менито се празни', 'Two pages in the menu are empty')],
  12: [2, 'privacy', 'wrong', 82, 'H', h('Изјавата за приватност е WordPress-шаблон на англиски', 'The privacy page is an English WordPress template')],
  13: [2, 'privacy', 'wrong', 80, 'H', h('Насловната бара надворешна статистика пред согласност', 'The home page asks outside statistics services before consent')],
  14: [2, 'websites', 'wrong', 90, 'J', h('Зборови со латински и кирилични букви заедно', 'Words that mix Latin and Cyrillic letters')],
  15: [2, 'websites', 'wrong', 88, 'J', h('Контакт на одделенија на бесплатна приватна пошта', 'Departments’ contacts on a free private mailbox')],
  16: [2, 'services', 'only-part', 75, 'E', h('Страницата „е-услуги“ вели „наскоро“', 'The “e-services” page says “soon”')],
  17: [2, 'websites', 'wrong', 85, 'A', h("Менито и пребарувањето не можат да се користат со тастатура", "The menu and the search cannot be used with a keyboard")], // ACC-06, not reviewed
  18: [2, 'websites', 'not-found', 80, 'A', h("Нема изјава за пристапност на сајтот", "The site has no accessibility statement")], // ACC-05, not reviewed
  19: [1, 'websites', 'wrong', 90, 'A', h("Слика-линк на насловната нема име за читачите на екран", "A picture link on the home page has no name for a screen reader")], // ACC-02, not reviewed
  33: [1, "decisions", "not-found", 80, "F"], // DEC-07, not reviewed
  34: [1, "schools", "not-found", 80, "G"], // ACT-04, not reviewed
  35: [2, "rights", "not-found", 70, "G", h("Одговорите на прашањата не се објавуваат", "Answers to questions are not published")], // ACT-05, not reviewed
  36: [2, "services", "not-found", 80, "C", h("Барањата се датотеки за преземање", "Requests are files to download")], // SRV-02, not reviewed
  37: [2, "services", "only-part", 85, "C", h("Проблем се пријавува, но не се гледа што било понатаму", "A problem can be reported, but not followed")], // SRV-04, corrected on 23 Dec 2026, not reviewed
  38: [1, "websites", "cant-open", 92, "A"], // BAS-01, not reviewed
  39: [3, "environment", "not-found", 90, "M", h("Бројот 112 не е на насловната", "The number 112 is not on the home page")], // SAF-01, not reviewed
  40: [2, "decisions", "cant-read", 85, "K", h("Два гласника за 2026 немаат текст на објавата", "Two 2026 gazettes hold no text of the notice")], // DOC-03, not reviewed
}

const column = <X>(pick: (r: Row) => X): Record<number, X> => Object.fromEntries(Object.entries(ROWS).map(([n, r]) => [n, pick(r)]))
export const WEIGHT = column((r) => r[0])
export const CLASSIFICATION = column((r): [TopicId, ProblemId] => [r[1], r[2]])
export const CERTAINTY = column((r) => r[3])
export const AREAS = column((r) => r[4])
export const HEADLINES: Record<number, T> = Object.fromEntries(Object.entries(ROWS).flatMap(([n, r]) => (r[5] ? [[n, r[5]]] : [])))
