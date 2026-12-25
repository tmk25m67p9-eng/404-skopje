import type { Duty, T } from '../../town/types'

/**
 * What national law says the municipality must publish, held against what is on its site (18 Dec 2026, pages read through the site's public list of pages;
 * document links checked with header requests, files not opened). NOT reviewed. `basis` names the law and the article (as read for Karpoš and Centar; not re-read
 * for Butel). "present": a page or file for it is there (a linked file was not always opened: the note says so). "partly": there, but incomplete or
 * unreadable. "missing": searched for and not found. "unchecked": not examined. Duties set by the municipality's own Statute are not listed yet.
 */
const Z10: T = { mk: 'Законот за слободен пристап до информации од јавен карактер, чл. 10(1)', en: 'Law on Free Access to Public Information, Art. 10(1)' }
const Z9: T = { mk: 'Законот за слободен пристап до информации од јавен карактер, чл. 9', en: 'Law on Free Access to Public Information, Art. 9' }
const Z36: T = { mk: 'Законот за слободен пристап до информации од јавен карактер, чл. 36(1)', en: 'Law on Free Access to Public Information, Art. 36(1)' }
const P5: T = { mk: 'Законот за користење на податоците од јавниот сектор, чл. 5(1)', en: 'Law on the Use of Public Sector Data, Art. 5(1)' }
const P7: T = { mk: 'Законот за користење на податоците од јавниот сектор, чл. 7', en: 'Law on the Use of Public Sector Data, Art. 7' }
const P6: T = { mk: 'Законот за користење на податоците од јавниот сектор, чл. 6', en: 'Law on the Use of Public Sector Data, Art. 6' }

const d = (id: string, group: Duty['group'], basis: T, what: [string, string], status: Duty['status'], note: [string, string], evidence?: Duty['evidence']): Duty =>
  ({ id, group, basis, what: { mk: what[0], en: what[1] }, status, note: { mk: note[0], en: note[1] }, evidence })

