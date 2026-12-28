/**
 * One line per finding (its number is its place in findings.ts): how much it matters, its topic, the kind of problem,
 * how sure we are (0 to 100), the yardstick area, and a short headline. Substantial findings take their headline from severity.ts.
 * Written 1 Dec 2026; the findings were approved that day. After adding or moving a finding, change the numbers here, in severity.ts and in cards.json.
 *
 * Importance comes from the check (data/matrix.json): 1 substantial, 2 important, 3 small; "partly" is one step lower.
 * Certainty: 90 and over checked directly that day; 80 to 89 with small gaps; under 80 check again (the reason is on the finding's card).
 */
import type { T } from '../../i18n'
import type { ProblemId, TopicId } from '../../taxonomy'

type Row = [weight: 1 | 2 | 3, topic: TopicId, problem: ProblemId, certainty: number, area: string, headline?: T]
const h = (mk: string, en: string): T => ({ mk, en })

export const ROWS: Record<number, Row> = {
  1: [1, 'money', 'cant-read', 93, 'K'],
  2: [1, 'money', 'cant-read', 93, 'K'],
  3: [3, 'money', 'cant-read', 90, 'K', h('Табелите во кварталните извештаи се скенирани', 'The tables in the quarterly reports are scans')],
  4: [1, 'decisions', 'cant-read', 92, 'K'],
  5: [3, 'decisions', 'on-record', 90, 'K', h('Статутот и Деловникот се пребаруваат', 'The Statute and council rules can be searched')],
  6: [2, 'money', 'not-found', 82, 'E', h('Третиот квартален извештај за 2026 не е на страницата', 'The third-quarter report for 2026 is not on its page')],
  7: [2, 'money', 'not-found', 75, 'E', h('Нема месечни извештаи за буџетот', 'No monthly budget reports were found')],
  8: [2, 'money', 'not-found', 75, 'E', h('Нема предлог-буџет за 2027', 'No draft budget for 2027 was found')],
  9: [3, 'money', 'not-found', 70, 'E', h('Граѓанскиот буџет на сајтот е за 2025', 'The citizens’ budget on the site is for 2025')],
  10: [3, 'money', 'only-part', 80, 'E', h('Набавките се прикажани главно преку националниот портал', 'Procurement is shown mainly through the national portal')],
  11: [3, 'money', 'on-record', 92, 'E', h('280 договори, околу 1.451 милион денари', '280 contracts, about 1,451 million denars')],
  12: [2, 'rights', 'only-part', 90, 'K', h('Отворени податоци: 13 од 21 ставка не води никаде', 'Open data: 13 of 21 entries lead nowhere')],
  13: [2, 'rights', 'not-found', 80, 'D', h('Нема извештај за барањата за информации за 2025', 'No 2025 report on requests for information was found')],
  14: [2, 'decisions', 'wrong', 90, 'F', h('Повеќето покани за седници се објавени помалку од 7 дена порано', 'Most session invitations appear less than 7 days ahead')],
  15: [1, 'decisions', 'not-found', 75, 'F'],
  16: [3, 'decisions', 'on-record', 90, 'F', h('Седниците се снимаат, но сајтот не води до снимките', 'Sessions are recorded, but the site does not link to them')],
  17: [3, 'decisions', 'wrong', 90, 'J', h('Покана за „десетта седница“ свикува деветта', 'A “tenth session” invitation convenes the ninth')],
  18: [3, 'websites', 'cant-open', 90, 'B', h('Седум линкови на сајтот не се отвораат', 'Seven links on the site do not open')],
  19: [2, 'websites', 'cant-open', 92, 'B', h('Десет линкови кон други сајтови водат до непостоечки страници', 'Ten links to other websites lead to missing pages')],
  20: [3, 'websites', 'wrong', 92, 'J', h('Празни страници и образец „XXX“', 'Empty pages and an “XXX” placeholder')],
  21: [2, 'websites', 'wrong', 85, 'A', h('Ниту една тестирана страница не поминува', 'No tested page passes the access rules')],
  22: [2, 'websites', 'wrong', 90, 'A', h('Внатрешните страници се пошироки од телефонот', 'Inner pages are wider than a phone screen')],
  23: [2, 'websites', 'wrong', 85, 'B', h('Насловната носи околу 5 MB', 'The home page transfers about 5 MB')],
  24: [2, 'websites', 'only-part', 90, 'N', h('Страниците на англиски се на македонски', 'The English pages are in Macedonian')],
  25: [3, 'websites', 'wrong', 92, 'J', h('Пораката за непостоечка страница е на англиски', 'The missing-page message is in English')],
  26: [2, 'privacy', 'wrong', 88, 'I', h('Картографскиот портал не пренасочува кон https', 'The map portal does not redirect to https')],
  27: [3, 'privacy', 'not-found', 92, 'I', h('Недостасуваат заштитни поставки', 'Protective settings are missing')],
  28: [3, 'privacy', 'out-of-date', 85, 'I', h('Сајтот најавува верзија без безбедносни поправки', 'The site announces a version without security fixes')],
  29: [3, 'privacy', 'wrong', 90, 'H', h('Фонтови од Google пред согласност', 'Google fonts load before consent')],
  30: [2, 'privacy', 'only-part', 75, 'H', h('Покрај формуларот нема известување за приватност', 'No privacy notice beside the form')],
  31: [3, 'websites', 'on-record', 80, 'L', h('Сајт набавен во 2024', 'A website bought in 2024')],
  32: [1, 'rights', 'not-found', 92, 'G'],
  33: [3, 'environment', 'not-found', 90, 'M'],
  34: [2, 'services', 'only-part', 85, 'C', h('Проблем се пријавува, но не се гледа што било понатаму', 'A problem can be reported, but not followed')],
  35: [2, 'rights', 'not-found', 70, 'G', h('Одговорите на прашањата не се објавуваат', 'Answers to questions are not published')],
  36: [2, 'rights', 'only-part', 85, 'G', h('Рокот за одговор не стои кај формуларите за поплаки', 'The complaint pages do not say when an answer is due')],
  37: [2, 'websites', 'not-found', 75, 'A', h('Нема изјава за пристапност', 'No accessibility statement was found')],
  38: [3, 'rights', 'on-record', 90, 'G', h('Советниците имаат службени адреси', 'Councillors have official addresses')],
  // second stage, 1 Dec 2026: NOT reviewed
  39: [1, 'decisions', 'not-found', 72, 'F'],
  40: [2, 'decisions', 'only-part', 70, 'F', h('Нема извештај што било со предлозите', 'No report on what became of the proposals')],
  41: [2, 'services', 'only-part', 80, 'C', h('Услугите немаат рок за жалба или потребни документи', 'Services leave out appeal times or documents')],
  42: [3, 'money', 'only-part', 75, 'E', h('Тарифите се прикажани само делумно', 'Fees and tariffs are shown only in part')],
  43: [3, 'money', 'only-part', 75, 'E', h('Надоместокот по советник не е објавен', 'The fee per councillor is not published')],
  44: [3, 'decisions', 'only-part', 70, 'F', h('Недостасуваат извештаи за две тела', 'Reports are missing for two bodies')],
  45: [3, 'rights', 'not-found', 72, 'G', h('Нема план за интегритет', 'No integrity plan was found')],
  46: [3, 'rights', 'only-part', 80, 'D', h('Органограмот нема датум', 'The organisation chart has no date')],
  47: [3, 'rights', 'not-found', 70, 'D', h('Објавен е само еден одговор на барање за информации, од 2023', 'Only one answer to an information request is published, from 2023')],
  48: [2, 'websites', 'wrong', 88, 'A', h('Видеата имаат само автоматски титлови', 'Videos have only automatic captions')],
  49: [3, 'rights', 'not-found', 72, 'A', h('Само едно тело има контакт за лица со попреченост', 'Only one body names a disability contact')],
  50: [2, 'environment', 'not-found', 68, 'M', h('Нема распоред за отпад ни правила за одвојување', 'No waste times or sorting rules were found')],
  51: [3, 'schools', 'wrong', 93, 'J', h('Страниците на градинките покажуваат туѓи бројки', 'Kindergarten pages show another kindergarten’s figures')],
  52: [1, 'websites', 'cant-open', 93, 'B'],
  53: [2, 'websites', 'cant-open', 94, 'B', h('20 линкови кај едно училиште не работат за никого', '20 links at one school work for nobody')],
  54: [2, 'websites', 'not-found', 75, 'B', h('Друштво без свој сајт', 'A company with no website of its own')],
  55: [3, 'websites', 'wrong', 88, 'J', h('Празни страници и ставки без линк', 'Empty pages and entries with no link')],
  56: [2, 'websites', 'wrong', 85, 'B', h('Седум насловни носат над 3 MB', 'Seven home pages transfer over 3 MB')],
  57: [2, 'privacy', 'wrong', 95, 'I', h('Истечен сертификат на училишен сајт', 'A school site’s certificate has expired')],
  58: [3, 'privacy', 'not-found', 92, 'I', h('Недостасуваат заштитни поставки на 11 сајтови', 'Protective settings are missing on 11 sites')],
  59: [3, 'privacy', 'not-found', 90, 'I', h('Дел од домените не се заштитени од лажна пошта', 'Some domains are open to forged e-mail')],
  60: [3, 'privacy', 'out-of-date', 82, 'I', h('Најавени се верзии без безбедносни поправки', 'Versions without security fixes are announced')],
  61: [2, 'privacy', 'wrong', 88, 'H', h('Facebook се вчитува пред согласност', 'Facebook is contacted before consent')],
  62: [2, 'privacy', 'not-found', 80, 'H', h('Формулари без известување за приватност', 'Forms with no privacy notice')],
  63: [2, 'websites', 'wrong', 87, 'A', h('58 од 61 страница не ги поминуваат правилата', '58 of 61 pages fail the access rules')],
  64: [2, 'websites', 'wrong', 93, 'A', h('Погрешна или никаква ознака за јазик', 'Wrong or missing language mark')],
  65: [2, 'websites', 'not-found', 75, 'A', h('Нема изјава за пристапност на 13 сајтови', 'No accessibility statement on 13 sites')],
  66: [3, 'websites', 'wrong', 92, 'J', h('Англиски текст од шаблон на македонски страници', 'English template text on Macedonian pages')],
  67: [2, 'rights', 'wrong', 92, 'G', h('Седум тела даваат приватно сандаче', 'Seven bodies give a private mailbox')],
  68: [3, 'environment', 'not-found', 80, 'M'],
  69: [2, 'rights', 'wrong', 93, 'C', h('Контакт-линкови што водат на погрешно место', 'Contact links that go to the wrong place')],
  70: [1, 'rights', 'not-found', 74, 'D'],
  71: [1, 'rights', 'not-found', 70, 'D'],
  72: [1, 'rights', 'not-found', 72, 'G'],
  73: [1, 'money', 'not-found', 72, 'E'],
  74: [2, 'money', 'not-found', 75, 'E', h('„Енергија Центар“ нема објавени сметки', 'Energija Centar publishes no accounts')],
  75: [2, 'money', 'out-of-date', 82, 'E', h('Планот за набавки е од 2019', 'The procurement plan shown is from 2019')],
  76: [3, 'schools', 'only-part', 72, 'D', h('Самоевалуациите ги нема на сајтот на општината', 'Self-evaluations are not on the municipality’s site')],
  77: [3, 'schools', 'out-of-date', 78, 'D', h('Две училишта немаат нов распоред за додатна настава', 'Two schools show no current extra-class timetable')],
  78: [3, 'rights', 'only-part', 68, 'D', h('Списоци на вработени без контакти', 'Staff lists without contacts')],
  79: [3, 'schools', 'on-record', 85, 'D', h('Годишните програми за 2026/27 се објавени', 'The 2026/27 annual programmes are published')],
  80: [2, 'money', 'cant-read', 93, 'K', h('Кварталните извештаи за 2024 се скенирани', 'The 2024 quarterly reports are scans')],
  81: [1, 'money', 'cant-read', 92, 'K'],
  82: [1, 'money', 'cant-read', 93, 'K'],
  83: [1, 'money', 'cant-read', 93, 'K'],
  84: [2, 'decisions', 'cant-read', 92, 'K', h('Статутот на паркинг претпријатието е скениран', 'The parking company’s statute is a scan')],
  85: [2, 'websites', 'cant-read', 88, 'K', h('Ценовници и правилници објавени како скенирани документи', 'Price lists and rules published as scans')],
  86: [2, 'websites', 'wrong', 85, 'A', h("Паѓачките менија не се отвораат со тастатура", "The drop-down menus do not open with a keyboard")], // ACC-06, not reviewed
  98: [2, "services", "not-found", 80, "C", h("Барањата се датотеки за преземање", "Requests are files to download")], // SRV-02, not reviewed
  99: [1, 'websites', 'wrong', 90, 'A'], // ACC-02, not reviewed
}

const column = <X>(pick: (r: Row) => X): Record<number, X> => Object.fromEntries(Object.entries(ROWS).map(([n, r]) => [n, pick(r)]))
export const WEIGHT = column((r) => r[0])
export const CLASSIFICATION = column((r): [TopicId, ProblemId] => [r[1], r[2]])
export const CERTAINTY = column((r) => r[3])
export const AREAS = column((r) => r[4])
export const HEADLINES: Record<number, T> = Object.fromEntries(Object.entries(ROWS).flatMap(([n, r]) => (r[5] ? [[n, r[5]]] : [])))
