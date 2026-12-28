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
  3: [3, 'money', 'wrong', 92, 'J', h('Извештајот е насловен „до 31.09.2026“', 'A report is titled “to 31.09.2026”')],
  4: [3, 'money', 'on-record', 90, 'E', h('318 договори, околу 4.205 милиони денари', '318 contracts, about 4,205 million denars')],
  5: [2, 'decisions', 'not-found', 70, 'F', h('На страницата „Совет“ нема седници, дневни редови и одлуки', 'The “Council” page has no sessions, agendas or decisions')],
  6: [3, 'environment', 'not-found', 85, 'M'],
  7: [1, 'services', 'not-found', 85, 'C'],
  8: [2, 'privacy', 'not-found', 70, 'H', h('Формуларот за проблем не објаснува за личните податоци', 'The problem form says nothing about personal data')],
  9: [1, 'websites', 'cant-open', 95, 'B'],
  10: [1, 'websites', 'wrong', 80, 'A'],
  11: [2, 'websites', 'wrong', 85, 'A', h('Ниту една тестирана страница не поминува', 'No tested page passes the access rules')],
  12: [2, 'websites', 'wrong', 85, 'N', h('Три од пет страници не стојат на екран од телефон', 'Three of five pages do not fit a phone screen')],
  13: [2, 'websites', 'wrong', 85, 'B', h('Страницата „Вести“ пренесува 35 MB', 'The “News” page transfers 35 MB')],
  14: [2, 'websites', 'wrong', 88, 'I', h('Службениот гласник е на „http://“ адреса', 'The official gazette is at an “http://” address')],
  15: [3, 'privacy', 'not-found', 90, 'I', h('Недостасуваат заштитни поставки', 'Protective settings are missing')],
  16: [3, 'privacy', 'wrong', 85, 'H', h('Фонтови и код од надвор се вчитуваат пред избор', 'Outside fonts and code load before any choice')],
  17: [2, 'websites', 'not-found', 80, 'A', h("Нема изјава за пристапност на сајтот", "The site has no accessibility statement")], // ACC-05, not reviewed
  20: [2, "rights", "out-of-date", 85, "K", h("Отворените податоци за буџетот се од 2021", "The open budget data is from 2021")], // OPD-02, not reviewed
  21: [2, "rights", "not-found", 78, "G", h("Нема телефон за лицето за информации, а список на информации не најдовме", "No telephone for the information officer, and no list of information found")], // RTK-04, not reviewed
  22: [1, "rights", "only-part", 82, "G"], // ACT-03, not reviewed
  23: [1, "schools", "not-found", 85, "G"], // ACT-04, not reviewed
}

const column = <X>(pick: (r: Row) => X): Record<number, X> => Object.fromEntries(Object.entries(ROWS).map(([n, r]) => [n, pick(r)]))
export const WEIGHT = column((r) => r[0])
export const CLASSIFICATION = column((r): [TopicId, ProblemId] => [r[1], r[2]])
export const CERTAINTY = column((r) => r[3])
export const AREAS = column((r) => r[4])
export const HEADLINES: Record<number, T> = Object.fromEntries(Object.entries(ROWS).flatMap(([n, r]) => (r[5] ? [[n, r[5]]] : [])))
