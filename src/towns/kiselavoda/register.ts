/**
 * One line per finding (its number is its place in findings.ts): how much it matters, its topic, the kind of problem,
 * how sure we are (0 to 100), the yardstick area, and a short headline. Substantial findings take their headline from severity.ts.
 * Written 20 Dec 2026 (first pass, not reviewed).
 *
 * Importance comes from the check (data/matrix.json): 1 substantial, 2 important, 3 small; "partly" is one step lower.
 * Certainty: 90 and over checked directly that day; 80 to 89 with small gaps; under 80 check again (the reason is on the finding's card).
 */
import type { T } from '../../i18n'
import type { ProblemId, TopicId } from '../../taxonomy'

type Row = [weight: 1 | 2 | 3, topic: TopicId, problem: ProblemId, certainty: number, area: string, headline?: T]
const h = (mk: string, en: string): T => ({ mk, en })

export const ROWS: Record<number, Row> = {
  1: [1, 'websites', 'wrong', 95, 'J'],
  2: [2, 'websites', 'wrong', 90, 'I', h('Старата адреса нема цел синџир на сертификатот', 'The old address does not send the full certificate chain')],
  3: [3, 'websites', 'cant-open', 80, 'B', h('Сајтот понекогаш одговара „услугата не е достапна“', 'The site sometimes answers “service unavailable”')],
  4: [3, 'money', 'only-part', 85, 'E', h('Јавните набавки на страницата водат само до националниот портал', 'Public procurement on the page leads only to the national portal')],
  5: [2, 'websites', 'not-found', 75, 'A', h('Не најдовме изјава за пристапност', 'No accessibility statement was found')],
  7: [2, 'decisions', 'out-of-date', 85, 'F', h('Дневните редови на страницата завршуваат во мај 2024', 'The agendas on the page end in May 2024')],
  8: [1, 'decisions', 'not-found', 70, 'F'],
  9: [3, 'decisions', 'out-of-date', 85, 'F', h('Буџетските програми на страницата се за 2024', 'The budget programmes on the page are for 2024')],
  10: [3, 'money', 'out-of-date', 85, 'E', h('Граѓанскиот буџет на страницата е за 2024', 'The citizens’ budget on the page is for 2024')],
  12: [1, 'money', 'cant-read', 85, 'K', h('Буџетите и сметките не се пребаруваат на кирилица', 'The budgets and accounts cannot be searched in Cyrillic')],
  13: [1, 'websites', 'wrong', 90, 'A'], // ACC-02, not reviewed
  14: [2, 'websites', 'wrong', 85, 'A', h('Три од менијата не се отвораат со тастатура', 'Three of the menus cannot be opened with a keyboard')], // ACC-06, not reviewed
  15: [2, 'websites', 'wrong', 90, 'A', h('Линкови без име на секоја тестирана страница', 'Links with no name on every tested page')], // ACC-01, not reviewed
  16: [1, 'websites', 'wrong', 90, 'J'], // BAS-09, not reviewed
  11: [3, 'money', 'on-record', 90, 'E', h('189 договори, околу 1,5 милијарди денари', '189 contracts, about 1.5 billion denars')],
  27: [2, "rights", "not-found", 80, "K", h("Не најдовме отворени податоци", "No open data was found")], // OPD-01, not reviewed
  28: [1, "schools", "not-found", 80, "G"], // ACT-04, not reviewed
  29: [3, "rights", "not-found", 78, "G", h("Нема објавени одговори по февруари 2022", "No answers published since February 2022")], // ACT-05, not reviewed
  30: [2, "services", "not-found", 80, "C", h("Барањата се датотеки за преземање", "Requests are files to download")], // SRV-02, not reviewed
  31: [2, "services", "only-part", 85, "C", h("Проблем се пријавува, но не се гледа што било понатаму", "A problem can be reported, but not followed")], // SRV-04, not reviewed
  32: [1, "websites", "cant-open", 90, "A"], // BAS-01, not reviewed
  33: [3, "environment", "not-found", 90, "M", h("Бројот 112 не е на насловната", "The number 112 is not on the home page")], // SAF-01, not reviewed
  34: [1, "decisions", "not-found", 80, "F"], // DEC-07, not reviewed
}

const column = <X>(pick: (r: Row) => X): Record<number, X> => Object.fromEntries(Object.entries(ROWS).map(([n, r]) => [n, pick(r)]))
export const WEIGHT = column((r) => r[0])
export const CLASSIFICATION = column((r): [TopicId, ProblemId] => [r[1], r[2]])
export const CERTAINTY = column((r) => r[3])
export const AREAS = column((r) => r[4])
export const HEADLINES: Record<number, T> = Object.fromEntries(Object.entries(ROWS).flatMap(([n, r]) => (r[5] ? [[n, r[5]]] : [])))