export const DUTIES: Duty[] = [
  d('competences', 'zspi10', Z10, ['Надлежностите што ги извршува', 'The competences it carries out'], 'present',
    ['Страницата „Надлежност на Советот“ ја наведува надлежноста на Советот; надлежностите на општината и на градоначалникот не се читани.', 'The “Competence of the Council” page lists the Council’s competence; the municipality’s and the mayor’s competences were not read.']),
  d('contact', 'zspi10', Z10, ['Основни податоци за контакт: назив, адреса, телефон, факс, е-пошта, веб-страница', 'Basic contact data: name, address, telephone, fax, email, website'], 'present',
    ["Страницата „Контакт“ дава адреса, телефон, е-пошта и работно време. Факс не е наведен.", "The “Contact” page gives an address, a telephone, an email and office hours. No fax is given."]),
  d('officials', 'zspi10', Z10, ['Податоци за функционерот (биографија, контакт)', 'Data on the official (biography, contact)'], 'present',
    ["Страницата на градоначалникот дава е-пошта и телефон на кабинетот и линк кон кратка биографија (PDF), што не ја прочитавме.", "The mayor’s page gives an email and the office telephone, and links a short biography (PDF), which we did not read."]),
  d('officer', 'zspi10', Z10, ['Контакт на службеното лице за посредување со информации', 'Contact of the information officer'], 'present',
    ['Страницата „Слободен пристап до информации“ наведува службено лице со е-пошта на општинскиот домен.', 'The “Free access to information” page names an officer with an email on the municipality’s domain.']),
  d('whistle', 'zspi10', Z10, ['Контакт на лицето за заштитено внатрешно пријавување', 'Contact of the person for protected internal reporting'], 'present',
    ['Истата страница го наведува овластеното лице за заштитено внатрешно пријавување, со е-пошта и телефон.', 'The same page names the authorised person for protected internal reporting, with email and telephone.']),
  d('staff', 'zspi10', Z10, ['Список на вработени со позиција, службена е-пошта и телефон', 'A list of staff with position, official email and telephone'], 'partly',
    ["Менито води кон список на вработени од 2025 (PDF, 62 реда) со работни места. Е-пошта има за помалку од половина, а колоната за телефон што ја видовме е празна; во целиот документ не најдовме телефонски број.", "The menu leads to a 2025 list of staff (PDF, 62 rows) with their positions. Fewer than half have an email, the telephone column we saw is empty, and we found no telephone number in the whole document."]),
  d('laws', 'zspi10', Z10, ['Законите од надлежноста на имателот', 'The laws that concern its competence'], 'present',
    ["Менито има линк „Листа на закони“ кон PDF што се отвора (од 2022). Содржината не ја прочитавме.", "The menu has a “List of laws” link to a PDF that opens (from 2022). We did not read its contents."]),
  d('bylaws', 'zspi10', Z10, ['Прописите што ги донесува: правилници, уредби, програми, решенија', 'The rules it makes: rulebooks, decrees, programmes, decisions'], 'partly',
    ['Службениот гласник е објавен (2023 до 2026) и има страници за одлуки; во гласникот за 2025 недостасуваат броеви (наод 9).', 'The official gazette is published (2023 to 2026) and there are pages of decisions; numbers are missing from the 2025 gazette (finding 9).']),
  d('organigram', 'zspi10', Z10, ['Органограм за внатрешна организација', 'An organisation chart'], 'present',
    ['Има страница „Организациска структура“ и страници по сектори и одделенија; нивната содржина не е читана.', 'There is an “Organisational structure” page and pages by sector and unit; their contents were not read.']),
  d('strategies', 'zspi10', Z10, ['Стратешки планови и стратегии', 'Strategic plans and strategies'], 'partly',
    ['Страницата „Стратешки и програмски документи“ има 4 документи (Програма за еднакви можности 2024 и други); не е прочитано дали е тоа сѐ.', 'The “Strategic and programme documents” page has 4 documents (Equal Opportunities Programme 2024 and others); whether that is everything was not read.']),
  d('programmes', 'zspi10', Z10, ['Годишни планови и програми за работа', 'Annual plans and work programmes'], 'partly',
    ['Планови за спортски настани и календари на културни манифестации има за 2023 до 2025; за 2026 не се најдени.', 'Plans of sports events and calendars of cultural events exist for 2023 to 2025; none for 2026 was found.']),
  d('budget', 'zspi10', Z10, ['Годишен буџет и завршна сметка', 'The annual budget and final accounts'], 'partly',
    ['Во менито има, меѓу другото, буџет за 2026 и 2024 и годишни извештаи за 2023 до 2025; дали списокот е целосен не е проверено.', 'The menu has, among others, budgets for 2026 and 2024 and annual reports for 2023 to 2025; whether the list is complete was not checked.']),
  d('quarterly', 'zspi10', Z10, ['Годишни финансиски планови по квартали и програми за реализација на буџетот', 'Annual financial plans by quarter and programmes for carrying out the budget'], 'partly',
    ['Страницата за 2026 ја има само првиот квартал; на страницата за 2025 линкот за третиот квартал е две адреси залепени заедно (наод 7). Роковите не се читани од извор.', 'The 2026 page has only the first quarter; on the 2025 page the third-quarter link is two addresses joined together (finding 7). Due dates were not read from a source.']),
  d('audit', 'zspi10', Z10, ['Ревизорски извештај', 'The audit report'], 'present',
    ['Страницата „Ревизорски извештаи“ нуди три извештаи за 2021 и еден за 2015; не е проверено дали постојат понови.', 'The “Audit reports” page offers three reports for 2021 and one for 2015; whether newer ones exist was not checked.']),
  d('services', 'zspi10', Z10, ['Видови услуги: физичка достапност, е-услуги, законски основи, потребни документи, правна заштита', 'Types of services: physical access, e-services, legal bases, documents needed, legal remedy'], 'partly',
    ["Има страница со формулари за барања и линкови кон е-услуги. Опис на секоја услуга со законска основа, потребни документи и правна заштита не најдовме.", "There is a page of request forms and links to e-services. We found no description of each service with its legal basis, documents needed and legal remedy."]),
  d('tariffs', 'zspi10', Z10, ['Тарифници за надоместоци', 'Tariffs for fees'], 'partly',
    ["Страницата „Локални даноци“ ги опишува даноците и таксите. Тарифник со износи не најдовме.", "The “Local taxes” page describes the taxes and fees. We found no tariff with amounts."]),
  d('howto', 'zspi10', Z10, ['Начин на поднесување барање за информација', 'How to submit a request for information'], 'present',
    ['Страницата „Слободен пристап до информации“ објаснува како се бара информација, роковите и жалбата.', 'The “Free access to information” page explains how to ask, the time limits and the appeal.']),
  d('procurement', 'zspi10', Z10, ['Целата документација за јавни набавки, концесии и јавно-приватно партнерство', 'All documentation on public procurement, concessions and public-private partnership'], 'partly',
    ['Планови за набавки има за 2024, 2025 и 2026; страниците „Склучени“, „Реализирани“ и „Објавени огласи“ не содржат линкови кон документи.', 'Procurement plans exist for 2024, 2025 and 2026; the “Concluded”, “Realised” and “Published calls” pages contain no links to documents.']),
  d('gazette', 'zspi10', Z10, ['Соопштенија, билтени и службени гласила', 'Press releases, bulletins and official gazettes'], 'partly',
    ['Службен гласник за 2023 до 2026; недостасуваат броеви 15 и 16 од 2025 и три линкови отвораат друг број (наод 9).', 'Official gazette for 2023 to 2026; numbers 15 and 16 of 2025 are missing and three links open another number (finding 9).']),
  d('supervision', 'zspi10', Z10, ['Извештаи за работа до органите за контрола и надзор', 'Reports on its work to the bodies that control and supervise it'], 'missing',
    ["Прегледани се менито и страниците на сајтот и пребарувањето: такви извештаи не најдовме.", "We looked through the menu, the site’s pages and its search: no such reports were found."]),
  d('statistics', 'zspi10', Z10, ['Статистички податоци за работата', 'Statistical data on its work'], 'missing',
    ["Прегледани се менито и страниците на сајтот и пребарувањето: статистички податоци за работата не најдовме.", "We looked through the menu, the site’s pages and its search: no statistical data on its work was found."]),
  d('list', 'other', Z9, ['Листа на информации со кои располага, редовно ажурирана', 'A list of the information it holds, kept up to date'], 'missing',
    ['Страница со список на информации што ги поседува општината не е најдена по наслов меѓу 158 страници, ни со пребарувањето на сајтот.', 'A page with a list of the information the municipality holds was not found by title among 158 pages, nor with the site’s search.']),
  d('annual', 'other', Z36, ['Годишен извештај за спроведување на законот, доставен до Агенцијата до 31 јануари и објавен на веб-страницата', 'An annual report on applying the law, sent to the Agency by 31 January and published on the website'], 'present',
    ['Годишни извештаи за слободен пристап до информации има за 2020 до 2024; за 2025 уште не е наведен (рокот е 31 јануари).', 'Annual reports on free access to information exist for 2020 to 2024; none for 2025 yet (the deadline is 31 January).']),
  d('opendata', 'psd', P5, ['Да ги објавува податоците што ги создава, и како необработени податоци во отворен формат', 'To publish the data it creates, and as raw data in an open format'], 'missing',
    ['Страницата „Отворени податоци“ наведува лица за посебни улоги и нема збирка на податоци. Ни на националниот портал data.gov.mk нема збирки на општината.', 'The “Open data” page lists people for special roles and holds no data set. Nor does the national portal data.gov.mk hold any.']),
  d('update', 'psd', P7, ['Податоците да се ажурираат редовно, а страницата да работи', 'To keep the data regularly updated and the page working'], 'na',
    ['Не се однесува: општината нема објавено збирки податоци, ни на сајтот ни на националниот портал data.gov.mk (проверено на 20.12.2026). Тоа што не објавува е одбележано кај облинкот за отворени податоци.', 'Does not apply: the municipality has published no data sets, on its site or on the national portal data.gov.mk (checked 20 Dec 2026). Not publishing is marked under the open-data duty.']),
  d('stopnotice', 'psd', P6, ['Да објави кога престанува да објавува податоци', 'To announce when it stops publishing data'], 'na',
    ['Не се однесува: општината нема објавено збирки податоци, ни на сајтот ни на националниот портал data.gov.mk (проверено на 20.12.2026). Тоа што не објавува е одбележано кај облинкот за отворени податоци.', 'Does not apply: the municipality has published no data sets, on its site or on the national portal data.gov.mk (checked 20 Dec 2026). Not publishing is marked under the open-data duty.']),
]

export const DUTY_TOPIC: Record<string, import('../../taxonomy').TopicId> = {
  competences: 'rights', contact: 'rights', officials: 'rights', officer: 'rights', whistle: 'rights', staff: 'rights', laws: 'rights', organigram: 'rights',
  bylaws: 'decisions', strategies: 'decisions', programmes: 'decisions', gazette: 'decisions', supervision: 'decisions', statistics: 'decisions',
  budget: 'money', quarterly: 'money', audit: 'money', tariffs: 'money', procurement: 'money',
  services: 'services', howto: 'rights', list: 'rights', annual: 'rights', opendata: 'rights', update: 'rights', stopnotice: 'rights',
}
