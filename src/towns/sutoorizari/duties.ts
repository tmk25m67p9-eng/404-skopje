import type { Duty, T } from '../../town/types'

/**
 * What national law says the municipality must publish, held against what is on its site (18 Dec 2026, pages opened by program; piece 11a). NOT reviewed.
 * `basis` names the law and the article (texts read for this project on 23 Nov 2026, links in src/laws.tsx).
 * "present": a page or file for it is there (a linked file was not always opened: the note says so). "partly": there, but incomplete, old or
 * unreadable. "missing": searched for and not found. "unchecked": not examined. Duties set by the municipality's own Statute are not listed yet.
 * Duties left "Not checked" were read on 20 Dec 2026 (menu, search and pages, by program; files not opened); NOT reviewed.
 */
const Z10: T = { mk: 'Законот за слободен пристап до информации од јавен карактер, чл. 10(1)', en: 'Law on Free Access to Public Information, Art. 10(1)' }
const Z9: T = { mk: 'Законот за слободен пристап до информации од јавен карактер, чл. 9', en: 'Law on Free Access to Public Information, Art. 9' }
const Z36: T = { mk: 'Законот за слободен пристап до информации од јавен карактер, чл. 36(1)', en: 'Law on Free Access to Public Information, Art. 36(1)' }
const P5: T = { mk: 'Законот за користење на податоците од јавниот сектор, чл. 5(1)', en: 'Law on the Use of Public Sector Data, Art. 5(1)' }
const P7: T = { mk: 'Законот за користење на податоците од јавниот сектор, чл. 7', en: 'Law on the Use of Public Sector Data, Art. 7' }
const P6: T = { mk: 'Законот за користење на податоците од јавниот сектор, чл. 6', en: 'Law on the Use of Public Sector Data, Art. 6' }

const K = 'https://sutoorizari.gov.mk'
const page = (path: string, mk: string, en: string) => ({ label: { mk, en }, href: `${K}/${path}` })
const finding = (n: number) => ({ label: { mk: `Наод ${n}`, en: `Finding ${n}` }, href: `#/naodi?id=${n}` })
const d = (id: string, group: Duty['group'], basis: T, what: [string, string], status: Duty['status'], note: [string, string], evidence?: Duty['evidence']): Duty =>
  ({ id, group, basis, what: { mk: what[0], en: what[1] }, status, note: { mk: note[0], en: note[1] }, evidence })

