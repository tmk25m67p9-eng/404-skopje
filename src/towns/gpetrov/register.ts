/**
 * One line per finding (its number is its place in findings.ts): how much it matters, its topic, the kind of problem,
 * how sure we are (0 to 100), the yardstick area, and a short headline. Substantial findings take their headline from severity.ts.
 * Drafted by an unattended run on 18 Dec 2026; not reviewed by a person. Importance follows the rule in data/matrix.json (ratings.rule): a failed
 * check gives its finding the check's level, a partly passed one a level lower, a dated record Small; `open` keeps the level given here.
 * After adding or moving a finding, change the numbers here and in severity.ts.
 *
 * Importance: 1 substantial, 2 important, 3 small.
 * Certainty: 90 and over checked directly that day; 80 to 89 with small gaps; under 80 check again (the reason is in the comment).
 */
import type { T } from '../../i18n'
import type { ProblemId, TopicId } from '../../taxonomy'

type Row = [weight: 1 | 2 | 3, topic: TopicId, problem: ProblemId, certainty: number, area: string, headline?: T]
const h = (mk: string, en: string): T => ({ mk, en })

export const ROWS: Record<number, Row> = {
  1: [1, 'rights', 'cant-read', 92, 'D', h('Листата на информации е од 2023 и е скенирана', 'The list of information is from 2023, and a scan')], // the date on the stamp was read by eye on 23 Dec 2026
  2: [3, 'rights', 'cant-read', 80, 'D', h('Извештајот за барањата за 2025 е една скенирана страница', 'The 2025 report on requests is one scanned page')], // the date is the file's upload date
  3: [2, 'websites', 'cant-read', 82, 'K', h('Пет од 25 отворени документи не се пребаруваат', 'Five of 25 documents opened cannot be searched')], // not a random sample
  4: [3, 'money', 'only-part', 90, 'E', h('Списоците за набавки се рамка од националниот портал', 'The procurement lists are a frame of the national portal')],
  5: [3, 'money', 'on-record', 92, 'E', h('244 договори, околу 1.259 милиони денари', '244 contracts, about 1,259 million denars')], // subjects not searched by keyword yet
  6: [2, 'money', 'not-found', 88, 'E', h('Нема квартален извештај за 2026', 'No quarterly report for 2026')], // searched on the page and by file name in the library
  7: [2, 'money', 'out-of-date', 90, 'E', h('Страницата со изменетите буџети запира на 2024', 'The budget revisions page stops at 2024')],
  8: [1, 'decisions', 'not-found', 85, 'F', h('Нема службен гласник број 6 од 2026', 'No official gazette number 6 of 2026')],
  9: [1, 'rights', 'not-found', 80, 'G', h('Страницата за укажувачи не наведува надворешен орган', 'The whistleblower page names no outside body')],
  10: [3, 'rights', 'out-of-date', 85, 'G', h('Планот за спречување корупција е од 2021', 'The corruption-prevention plan is from 2021')], // period read from the file's year and creation date
  11: [2, 'websites', 'wrong', 90, 'A', h('Седум правила за пристапност се прекршени на насловната', 'Seven accessibility rules are broken on the home page')],
  12: [1, 'websites', 'wrong', 88, 'A', h('Слики и линкови-слики без опис', 'Pictures and picture links without a description')], // judgement; a second answer is due in 9b
  13: [2, 'websites', 'wrong', 95, 'N', h('Сајтот на македонски е означен како англиски', 'The Macedonian site is marked as English')],
  14: [3, 'websites', 'on-record', 90, 'A', h('Изјавата за пристапност е само на англиски', 'The accessibility statement is only in English')], // first read as “no statement”; corrected in the re-check (9b)
  15: [2, 'websites', 'wrong', 92, 'N', h('Насловната пренесува 5 MB', 'The home page transfers 5 MB')],
  16: [2, 'websites', 'wrong', 92, 'J', h('22 збора со мешани букви', '22 words with mixed letters')],
  17: [3, 'websites', 'wrong', 90, 'J', h('Делови од сајтот остануваат на англиски', 'Parts of the site stay in English')],
  18: [2, 'websites', 'not-found', 85, 'N', h('Нема страница на англиски', 'No page in English')], // judgement; a second answer is due in 9b
  19: [2, 'websites', 'cant-open', 80, 'B', h('Линкови до сајтови што не се отвораат', 'Links to sites that do not open')], // by program, from one computer; retry another day
  20: [3, 'websites', 'not-found', 90, 'J', h('Тринаесет празни страници', 'Thirteen empty pages')],
  21: [2, 'privacy', 'wrong', 82, 'I', h('Датотека од дното на секоја страница се отвора преку http', 'A file linked from every page opens over http')],
  22: [3, 'privacy', 'not-found', 90, 'I', h('Недостасуваат заштитни поставки', 'Protective settings are missing')],
  23: [3, 'privacy', 'wrong', 90, 'H', h('Фонтови од Google пред согласност', 'Google fonts before consent')],
  24: [2, 'rights', 'wrong', 92, 'G', h('Градинката дава приватна е-пошта како контакт', 'The kindergarten gives a private mailbox as its contact')],
  25: [3, 'environment', 'not-found', 85, 'M', h('На насловната нема 112', 'No 112 on the home page')], // home page only, on one day
  27: [1, 'money', 'cant-read', 88, 'K', h('44 од 50 страници на буџетот не се пребаруваат на кирилица', '44 of 50 pages of the budget cannot be searched in Cyrillic')], // counted by program: pages with no Cyrillic letter and Latin words
  28: [1, 'money', 'cant-read', 88, 'K', h('84 од 93 страници на завршната сметка не се пребаруваат на кирилица', '84 of 93 pages of the final account cannot be searched in Cyrillic')],
  29: [2, 'money', 'cant-read', 88, 'K', h('345 од 374 страници на кварталните извештаи не се пребаруваат на кирилица', '345 of 374 pages of the quarterly reports cannot be searched in Cyrillic')],
  30: [1, 'decisions', 'cant-read', 88, 'K', h('565 страници од гласниците за 2026 не се пребаруваат на кирилица', '565 pages of the 2026 gazettes cannot be searched in Cyrillic')],
  26: [2, 'services', 'only-part', 80, 'C', h('„Пријави проблем“ е општ формулар без видливи пријави', '“Report a problem” is a general form with no visible reports')], // judgement; the form was not sent
  31: [2, 'websites', 'wrong', 85, 'A', h("Во менито не се гледа каде е тастатурата", "The menu does not show where the keyboard is")], // ACC-06, not reviewed
  39: [2, "rights", "not-found", 80, "K", h("Отворени податоци има само за буџетот за 2021 и 2022", "Open data only for the 2021 and 2022 budgets")], // OPD-01, not reviewed
  40: [1, "decisions", "not-found", 82, "F"], // DEC-03, not reviewed
  41: [2, "decisions", "only-part", 90, "G"], // ACT-01, not reviewed
  42: [1, "schools", "not-found", 70, "G"], // ACT-04, not reviewed
}

const column = <X>(pick: (r: Row) => X): Record<number, X> => Object.fromEntries(Object.entries(ROWS).map(([n, r]) => [n, pick(r)]))
export const WEIGHT = column((r) => r[0])
export const CLASSIFICATION = column((r): [TopicId, ProblemId] => [r[1], r[2]])
export const CERTAINTY = column((r) => r[3])
export const AREAS = column((r) => r[4])
export const HEADLINES: Record<number, T> = Object.fromEntries(Object.entries(ROWS).flatMap(([n, r]) => (r[5] ? [[n, r[5]]] : [])))
