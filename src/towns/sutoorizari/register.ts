/**
 * One line per finding (its number is its place in findings.ts): how much it matters, its topic, the kind of problem,
 * how sure we are (0 to 100), the yardstick area, and a short headline. Written by an unattended run on 18 Dec 2026; NOT approved.
 * After adding or moving a finding, change the numbers here, in severity.ts and in cards.json.
 *
 * Importance comes from the check (data/matrix.json): 1 substantial, 2 important, 3 small; "partly" is one step lower;
 * a dated record is small; a result that passes or is open keeps the level written here.
 * Certainty: 90 and over checked directly that day; 80 to 89 with small gaps; under 80 check again (the reason is on the finding's card).
 */
import type { T } from '../../i18n'
import type { ProblemId, TopicId } from '../../taxonomy'

type Row = [weight: 1 | 2 | 3, topic: TopicId, problem: ProblemId, certainty: number, area: string, headline?: T]
const h = (mk: string, en: string): T => ({ mk, en })

export const ROWS: Record<number, Row> = {
  1: [1, 'money', 'cant-read', 88, 'K', h('Буџетите за 2026 и 2025 не се пребарливи: скенирана слика и стар фонт', 'The 2026 and 2025 budgets cannot be searched: a scan and an old font')],
  2: [1, 'money', 'cant-read', 88, 'K', h('Завршната сметка за 2025 не се пребарува на кирилица', 'The 2025 final account cannot be searched in Cyrillic')],
  3: [1, 'decisions', 'cant-read', 82, 'K', h('Скоро половина од страниците во два гласника се слики', 'Nearly half the pages of two gazette issues are pictures')],
  4: [2, 'decisions', 'cant-read', 90, 'K', h('Статутот е скениран, на 19 страници, без текст', 'The Statute is a 19-page scan with no text')],
  5: [2, 'money', 'cant-read', 80, 'K', h('Кварталните извештаи се слики; нема за вториот и третиот квартал 2026', 'The quarterly reports are pictures; none for the second and third quarter of 2026')],
  6: [3, 'money', 'on-record', 92, 'E', h('105 договори, околу 445 милиони денари', '105 contracts, about 445 million denars')],
  7: [1, 'websites', 'cant-read', 88, 'A', h('Слики без опис; календарот и шемата се само слики', 'Pictures without a description; the calendar and the chart are only pictures')],
  8: [2, 'websites', 'wrong', 90, 'A', h('Насловната паѓа на 7 автоматски правила за пристапност', 'The home page fails 7 automatic accessibility rules')],
  9: [3, 'websites', 'wrong', 92, 'J', h('13 страници од шаблонот се јавно отворени', '13 template pages are publicly open')],
  10: [2, 'websites', 'not-found', 88, 'N', h('Англиската насловна е празна', 'The English home page is empty')],
  11: [2, 'websites', 'wrong', 90, 'I', h('Сајтот се отвора и преку http://, без пренасочување', 'The site also opens over http://, with no redirect')],
  12: [3, 'websites', 'wrong', 88, 'I', h('Недостасува HSTS и други безбедносни заглавија', 'HSTS and other protective headers are missing')],
  13: [2, 'websites', 'wrong', 85, 'N', h('Насловната пренесува над 3 MB', 'The home page transfers over 3 MB')],
  14: [2, 'privacy', 'wrong', 82, 'H', h('Барања до Facebook пред каков било избор', 'Requests to Facebook before any choice')],
  15: [2, 'websites', 'wrong', 90, 'G', h('Контакт на бесплатна приватна пошта', 'Contacts on a free private mailbox')],
  16: [2, 'decisions', 'not-found', 78, 'F', h('Нема страница со дневен ред и материјали за седниците', 'No page with agendas and materials for the sessions')],
  17: [2, 'websites', 'wrong', 85, 'A', h("Паѓачките менија не се отвораат со тастатура", "The drop-down menus do not open with a keyboard")], // ACC-06, not reviewed
  18: [2, 'websites', 'not-found', 72, 'A', h("Не најдовме изјава за пристапност", "We found no accessibility statement")], // ACC-05, not reviewed
  29: [2, "rights", "not-found", 92, "K", h("Не најдовме отворени податоци", "No open data was found")], // OPD-01, not reviewed
  30: [2, "decisions", "wrong", 85, "F", h("Седница најавена на сајтот еден ден порано", "A session announced on the site one day ahead")], // DEC-05, not reviewed
  31: [1, "decisions", "not-found", 90, "G"], // ACT-01, not reviewed
  32: [1, "rights", "only-part", 78, "G"], // ACT-03, not reviewed
  33: [1, "rights", "not-found", 85, "G"], // RTK-05, not reviewed
  34: [1, "schools", "not-found", 75, "G"], // ACT-04, not reviewed
  35: [2, "services", "not-found", 80, "C", h("Барањата се датотеки за преземање", "Requests are files to download")], // SRV-02, not reviewed
  36: [1, "services", "not-found", 82, "C"], // SRV-04, not reviewed
  37: [3, "environment", "not-found", 90, "M", h("Бројот 112 не е на насловната", "The number 112 is not on the home page")], // SAF-01, not reviewed
  38: [1, "decisions", "not-found", 80, "F"], // DEC-07, not reviewed
}

const column = <X>(pick: (r: Row) => X): Record<number, X> => Object.fromEntries(Object.entries(ROWS).map(([n, r]) => [n, pick(r)]))
export const WEIGHT = column((r) => r[0])
export const CLASSIFICATION = column((r): [TopicId, ProblemId] => [r[1], r[2]])
export const CERTAINTY = column((r) => r[3])
export const AREAS = column((r) => r[4])
export const HEADLINES: Record<number, T> = Object.fromEntries(Object.entries(ROWS).flatMap(([n, r]) => (r[5] ? [[n, r[5]]] : [])))