export const DUTIES: Duty[] = [
  d('competences', 'zspi10', Z10, ['Надлежностите што ги извршува', 'The competences it carries out'], 'present',
    ['Има страници „Надлежности на градоначалникот“ и „Надлежности на советот“; нивната содржина не е споредена со законот.', 'There are pages “Competences of the mayor” and “Competences of the council”; their content was not compared with the law.'], [page('?page_id=4329','Надлежности на градоначалникот','Competences of the mayor')]),
  d('contact', 'zspi10', Z10, ['Основни податоци за контакт: назив, адреса, телефон, факс, е-пошта, веб-страница', 'Basic contact data: name, address, telephone, fax, email, website'], 'present',
    ['Страницата „Контакт“ има адреса, телефон, е-пошта и работно време. Факс не е барана.', 'The “Contact” page has an address, telephone, email and working hours. A fax was not looked for.'], [page('?page_id=4200','Контакт','Contact')]),
  d('officials', 'zspi10', Z10, ['Податоци за функционерот (биографија, контакт)', 'Data on the official (biography, contact)'], 'present',
    ['Има профил на градоначалникот и страница со советниците.', 'There is a profile of the mayor and a page with the councillors.'], [page('?page_id=4326','Профил на градоначалникот','Mayor’s profile')]),
  d('officer', 'zspi10', Z10, ['Контакт на службеното лице за посредување со информации', 'Contact of the information officer'], 'present',
    ['Страницата „Контакт“ наведува службено лице со телефон и е-пошта (не на доменот на општината). На страницата за слободен пристап контакт нема.', 'The “Contact” page names an officer with a telephone and an email (not on the municipality’s domain). The free-access page gives no contact.'], [page('?page_id=4200', 'Контакт', 'Contact')]),
  d('whistle', 'zspi10', Z10, ['Податоци за пријавување неправилности', 'Data on reporting wrongdoing'], 'present',
    ['Страницата „Решенија за комисии“ има документ за овластеното лице за заштитено пријавување (се отвора, не е прочитан), а има и образци за пријавување.', 'The “Commission decisions” page has a document on the authorised person for protected reporting (it opens, not read), and there are reporting forms.'], [page('?page_id=6645', 'Решенија за комисии', 'Commission decisions'), page('?page_id=6647', 'Обрасци', 'Forms')]),
  d('staff', 'zspi10', Z10, ['Список на вработените', 'List of staff'], 'partly',
    ['Страницата „Контакт“ наведува раководител на сектор и неколку вработени со е-пошта, дел приватна. Телефон по лице и целосен список не најдовме.', 'The “Contact” page names a head of sector and some staff with email, some of it private. We found no telephone for each and no full list.'], [page('?page_id=4200', 'Контакт', 'Contact')]),
  d('laws', 'zspi10', Z10, ['Закони и прописи што ги применува', 'Laws and regulations it applies'], 'present',
    ['Има страници со Законот за административни службеници и Кодексот; не е проверено дали се целосни.', 'There are pages with the Law on Administrative Servants and the Code; whether they are complete was not checked.'], [page('?page_id=4398','Закон за административни службеници','Law on administrative servants')]),
  d('bylaws', 'zspi10', Z10, ['Одлуки и прописи на општината', 'The municipality’s decisions and regulations'], 'partly',
    ['Страницата „Седници“ има само четири документи од 2020; гласникот е објавен.', 'The “Sessions” page has only four documents from 2020; the gazette is published.'], [finding(16)]),
  d('organigram', 'zspi10', Z10, ['Организациска структура', 'Organisational structure'], 'partly',
    ['Страницата „Структура“ е една слика без опис.', 'The “Structure” page is a single picture with no description.'], [finding(7)]),
  d('strategies', 'zspi10', Z10, ['Стратегии и планови', 'Strategies and plans'], 'present',
    ['Има страница „Стратешки цели“; содржината не е споредена.', 'There is a “Strategic goals” page; its content was not compared.'], [page('?page_id=4413','Стратешки цели','Strategic goals')]),
  d('programmes', 'zspi10', Z10, ['Програми', 'Programmes'], 'present',
    ['Страницата „Годишни програми“ има програми за 2024 до 2026; повеќето се скенирани.', 'The “Annual programmes” page has programmes for 2024 to 2026; the one read is a scan.'], [page('?page_id=4900','Годишни програми','Annual programmes')]),
  d('budget', 'zspi10', Z10, ['Буџет и завршна сметка', 'Budget and final account'], 'partly',
    ['Буџетите и завршните сметки се објавени, но не се пребараат со кирилица.', 'The budgets and final accounts are published, but cannot be searched in Cyrillic.'], [finding(1)]),
  d('quarterly', 'zspi10', Z10, ['Квартални извештаи за буџетот', 'Quarterly budget reports'], 'partly',
    ['Објавени за првиот квартал 2026 и порано; сите прочитани се слики; нема за вториот и третиот квартал 2026.', 'Published up to the first quarter of 2026; those read are pictures; none for the second and third quarter of 2026.'], [finding(5)]),
  d('audit', 'zspi10', Z10, ['Ревизорски извештаи', 'Audit reports'], 'partly',
    ['Има објави од 2019 за ревизорски извештаи што упатуваат кон Државниот завод за ревизија; самите извештаи и понови не најдовме.', 'There are posts of 2019 about audit reports that point to the State Audit Office; we found neither the reports themselves nor anything newer.'], [page('?p=4289', 'Ревизорски извештај', 'Audit report')]),
  d('services', 'zspi10', Z10, ['Услуги што ги дава и како се добиваат', 'Services it provides and how to get them'], 'partly',
    ['Има барања и обрасци, особено за урбанизам. Опис на услугите со правна основа, цена и правна заштита не најдовме.', 'There are request forms, mostly for urban planning. We found no description of the services with legal basis, price and remedy.'], [page('?page_id=5934', 'Обрасци за урбанизам', 'Urban planning forms')]),
  d('tariffs', 'zspi10', Z10, ['Тарифи и такси', 'Tariffs and fees'], 'missing',
    ['Во менито и со пребарувањето не најдовме тарифник. PDF-документите не се читани.', 'We found no tariff in the menu or with the search. The PDF documents were not read.']),
  d('howto', 'zspi10', Z10, ['Како да се поднесе барање, формулари', 'How to submit a request, forms'], 'present',
    ['Има страници „Е-услуги и обрасци“ и „Обрасци од областа на урбанизмот“; не се отворени сите обрасци.', 'There are pages “E-services and forms” and “Forms in the area of urbanism”; not every form was opened.'], [page('?page_id=5934','Обрасци од областа на урбанизмот','Urbanism forms')]),
  d('procurement', 'zspi10', Z10, ['Јавни набавки', 'Public procurement'], 'present',
    ['Во менито има „Јавни набавки“, а на насловната има известувања за склучени договори (декември 2026).', 'The menu has “Public procurement”, and the home page carries notices of concluded contracts (December 2026).'], [page('?cat=123','Јавни набавки','Public procurement')]),
  d('gazette', 'zspi10', Z10, ['Службен гласник', 'Official gazette'], 'partly',
    ['Објавен е (последно издание октомври 2026), но 97 од 208 страници во две изданија се слики.', 'It is published (latest issue October 2026), but 97 of 208 pages in two issues are pictures.'], [finding(3)]),
  d('supervision', 'zspi10', Z10, ['Надзор над работата', 'Supervision of its work'], 'missing',
    ['Извештаи до органите за контрола и надзор не најдовме, освен годишните извештаи за слободен пристап (посебна обврска).', 'We found no reports to supervisory bodies, apart from the annual reports on free access (a separate duty).']),
  d('statistics', 'zspi10', Z10, ['Статистика за барањата', 'Statistics on requests'], 'missing',
    ['Во менито и со пребарувањето не најдовме статистички податоци за работата. PDF-документите не се читани.', 'We found no statistical data on its work in the menu or with the search. The PDF documents were not read.']),
  d('list', 'other', Z9, ['Список на информации од јавен карактер', 'List of public-interest information'], 'missing',
    ['Список на информациите што ги поседува општината не најдовме ни на страницата за слободен пристап, ни со пребарувањето.', 'We found no list of the information the municipality holds, on the free-access page or with the search.'], [page('?page_id=6730', 'Слободен пристап', 'Free access')]),
  d('annual', 'other', Z36, ['Годишен извештај за слободниот пристап до информации', 'Annual report on free access to information'], 'present',
    ['Страницата ги има извештаите за 2022, 2023, 2024 и 2025 (последниот објавен во 2026); не се отворени.', 'The page has the reports for 2022, 2023, 2024 and 2025 (the latest published in 2026); they were not opened.'], [page('?page_id=6730','Слободен пристап до информации','Free access to information')]),
  d('opendata', 'psd', P5, ['Отворени податоци', 'Open data'], 'missing',
    ['Страницата „Отворени податоци“ вели: „Во оваа папка моментално нема документи.“ Ни на националниот портал data.gov.mk нема збирки на општината.', 'The “Open data” page says: “There are currently no documents in this folder.” Nor does the national portal data.gov.mk hold any.'], [page('?page_id=6732','Отворени податоци','Open data')]),
  d('update', 'psd', P7, ['Ажурирање на објавените податоци', 'Keeping published data up to date'], 'na',
    ['Не се однесува: општината нема објавено збирки податоци, ни на сајтот ни на националниот портал data.gov.mk (проверено на 20.12.2026). Тоа што не објавува е одбележано кај облинкот за отворени податоци.', 'Does not apply: the municipality has published no data sets, on its site or on the national portal data.gov.mk (checked 20 Dec 2026). Not publishing is marked under the open-data duty.']),
  d('stopnotice', 'psd', P6, ['Известување за престанок на достапност', 'Notice when data stops being available'], 'na',
    ['Не се однесува: општината нема објавено збирки податоци, ни на сајтот ни на националниот портал data.gov.mk (проверено на 20.12.2026). Тоа што не објавува е одбележано кај облинкот за отворени податоци.', 'Does not apply: the municipality has published no data sets, on its site or on the national portal data.gov.mk (checked 20 Dec 2026). Not publishing is marked under the open-data duty.']),
]

export const DUTY_TOPIC: Record<string, import('../../taxonomy').TopicId> = {
  competences: 'rights', contact: 'rights', officials: 'rights', officer: 'rights', whistle: 'rights', staff: 'rights', laws: 'rights', organigram: 'rights',
  bylaws: 'decisions', strategies: 'decisions', programmes: 'decisions', gazette: 'decisions', supervision: 'decisions', statistics: 'decisions',
  budget: 'money', quarterly: 'money', audit: 'money', tariffs: 'money', procurement: 'money',
  services: 'services', howto: 'rights', list: 'rights', annual: 'rights', opendata: 'rights', update: 'rights', stopnotice: 'rights',
}
