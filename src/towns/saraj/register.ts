/**
 * One line per finding (its number is its place in findings.ts): how much it matters, its topic, the kind of problem,
 * how sure we are (0 to 100), the yardstick area, and a short headline. Substantial findings take their headline from severity.ts.
 * Written 18 Dec 2026 (first pass, not reviewed).
 *
 * Importance comes from the check (data/matrix.json): 1 substantial, 2 important, 3 small; "partly" is one step lower.
 * Certainty: 90 and over checked directly that day; 80 to 89 with small gaps; under 80 check again (the reason is on the finding's card).
 */
import type { T } from '../../i18n'
import type { ProblemId, TopicId } from '../../taxonomy'

type Row = [weight: 1 | 2 | 3, topic: TopicId, problem: ProblemId, certainty: number, area: string, headline?: T]
const h = (mk: string, en: string): T => ({ mk, en })

export const ROWS: Record<number, Row> = {
  1: [1, 'money', 'cant-read', 92, 'K'],
  2: [1, 'money', 'cant-read', 92, 'K'],
  3: [1, 'money', 'not-found', 65, 'E'],
  4: [3, 'money', 'wrong', 90, 'J', h('Линкот „Завршна сметка 2018“ отвора Статут', 'The “final account 2018” link opens a Statute')],
  5: [3, 'money', 'on-record', 90, 'E', h('91 договор, околу 919 милиони денари', '91 contracts, about 919 million denars')],
  6: [2, 'decisions', 'out-of-date', 75, 'F', h('Најновиот службен гласник на сајтот е од февруари 2025', 'The newest gazette on the site is from February 2025')],
  7: [2, 'decisions', 'not-found', 70, 'F', h('Не најдовме записници од седниците на Советот', 'No minutes of Council sessions were found')],
  8: [3, 'websites', 'wrong', 90, 'J', h('Празни страници и страници од шаблонот', 'Empty pages and theme pages')],
  9: [3, 'websites', 'wrong', 90, 'J', h('Порака за поставување на додаток на внатрешните страници', 'A plugin set-up message on the inner pages')],
  10: [2, 'services', 'only-part', 85, 'C', h('Страницата за пријава на проблем нема формулар', 'The report-a-problem page shows no form')],
  11: [2, 'websites', 'wrong', 85, 'A', h('Ниту една тестирана страница не поминува', 'No tested page passes the access rules')],
  12: [2, 'websites', 'not-found', 75, 'A', h('Нема изјава за пристапност', 'No accessibility statement was found')],
  13: [2, 'websites', 'wrong', 85, 'B', h('Насловната носи над 5 MB', 'The home page transfers over 5 MB')],
  14: [2, 'websites', 'wrong', 85, 'J', h('Зборови со латинични и кирилични букви', 'Words that mix Latin and Cyrillic letters')],
  15: [3, 'websites', 'wrong', 85, 'J', h('Англиски текст од шаблонот на македонската верзија', 'English template text on the Macedonian version')],
  16: [3, 'environment', 'not-found', 90, 'M'],
  17: [2, 'privacy', 'wrong', 80, 'H', h('Facebook и Google Fonts се вчитуваат пред избор', 'Facebook and Google Fonts load before any choice')],
  18: [3, 'privacy', 'not-found', 90, 'I', h('Недостасуваат заштитни поставки', 'Protective settings are missing')],
  19: [1, 'websites', 'wrong', 80, 'A'],
  20: [2, 'websites', 'wrong', 85, 'A', h("Во подменијата и на копчето за испраќање не се гледа изборот", "Submenus and the send button show no focus")], // ACC-06, not reviewed
  30: [2, "money", "not-found", 85, "K", h("Не најдовме квартални извештаи за буџетот", "No quarterly budget reports were found")], // MON-02, not reviewed
  31: [2, "rights", "not-found", 80, "K", h("Не најдовме отворени податоци", "No open data was found")], // OPD-01, not reviewed
  32: [1, "rights", "not-found", 80, "G"], // ACT-03, not reviewed
  33: [1, "schools", "not-found", 80, "G"], // ACT-04, not reviewed
  34: [2, "rights", "not-found", 78, "G", h("Одговорите на прашањата не се објавуваат", "Answers to questions are not published")], // ACT-05, not reviewed
  35: [2, "services", "not-found", 80, "C", h("Барањата се датотеки за преземање", "Requests are files to download")], // SRV-02, not reviewed
  36: [2, "decisions", "cant-read", 92, "K", h("Деловникот на Советот е скениран", "The Council’s Rules of Procedure are a scan")], // DOC-04, not reviewed
}

const column = <X>(pick: (r: Row) => X): Record<number, X> => Object.fromEntries(Object.entries(ROWS).map(([n, r]) => [n, pick(r)]))
export const WEIGHT = column((r) => r[0])
export const CLASSIFICATION = column((r): [TopicId, ProblemId] => [r[1], r[2]])
export const CERTAINTY = column((r) => r[3])
export const AREAS = column((r) => r[4])
export const HEADLINES: Record<number, T> = Object.fromEntries(Object.entries(ROWS).flatMap(([n, r]) => (r[5] ? [[n, r[5]]] : [])))
