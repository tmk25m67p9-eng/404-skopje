/**
 * One line per finding (its number is its id in findings.ts): importance, topic, kind of problem, certainty (0 to 100), the yardstick area and a short headline.
 * DRAFTED by an unattended run on 18 Dec 2026; NOT reviewed. Importance follows the written rule (data/matrix.json `ratings.rule`): a fail takes the check's rating,
 * a partly one step lower, a dated record is small. kit/importance.mjs tests it. Substantial findings take their headline from severity.ts.
 */
import type { T } from '../../i18n'
import type { ProblemId, TopicId } from '../../taxonomy'

type Row = [weight: 1 | 2 | 3, topic: TopicId, problem: ProblemId, certainty: number, area: string, headline?: T]
const h = (mk: string, en: string): T => ({ mk, en })

export const ROWS: Record<number, Row> = {
  1: [1, "privacy", "wrong", 92, "I", h("Скриени линкови за коцкање на секоја отворена страница", "Hidden gambling links on every page opened")],
  2: [1, "websites", "cant-open", 95, "B", h("Три линка од менито водат до „404“", "Three menu links lead to “404”")],
  3: [3, "websites", "not-found", 95, "B", h("Четири страници од менито се празни", "Four menu pages are empty")],
  4: [3, "websites", "wrong", 70, "J", h("Во кодот на страницата „Комисии“ стои пробен наслов на англиски", "A placeholder English heading sits in the code of the “Committees” page")],
  5: [2, "money", "out-of-date", 88, "B", h("Страницата за финансии покажува буџет од 2023", "The finance page shows a 2023 budget")],
  6: [2, "decisions", "out-of-date", 88, "G", h("Извештајот на градоначалникот е за 2021-2023", "The mayor’s report covers 2021-2023")],
  7: [2, "websites", "only-part", 82, "N", h("Јазичното мени е машински превод", "The language menu is machine translation")],
  8: [2, "websites", "wrong", 90, "A", h("Насловната нарушува сериозни правила за пристапност", "The home page breaks serious accessibility rules")],
  9: [1, "websites", "wrong", 85, "A", h("Линкови и слики без име или опис", "Links and pictures without a name or description")],
  10: [2, "websites", "wrong", 85, "N", h("Насловната пренесува над 6 MB", "The home page transfers over 6 MB")],
  11: [2, "websites", "not-found", 75, "A", h("Нема изјава за пристапност на сајтот", "The site has no accessibility statement")],
  12: [3, "privacy", "not-found", 85, "I", h("Сајтот не праќа заштитни заглавија на прелистувачот", "The site does not send browser-protection headers")],
  13: [3, "privacy", "only-part", 85, "H", h("Насловната вчитува код и фонтови од надворешни мрежи", "The home page loads code and fonts from outside networks")],
  14: [2, "privacy", "not-found", 75, "H", h("Формулар што бара лични податоци нема известување за приватност", "A form asking for personal data has no privacy notice")],
  15: [1, "money", "cant-read", 88, "K", h("Буџетот за 2026 главно не се пребарува на кирилица", "Most of the 2026 budget cannot be searched in Cyrillic")],
  16: [3, "money", "on-record", 85, "E", h("Буџетот се објавува, на друг сајт", "The budget is published, on another site")],
  17: [2, "money", "only-part", 70, "E", h("Третиот квартален извештај за 2026 не е на страницата", "The third-quarter 2026 report is not on the page")],
  18: [2, "money", "out-of-date", 85, "E", h("Планови за набавки само за 2023 и 2024", "Procurement plans only for 2023 and 2024")],
  19: [3, "money", "on-record", 92, "E", h("303 договори, околу 2.299 милиони денари", "303 contracts, about 2,299 million denars")],
  20: [1, "rights", "out-of-date", 90, "D", h("Листата на информации е од 2014", "The list of information is from 2014")],
  21: [2, "rights", "cant-read", 88, "K", h("Извештаите за барањата за информации се скенирани", "The reports on information requests are scans")],
  22: [1, "decisions", "only-part", 80, "F", h("Записниците запираат на 18-та седница", "The minutes stop at the 18th session")],
  23: [3, "decisions", "on-record", 85, "F", h("Службениот гласник е објавен за 2025 и 2026", "The Official Gazette is published for 2025 and 2026")],
  24: [3, "decisions", "on-record", 92, "K", h("Статутот е објавен и се пребарува на кирилица", "The Statute is published and can be searched in Cyrillic")],
  25: [3, "schools", "wrong", 85, "J", h("Линкот „Веб портал“ на едно училиште води до друго училиште", "A school’s “Web portal” link leads to another school")],
  26: [2, "schools", "not-found", 90, "B", h("Годишните програми и сметки на училиштата немаат линк", "The schools’ annual programmes and accounts have no link")],
  27: [3, "schools", "only-part", 90, "K", h("Три основни училишта немаат линк до самоевалуација", "Three primary schools have no link to a self-evaluation")],
  29: [3, "decisions", "on-record", 80, "F", h("Општината пишува за пет граѓански форуми за буџетот за 2027", "The municipality writes about five citizens’ forums on the 2027 budget")],
  30: [2, 'websites', 'wrong', 85, 'A', h("Подменијата не се отвораат, а во страничното мени не се гледа изборот", "Submenus do not open, and the side menu shows no focus")], // ACC-06, not reviewed
  56: [2, "decisions", "only-part", 85, "F", h("Јавна презентација на план во работен ден во 10 часот", "A public presentation of a plan at 10:00 on a working day")], // DEC-06, not reviewed
  57: [1, "rights", "only-part", 85, "G"], // ACT-03, not reviewed
  58: [1, "schools", "not-found", 78, "G"], // ACT-04, not reviewed
  59: [2, "rights", "not-found", 78, "G", h("Одговорите на прашањата не се објавуваат", "Answers to questions are not published")], // ACT-05, not reviewed
  60: [2, "services", "not-found", 75, "C", h("Барањата се датотеки за преземање", "Requests are files to download")], // SRV-02, not reviewed
  61: [2, "services", "only-part", 85, "C", h("Проблем се пријавува, но не се гледа што било понатаму", "A problem can be reported, but not followed")], // SRV-04, not reviewed
  62: [3, "environment", "not-found", 90, "M", h("Бројот 112 не е на насловната", "The number 112 is not on the home page")], // SAF-01, not reviewed
  63: [3, "decisions", "wrong", 88, "F", h("Една адреса на советник е погрешно напишана", "One councillor’s address is mistyped")], // ACT-01, not reviewed
}

const column = <X>(pick: (r: Row) => X): Record<number, X> => Object.fromEntries(Object.entries(ROWS).map(([n, r]) => [n, pick(r)]))
export const WEIGHT = column((r) => r[0])
export const CLASSIFICATION = column((r): [TopicId, ProblemId] => [r[1], r[2]])
export const CERTAINTY = column((r) => r[3])
export const AREAS = column((r) => r[4])
export const HEADLINES: Record<number, T> = Object.fromEntries(Object.entries(ROWS).flatMap(([n, r]) => (r[5] ? [[n, r[5]]] : [])))
