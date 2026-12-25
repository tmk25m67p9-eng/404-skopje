/** Level (from the check's rating in data/matrix.json), topic, kind of problem, certainty, yardstick area and headline. Written 22 December 2026 from cair.gov.mk, read in an ordinary browser; NOT reviewed by anyone. */
import type { T } from '../../i18n'
import type { ProblemId, TopicId } from '../../taxonomy'

type Row = [weight: 1 | 2 | 3, topic: TopicId, problem: ProblemId, certainty: number, area: string, headline: T]

export const ROWS: Record<number, Row> = {
  1: [1, "decisions", "not-found", 92, "F", {"mk": "Гласникот недостига за цели години: нема ниту еден број за 2024", "en": "Whole stretches of the gazette are missing: not one issue for 2024"}],
  2: [1, "money", "not-found", 88, "K", {"mk": "Нема завршна сметка за 2024 година", "en": "No final account for 2024"}],
  3: [1, "money", "cant-read", 90, "K", {"mk": "Последната завршна сметка е скенирана, без текст", "en": "The newest final account is a scan with no text"}],
  4: [2, "money", "out-of-date", 90, "K", {"mk": "Нема квартални извештаи по 2023 година", "en": "No quarterly reports after 2023"}],
  5: [1, "rights", "not-found", 92, "G", {"mk": "Ниту еден советник нема објавен контакт", "en": "No councillor has a published contact"}],
  6: [2, "decisions", "not-found", 80, "F", {"mk": "Нема дневен ред за седниците", "en": "No agendas for the council’s sessions"}],
  7: [1, "decisions", "not-found", 80, "F", {"mk": "Нема записници од седниците", "en": "No minutes of the council’s sessions"}],
  8: [2, "rights", "not-found", 90, "M", {"mk": "Службеното лице за информации го има само во стар извештај", "en": "The information officer is named only in an old report"}],
  9: [1, "rights", "not-found", 80, "M", {"mk": "Нема листа на информации", "en": "No list of information held"}],
  10: [2, "services", "wrong", 97, "G", {"mk": "Формуларот за порака не работи: се гледа код", "en": "The message form does not work: code is shown"}],
  11: [3, "websites", "wrong", 95, "J", {"mk": "Празни страници во главното мени", "en": "Empty pages in the main menu"}],
  12: [1, "websites", "cant-open", 97, "J", {"mk": "Линкот до секторите од насловната не се отвора", "en": "The home page link to the sectors does not open"}],
  13: [3, "websites", "wrong", 95, "N", {"mk": "На македонската верзија има текст на друг јазик од шаблонот", "en": "The Macedonian version shows template text in other languages"}],
  14: [2, "websites", "only-part", 80, "N", {"mk": "Сајтот нема турска верзија, а Статутот го наведува јазикот", "en": "No Turkish version of the site, though the Statute names the language"}],
  15: [2, "money", "out-of-date", 92, "J", {"mk": "Набавките на сајтот застанале во октомври 2024", "en": "The site’s procurement page stopped in October 2024"}],
  16: [3, "money", "not-found", 90, "K", {"mk": "Нема граѓански буџет за 2025 и 2026 година", "en": "No citizens’ budget for 2025 or 2026"}],
  17: [3, "environment", "not-found", 92, "M", {"mk": "На насловната нема 112", "en": "No 112 on the home page"}],
  18: [3, "privacy", "wrong", 90, "I", {"mk": "Недостасуваат заштитни заглавија", "en": "Protective headers are missing"}],
  19: [2, "privacy", "wrong", 80, "H", {"mk": "Мерење на посети без согласност", "en": "Visitor measurement without consent"}],
  20: [2, "websites", "not-found", 80, "A", {"mk": "Не најдовме изјава за пристапност", "en": "We found no accessibility statement"}],
  21: [3, "money", "on-record", 92, "E", {"mk": "264 договори, околу 1.286 милиони денари", "en": "264 contracts, about 1,286 million denars"}],
  22: [1, "money", "cant-read", 97, "K", {"mk": "Буџетот за 2026 е скениран и не може да се пребара", "en": "The 2026 budget is a scan and cannot be searched"}],
  51: [3, "websites", "cant-open", 92, "J", {"mk": "Буџети и сметка објавени без датотека", "en": "Budgets and an account published with no file"}],
  52: [1, "decisions", "wrong", 90, "F", {"mk": "Јавна консултација најавена еден ден порано", "en": "A public consultation announced one day ahead"}],
  53: [1, "money", "wrong", 92, "K", {"mk": "Вест за буџетот има поинаков износ од документот", "en": "A budget news post gives a different amount from the document"}],
  54: [1, "rights", "not-found", 82, "M", {"mk": "Нема страница за пријавување неправилности", "en": "No page for reporting wrongdoing"}],
  55: [3, "websites", "wrong", 95, "J", {"mk": "Пробна страница и пробна вест од шаблонот", "en": "A test page and a demonstration post from the template"}],
  56: [1, "schools", "not-found", 80, "M", {"mk": "Училиштата не кажуваат кој прима заштитени пријави", "en": "Schools do not say who takes protected reports"}],
}

const column = <X>(pick: (r: Row) => X): Record<number, X> => Object.fromEntries(Object.entries(ROWS).map(([n, r]) => [n, pick(r)]))
export const WEIGHT = column((r) => r[0])
export const CLASSIFICATION = column((r): [TopicId, ProblemId] => [r[1], r[2]])
export const CERTAINTY = column((r) => r[3])
export const AREAS = column((r) => r[4])
export const HEADLINES = column((r) => r[5])
