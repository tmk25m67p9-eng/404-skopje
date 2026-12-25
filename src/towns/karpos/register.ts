/**
 * One line per finding (its number is its place in findings.ts): how much it matters, its topic, the kind of problem,
 * how sure we are (0 to 100), the yardstick area, and a short headline. Substantial findings take their headline from severity.ts.
 * Written 29 Nov 2026 and reviewed by a person the same day. After adding or moving a finding, change the numbers here and in severity.ts.
 *
 * Importance: 1 substantial (money, a say in decisions, the right to know, safety, accountability, unreadable key documents), 2 important, 3 small.
 * Certainty: 90 and over checked directly that day; 80 to 89 with small gaps; under 80 check again (the reason is in the comment).
 */
import type { T } from '../../i18n'
import type { ProblemId, TopicId } from '../../taxonomy'

type Row = [weight: 1 | 2 | 3, topic: TopicId, problem: ProblemId, certainty: number, area: string, headline?: T]
const h = (mk: string, en: string): T => ({ mk, en })

export const ROWS: Record<number, Row> = {
  1: [1, 'decisions', 'cant-read', 85, 'K'], // page counts are by program: a page with only its header counts as without text
  2: [1, 'money', 'cant-read', 92, 'K'],
  3: [1, 'money', 'cant-read', 92, 'K'],
  4: [2, 'decisions', 'cant-read', 90, 'K', h('Статутот и Деловникот не се пребаруваат', 'The Statute and council rules cannot be searched')],
  5: [1, 'rights', 'out-of-date', 82, 'D', h('Листата на информации е од 2019', 'The list of public information dates from 2019')], // a newer list elsewhere was not searched for
  6: [3, 'rights', 'cant-read', 88, 'K', h('Извештајот за барањата е фотографија', 'The report on information requests is a photo')],
  7: [3, 'money', 'on-record', 92, 'E', h('Буџет и годишни извештаи се објавени', 'Budgets and annual reports are published')],
  8: [3, 'money', 'on-record', 88, 'E', h('631 договор, околу 1.508 милиони денари', '631 contracts, about 1,508 million denars')], // subjects searched by keyword
  9: [2, 'decisions', 'only-part', 90, 'F', h('Страниците за седниците запираат на 18.', 'Session pages stop at the 18th session')],
  10: [2, 'decisions', 'not-found', 85, 'F', h('Нема записник од 14. седница', 'No minutes for the 14th session')], // not searched for inside the gazettes
  11: [3, 'decisions', 'wrong', 90, 'J', h('Страницата кажува 23 советници, а се 27', 'The page says 23 councillors; there are 27')],
  12: [3, 'decisions', 'on-record', 92, 'F', h('Записниците се пребарливи', 'The minutes can be searched')],
  13: [3, 'rights', 'on-record', 90, 'G', h('Советниците имаат службени адреси', 'Councillors have official addresses')],
  14: [2, 'rights', 'wrong', 95, 'B', h('Формуларот за контакт е заменет со код', 'The contact form is replaced by code')],
  15: [1, 'websites', 'cant-open', 90, 'B', h('Три банери на насловната не водат никаде', 'Three home page banners lead nowhere')],
  16: [1, 'services', 'cant-open', 88, 'B', h('„Моја картичка“ води до адреса без сајт', '“My card” leads to an address with no website')],
  17: [2, 'environment', 'cant-open', 82, 'B', h('Картографскиот портал не одговара', 'The map portal does not answer')], // by program and by hand, but only early on a Sunday
  18: [1, 'services', 'cant-open', 80, 'C', h('Линкот „Пријави проблем“ не одговара', 'The “Report a problem” link does not answer')], // by program and by hand, only early on a Sunday; Prijavi.mk by program only
  19: [2, 'websites', 'cant-open', 93, 'B', h('Архивата не се отвора безбедно', 'The archive does not open safely')],
  20: [2, 'services', 'out-of-date', 88, 'J', h('Огласната табла запира во јануари 2025', 'The notice board stops in January 2025')],
  21: [3, 'websites', 'not-found', 92, 'J', h('Пет празни страници', 'Five empty pages')],
  22: [3, 'websites', 'wrong', 92, 'J', h('Јавни остатоци од шаблон', 'Public template left-overs')],
  23: [3, 'websites', 'cant-open', 90, 'B', h('Линк на насловната не се отвора', 'A home page link does not open')],
  24: [1, 'rights', 'wrong', 90, 'D', h('Е-поштата на службено лице не се отвора', 'An officer’s e-mail link is broken')],
  25: [3, 'rights', 'out-of-date', 72, 'D', h('Органограмот е од 2016 до 2020', 'The organisation chart dates from 2016 to 2020')], // judged by the file name and upload folder; whether it is still correct was not checked
  26: [2, 'websites', 'wrong', 85, 'A', { mk: '26.824 слики во библиотеката немаат опис', en: '26,824 pictures in the library have no description' }],
  27: [2, 'websites', 'wrong', 85, 'A', h('Ниту една тестирана страница не поминува', 'No tested page passes the access rules')],
  28: [3, 'websites', 'wrong', 95, 'N', h('Делови од сајтот се на англиски', 'Parts of the site are in English')],
  29: [2, 'privacy', 'wrong', 90, 'H', h('Фонтови од Google пред да изберете', 'Google fonts load before you choose')],
  30: [2, 'privacy', 'only-part', 92, 'H', h('Политиката на приватност е една реченица', 'The privacy policy is one sentence')],
  31: [3, 'privacy', 'not-found', 90, 'I', h('Недостасуваат заштитни поставки', 'Protective settings are missing')],
  32: [3, 'privacy', 'wrong', 85, 'I', h('Регистарот работи на стара верзија на PHP', 'The register runs an old version of PHP')],
  33: [3, 'rights', 'on-record', 92, 'D', h('64 % во Индексот на отвореност 2026', '64% in the 2026 openness index')], // read in the foundation's own article; its full data was not read
  34: [1, 'money', 'wrong', 90, 'J', h('Веста за буџетот кажува помалку, а износот расте', 'The budget news says less; the total rises')],
  // 35 on: added 29 Nov 2026 (60 to 63 on 30 Nov, from the shared questions), NOT yet reviewed by a person
  35: [2, 'money', 'not-found', 88, 'E', h('Третиот квартален извештај не е на својата страница', 'The third-quarter report is missing from its page')], // searched on the two budget pages and by file name
  36: [1, 'money', 'wrong', 90, 'J', h('Веста за кварталот го наведува погрешниот период', 'The quarterly news gives the wrong period')],
  37: [3, 'money', 'only-part', 90, 'E', h('Празнини во постарите квартални извештаи', 'Gaps among the older quarterly reports')],
  38: [3, 'money', 'on-record', 90, 'E', h('Квартални извештаи од 2023 наваму', 'Quarterly reports from 2023 on')], // each address answered; the files were not opened
  39: [3, 'money', 'on-record', 90, 'E', h('10 училишта и 4 градинки се општински', '10 schools and 4 kindergartens are the municipality’s')],
  40: [2, 'websites', 'cant-open', 92, 'B', h('Сајтот на градинката „Пролет“ не постои', 'The “Prolet” kindergarten’s address does not exist')],
  41: [3, 'decisions', 'on-record', 90, 'F', h('69 снимки од седници на Советот', '69 recordings of Council sessions')],
  42: [3, 'schools', 'not-found', 80, 'J', h('Самоевалуациите ги нема на сајтот на општината', 'No school self-evaluations on the municipality’s site')],
  43: [1, 'schools', 'wrong', 95, 'D', h('Лицето за пријавување е образец: „Име Презиме“', 'The reporting contact is a template: “Name Surname”')],
  44: [1, 'schools', 'not-found', 85, 'D', h('Контакт за пријавување на 1 од 10 училишта', 'A reporting contact at 1 of 10 schools')],
  45: [2, 'schools', 'not-found', 85, 'D', h('Листа на информации не е најдена на 7 од 10 училишта', 'No list of information found at 7 of 10 schools')],
  46: [1, 'schools', 'not-found', 85, 'D', h('Лице за информации на 3 од 10 училишта', 'An information officer at 3 of 10 schools')],
  47: [2, 'schools', 'wrong', 92, 'J', h('Празни страници за вработените', 'Empty staff pages')],
  48: [2, 'schools', 'out-of-date', 82, 'J', h('Програма за 2026/27 на 5 од 10 училишта', 'A 2026/27 programme at 5 of 10 schools')],
  49: [1, 'schools', 'not-found', 82, 'E', h('Девет од десет училишта немаат објавен финансиски план', 'Nine of ten schools have no published financial plan')],
  50: [2, 'schools', 'wrong', 95, 'B', h('Картата на „Контакт“ не се вчитува', 'The contact page map does not load')],
  51: [2, 'schools', 'wrong', 88, 'G', h('Приватни сандачиња како контакт на училишта', 'Private mailboxes as school contacts')],
  52: [3, 'schools', 'wrong', 95, 'J', h('Училиште се нарекува „градинка“', 'A school calls itself a kindergarten')],
  53: [2, 'schools', 'wrong', 85, 'A', h('Ниту една тестирана училишна страница не поминува', 'No tested school page passes the access rules')],
  54: [2, 'schools', 'wrong', 90, 'N', h('Шест училишни сајта се означени како англиски', 'Six school sites are marked as English')],
  55: [2, 'schools', 'wrong', 90, 'A', h('Две насловни не се вклопуваат на телефон', 'Two home pages do not fit a phone')],
  56: [2, 'schools', 'wrong', 90, 'I', h('Три училишни сајта без пренасочување кон https', 'Three school sites do not redirect to https')],
  57: [2, 'money', 'cant-read', 88, 'K', h('Кварталните извештаи не се пребаруваат', 'The quarterly reports cannot be searched')], // page counts are by program
  58: [1, 'schools', 'cant-read', 90, 'K', h('Сметки на две училишта се само скенирани', 'Two schools’ accounts are only scans')],
  59: [2, 'decisions', 'cant-open', 95, 'F', h('Четири снимки од седници се приватни', 'Four session recordings are private')],
  60: [1, 'rights', 'only-part', 90, 'G'],
  62: [2, 'services', 'not-found', 80, 'C', h('Барањата се датотеки за преземање', 'Requests are files to download')], // no file was opened; a visit not checked
  63: [2, 'decisions', 'wrong', 85, 'F', h('Повеќето покани за седници се на сајтот помалку од 7 дена порано', 'Most session invitations are on the site less than 7 days ahead')], // publication date on the site
  64: [2, 'websites', 'wrong', 88, 'A', h("Четири дела од менито и известувањето за колачиња не се достапни со тастатура", "Four menu sections and the cookie notice do not work with a keyboard")], // ACC-06, not reviewed
  65: [2, 'websites', 'not-found', 80, 'A', h("Не најдовме изјава за пристапност", "We found no accessibility statement")], // ACC-05, not reviewed
}

const column = <X>(pick: (r: Row) => X): Record<number, X> => Object.fromEntries(Object.entries(ROWS).map(([n, r]) => [n, pick(r)]))
export const WEIGHT = column((r) => r[0])
export const CLASSIFICATION = column((r): [TopicId, ProblemId] => [r[1], r[2]])
export const CERTAINTY = column((r) => r[3])
export const AREAS = column((r) => r[4])
export const HEADLINES: Record<number, T> = Object.fromEntries(Object.entries(ROWS).flatMap(([n, r]) => (r[5] ? [[n, r[5]]] : [])))
