import type { Duty, T } from '../../town/types'

/**
 * What national law says the municipality must publish, held against what is on its site (18 Dec 2026, pages opened by program; piece 10a). NOT reviewed.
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

const K = 'https://saraj.gov.mk'
const page = (path: string, mk: string, en: string) => ({ label: { mk, en }, href: `${K}/${path}` })
const finding = (n: number) => ({ label: { mk: `Наод ${n}`, en: `Finding ${n}` }, href: `#/naodi?id=${n}` })
const d = (id: string, group: Duty['group'], basis: T, what: [string, string], status: Duty['status'], note: [string, string], evidence?: Duty['evidence']): Duty =>
  ({ id, group, basis, what: { mk: what[0], en: what[1] }, status, note: { mk: note[0], en: note[1] }, evidence })

export const DUTIES: Duty[] = [
  d('competences', 'zspi10', Z10, ['Надлежностите што ги извршува', 'The competences it carries out'], 'present',
    ['Има страници „Kompetencat e Kryetarit“ и „Kompetencat e Këshillit të komunës“; нивната содржина не е споредена со законот.', 'There are pages “Kompetencat e Kryetarit” and “Kompetencat e Këshillit të komunës”; their content was not compared with the law.'], [page('kompetencat-e-kryetarit/','Надлежности на градоначалникот','Mayor’s powers')]),
  d('contact', 'zspi10', Z10, ['Основни податоци за контакт: назив, адреса, телефон, факс, е-пошта, веб-страница', 'Basic contact data: name, address, telephone, fax, email, website'], 'present',
    ['Страницата „Kontakt“ има телефон и е-пошта; адресата е на страницата за информации од јавен карактер. Факс не е барана.', 'The “Kontakt” page has a telephone and email; the address is on the public-information page. A fax was not looked for.'], [page('kontakt/','Контакт','Contact')]),
  d('officials', 'zspi10', Z10, ['Податоци за функционерот (биографија, контакт)', 'Data on the official (biography, contact)'], 'present',
    ['Има страница за градоначалникот со биографија и страница со советниците.', 'There is a page for the mayor with a biography, and a page with the councillors.'], [page('kryetari/','Градоначалник','Mayor')]),
  d('officer', 'zspi10', Z10, ['Контакт на службеното лице за посредување со информации', 'Contact of the information officer'], 'present',
    ['Страницата „Informata me karakter publik“ наведува службено лице со е-пошта, и акт од декември 2026.', 'The “Informata me karakter publik” page names an officer with an email, and an act of December 2026.'], [page('informata-me-karakter-publik/','Информации од јавен карактер','Public information')]),
  d('whistle', 'zspi10', Z10, ['Податоци за пријавување неправилности', 'Data on reporting wrongdoing'], 'missing',
    ['Прегледани се менито, страницата за јавни информации и пребарувањето: лице за заштитено пријавување не најдовме. PDF-документите не се читани.', 'We looked through the menu, the public-information page and the search: no person for protected reporting was found. The PDF documents were not read.'], [page('informata-me-karakter-publik/', 'Јавни информации', 'Public information')]),
  d('staff', 'zspi10', Z10, ['Список на вработените', 'List of staff'], 'present',
    ['Страницата „Struktura organizative“ дава вработени по сектори и одделенија со функција, службена е-пошта и телефон. Датирана е од септември 2023; дали списокот е целосен и ажурен не е проверено.', 'The “Struktura organizative” page gives staff by sector and unit with position, official email and telephone. It is dated September 2023; whether the list is complete and current was not checked.'], [page('struktura-organizative/', 'Организациска структура', 'Organisational structure')]),
  d('laws', 'zspi10', Z10, ['Закони и прописи што ги применува', 'Laws and regulations it applies'], 'missing',
    ['Страница или список на законите што ги применува не најдовме во менито ни со пребарувањето. PDF-документите не се читани.', 'We found no page or list of the laws it applies, in the menu or with the search. The PDF documents were not read.']),
  d('bylaws', 'zspi10', Z10, ['Одлуки и прописи на општината', 'The municipality’s decisions and regulations'], 'partly',
    ['Менито има статут, комунален ред и правилници. Во категоријата службен гласник најновиот број е 33 од февруари 2025, а претходниот на списокот е од 2021.', 'The menu has the Statute, the communal order and rulebooks. In the official gazette category the newest issue is 33, of February 2025, and the one listed before it is from 2021.'], [page('category/gazeta_zyrtare/', 'Службен гласник', 'Official gazette')]),
  d('organigram', 'zspi10', Z10, ['Организациска структура', 'Organisational structure'], 'present',
    ['Има страница „Organogram“ и „Struktura organizative“; содржината не е споредена.', 'There are pages “Organogram” and “Struktura organizative”; the content was not compared.'], [page('organogram/','Органограм','Organogram')]),
  d('strategies', 'zspi10', Z10, ['Стратегии и планови', 'Strategies and plans'], 'partly',
    ['Најден е Локалниот еколошки акциски план 2026-2032 (Word-датотека, се отвора). Други стратегии не најдовме.', 'The local environmental action plan 2026-2032 was found (a Word file, it opens). We found no other strategies.'], [page('njoftim-9/', 'Еколошки акциски план', 'Environmental action plan')]),
  d('programmes', 'zspi10', Z10, ['Програми', 'Programmes'], 'partly',
    ['Има план за ризиците од корупција за 2024 и план за вработувања за 2023. Годишни програми за работата за 2026 не најдовме.', 'There is a corruption-risk plan for 2024 and an employment plan for 2023. We found no annual work programmes for 2026.']),
  d('budget', 'zspi10', Z10, ['Буџет и завршна сметка', 'Budget and final account'], 'partly',
    ['Списокот „Буџет“ завршува со 2024, а буџетот и завршната сметка за 2024 се скенирани.', 'The “Budget” list ends with 2024, and the 2024 budget and final account are scans.'], [finding(1)]),
  d('quarterly', 'zspi10', Z10, ['Квартални извештаи за буџетот', 'Quarterly budget reports'], 'missing',
    ['Во менито и со пребарувањето не најдовме квартални извештаи ни планови; кварталните извештаи се само спомнати во вести за седници на Советот.', 'We found no quarterly reports or plans in the menu or with the search; quarterly reports are only mentioned in news about Council sessions.']),
  d('audit', 'zspi10', Z10, ['Ревизорски извештаи', 'Audit reports'], 'missing',
    ['Во менито и со пребарувањето не најдовме ревизорски извештај.', 'We found no audit report in the menu or with the search.']),
  d('services', 'zspi10', Z10, ['Услуги што ги дава и како се добиваат', 'Services it provides and how to get them'], 'partly',
    ['Има страница со барања и формулари; страниците „Е-услуги“ и „Формулари“ се празни. Опис на услугите со правна основа и правна заштита не најдовме.', 'There is a page of requests and forms; the “E-services” and “Forms” pages are empty. We found no description of the services with legal basis and remedy.'], [page('dokumente-formulare/', 'Документи и формулари', 'Documents and forms')]),
  d('tariffs', 'zspi10', Z10, ['Тарифи и такси', 'Tariffs and fees'], 'missing',
    ['Тарифник за надоместоци не најдовме. Има документ за данокот на имот, што не е прочитан.', 'We found no tariff for fees. There is a document on property tax, which was not read.']),
  d('howto', 'zspi10', Z10, ['Како да се поднесе барање, формулари', 'How to submit a request, forms'], 'partly',
    ['Страницата „Dokumente, formulare, kërkesa“ има формулари, најмногу од 2017; страницата „Formulare“ е празна.', 'The page “Dokumente, formulare, kërkesa” has forms, mostly from 2017; the page “Formulare” is empty.'], [finding(8)]),
  d('procurement', 'zspi10', Z10, ['Јавни набавки', 'Public procurement'], 'partly',
    ['Страницата „Furnizime publike“ има четири наслови без содржина; договорите се на националниот портал.', 'The “Furnizime publike” page has four titles with no content; the contracts are on the national portal.'], [finding(5)]),
  d('gazette', 'zspi10', Z10, ['Службен гласник', 'Official gazette'], 'partly',
    ['Најновиот број на сајтот е од 19.2.2025.', 'The newest issue on the site is of 19 Feb 2025.'], [finding(6)]),
  d('supervision', 'zspi10', Z10, ['Надзор над работата', 'Supervision of its work'], 'missing',
    ['Во менито и со пребарувањето не најдовме извештаи до органите за контрола и надзор. PDF-документите не се читани.', 'We found no reports to supervisory bodies in the menu or with the search. The PDF documents were not read.']),
  d('statistics', 'zspi10', Z10, ['Статистика за барањата', 'Statistics on requests'], 'missing',
    ['Во менито и со пребарувањето не најдовме статистички податоци за работата. PDF-документите не се читани.', 'We found no statistical data on its work in the menu or with the search. The PDF documents were not read.']),
  d('list', 'other', Z9, ['Список на информации од јавен карактер', 'List of public-interest information'], 'present',
    ['Страницата „Informata me karakter publik“ врзува список од 2023; списокот не е отворен.', 'The “Informata me karakter publik” page links a list from 2023; the list was not opened.'], [page('informata-me-karakter-publik/','Информации од јавен карактер','Public information')]),
  d('annual', 'other', Z36, ['Годишен извештај за слободниот пристап до информации', 'Annual report on free access to information'], 'missing',
    ['Страницата за јавни информации има само образец за годишен извештај; сам извештај не најдовме.', 'The public-information page has only a form for the annual report; we found no report.'], [page('informata-me-karakter-publik/', 'Јавни информации', 'Public information')]),
  d('opendata', 'psd', P5, ['Отворени податоци', 'Open data'], 'missing',
    ['Страница или збирка на отворени податоци не најдовме во менито ни со пребарувањето. На националниот портал data.gov.mk нема збирки на општината (проверено на 20.12.2026).', 'We found no open-data page or data set in the menu or with the search. The national portal data.gov.mk holds no data sets of the municipality (checked 20 Dec 2026).']),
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
