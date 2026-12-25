import type { Duty, T } from '../../town/types'

/**
 * What national law says the municipality must publish, held against what is on its site (1 Dec 2026, pages opened in a browser). NOT reviewed.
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

const K = 'https://www.centar.gov.mk'
const page = (path: string, mk: string, en: string) => ({ label: { mk, en }, href: `${K}/${path}` })
const finding = (n: number) => ({ label: { mk: `Наод ${n}`, en: `Finding ${n}` }, href: `#/naodi?id=${n}` })
const d = (id: string, group: Duty['group'], basis: T, what: [string, string], status: Duty['status'], note: [string, string], evidence?: Duty['evidence']): Duty =>
  ({ id, group, basis, what: { mk: what[0], en: what[1] }, status, note: { mk: note[0], en: note[1] }, evidence })

export const DUTIES: Duty[] = [
  d('competences', 'zspi10', Z10, ['Надлежностите што ги извршува', 'The competences it carries out'], 'present',
    ['Листата на информации ги упатува читателите на Статутот и Деловникот; Статутот ги набројува надлежностите.', 'The list of information points to the Statute and rules; the Statute sets out the competences.'], [finding(5)]),
  d('contact', 'zspi10', Z10, ['Основни податоци за контакт: назив, адреса, телефон, факс, е-пошта, веб-страница', 'Basic contact data: name, address, telephone, fax, email, website'], 'present',
    ['Страницата „Контакт“ ги има адресата, телефоните, е-поштата и работното време. Факс не е баран.', 'The Contact page has the address, telephones, email and working hours. A fax number was not looked for.'], [page('kontakt', 'Контакт', 'Contact')]),
  d('officials', 'zspi10', Z10, ['Податоци за функционерот (биографија, контакт)', 'Data on the official (biography, contact)'], 'present',
    ['Има страници за градоначалникот и за претседателот на Советот и список на советниците со службени адреси.', 'There are pages for the mayor and the Council’s president, and a list of councillors with official addresses.'], [finding(38)]),
  d('officer', 'zspi10', Z10, ['Контакт на службеното лице за посредување со информации', 'Contact of the information officer'], 'present',
    ['Страницата „Информации од јавен карактер“ наведува службено лице со телефон и е-пошта.', 'The “Public information” page names an officer with telephone and email.'], [page('informacii/sloboden-pristap-informacii/informacii-javen-karakter', 'Информации од јавен карактер', 'Public information')]),
  d('whistle', 'zspi10', Z10, ['Контакт на лицето за заштитено внатрешно пријавување', 'Contact of the person for protected internal reporting'], 'present',
    ['Страницата „Информации од јавен карактер“ наведува овластено лице, за вработените, со телефон и е-пошта. Страницата „Пријави корупција“ е празна.', 'The “Public information” page names an authorised person, for employees, with telephone and email. The “Report corruption” page is empty.'], [finding(32)]),
  d('staff', 'zspi10', Z10, ['Список на вработени со позиција, службена е-пошта и телефон', 'A list of staff with position, official email and telephone'], 'present',
    ['Страницата „Листа на вработени“ ги дава вработените по сектори со службени адреси и нуди табела. Телефоните во табелата не се проверени: датотеката не е отворена.', 'The staff page lists staff by department with official addresses and offers a table. The telephones in the table were not checked: the file was not opened.'], [page('administracija/organizacija/lista-vraboteni', 'Листа на вработени', 'Staff list')]),
  d('laws', 'zspi10', Z10, ['Законите од надлежноста на имателот', 'The laws that concern its competence'], 'partly',
    ['Листата на информации води кон закони, но повеќе од тие линкови не се отвораат.', 'The list of information links to laws, but several of those links do not open.'], [finding(19)]),
  d('bylaws', 'zspi10', Z10, ['Прописите што ги донесува: правилници, уредби, програми, решенија', 'The rules it makes: rulebooks, decrees, programmes, decisions'], 'partly',
    ['Службените гласници за 2026 се објавени, но 182 од 892 страници не се пребаруваат.', 'The 2026 official gazettes are published, but 182 of their 892 pages cannot be searched.'], [finding(4)]),
  d('organigram', 'zspi10', Z10, ['Органограм за внатрешна организација', 'An organisation chart'], 'present',
    ['Страницата „Организациска структура“ нуди слика на органограмот и правилници. Дали е ажурен не е проверено.', 'The structure page offers a picture of the chart and the rulebooks. Whether it is current was not checked.'], [page('administracija/organizacija/organizaciska-struktura', 'Организациска структура', 'Organisation')]),
  d('strategies', 'zspi10', Z10, ['Стратешки планови и стратегии', 'Strategic plans and strategies'], 'partly',
    ['Страницата „Стратешки документи“ нуди стратегии; четири линкови кон стратегии на листата на информации не се отвораат.', 'The “Strategic documents” page offers strategies; four strategy links on the list of information do not open.'], [finding(18)]),
  d('programmes', 'zspi10', Z10, ['Годишни планови и програми за работа', 'Annual plans and work programmes'], 'present',
    ['Програмите за 2026 се објавени по области.', 'The 2026 programmes are published by area.'], [page('dokumenti/strateski-dokumenti/godisni-programi-oblasti', 'Годишни програми', 'Annual programmes')]),
  d('budget', 'zspi10', Z10, ['Годишен буџет и завршна сметка', 'The annual budget and final accounts'], 'partly',
    ['Објавени се, но се скенирани што не се пребаруваат.', 'They are published, but as scans that cannot be searched.'], [finding(1), finding(2)]),
  d('quarterly', 'zspi10', Z10, ['Годишни финансиски планови по квартали и програми за реализација на буџетот', 'Annual financial plans by quarter and programmes for carrying out the budget'], 'partly',
    ['Квартални извештаи за извршување се објавени до јуни 2026; финансиски планови по квартали не се пронајдени по име.', 'Quarterly reports on carrying out the budget are published up to June 2026; quarterly financial plans were not found by name.'], [finding(3), finding(6)]),
  d('audit', 'zspi10', Z10, ['Ревизорски извештај', 'The audit report'], 'present',
    ['Менито води до списокот на Државниот завод за ревизија, со извештаи за општината. Датотеките не се отворени.', 'The menu links to the State Audit Office’s list, with reports on the municipality. The files were not opened.'], [page('dokumenti/izvestai', 'Извештаи', 'Reports')]),
  d('services', 'zspi10', Z10, ['Видови услуги: физичка достапност, е-услуги, законски основи, потребни документи, правна заштита', 'Types of services: physical access, e-services, legal bases, documents needed, legal remedy'], 'partly',
    ['Регистарот има 10 услуги, сите такси и надоместоци. Отворивме четири: даваат цена, документи и правна основа, но некои полиња се празни, а физичка достапност не е наведена.', 'The register has 10 services, all fees and charges. We opened four: they give price, documents and legal basis, but some fields are empty and physical access is not stated.'], [page('za-gragjanite/registar-uslugi', 'Регистар на услуги', 'Register of services')]),
  d('tariffs', 'zspi10', Z10, ['Тарифници за надоместоци', 'Tariffs for fees'], 'partly',
    ['Регистарот на услуги набројува такси и надоместоци; страницата „Локални такси и други давачки“ е празна. Износите не се проверени.', 'The register of services lists charges; the “Local fees and other charges” page is empty. The amounts were not checked.'], [finding(20)]),
  d('howto', 'zspi10', Z10, ['Начин на поднесување барање за информација', 'How to submit a request for information'], 'present',
    ['Страницата за информации од јавен карактер нуди упатство, образец за барање и образец за жалба.', 'The public information page offers a guide, a request form and an appeal form.'], [page('informacii/sloboden-pristap-informacii/informacii-javen-karakter', 'Слободен пристап', 'Free access')]),
  d('procurement', 'zspi10', Z10, ['Целата документација за јавни набавки, концесии и јавно-приватно партнерство', 'All documentation on public procurement, concessions and public-private partnership'], 'partly',
    ['Списоците од националниот портал се прикажани на сајтот; целосноста не е проверена.', 'The national portal’s lists are shown on the site; completeness was not checked.'], [finding(10)]),
  d('gazette', 'zspi10', Z10, ['Соопштенија, билтени и службени гласила', 'Press releases, bulletins and official gazettes'], 'partly',
    ['Вестите, соопштенијата и гласниците се објавуваат; петтина од страниците во гласниците за 2026 се скенирани.', 'News, announcements and gazettes are published; a fifth of the pages of the 2026 gazettes are scans.'], [finding(4)]),
  d('supervision', 'zspi10', Z10, ['Извештаи за работа до органите за контрола и надзор', 'Reports on its work to the bodies that control and supervise it'], 'present',
    ['Листата на информации, под оваа обврска, води до извештаи за слободен пристап и на инспекцијата; инспекциските извештаи за 2025 се и на посебна страница. Проверените линкови се отвораат; датотеките не се читани.', 'The list of information, under this duty, links free-access and inspection reports; the 2025 inspection reports also have a page of their own. The links we tried open; the files were not read.'], [page('informacii/sloboden-pristap-informacii/lista-na-informacii-od-javen-karakter', 'Листа на информации', 'List of information'), page('dokumenti/izvestai/inspekciski-nadzor', 'Инспекциски надзор', 'Inspection reports')]),
  d('statistics', 'zspi10', Z10, ['Статистички податоци за работата', 'Statistical data on its work'], 'partly',
    ['Листата на информации наведува родово разделени податоци (датотека од 2022) и проверка на објавени документи, а има и инспекциски извештаи. Преглед на статистички податоци за работата не најдовме.', 'The list of information gives gender-disaggregated data (a file from 2022) and a check of published documents, and there are inspection reports. We found no overview of statistics on its work.'], [page('informacii/sloboden-pristap-informacii/lista-na-informacii-od-javen-karakter', 'Листа на информации', 'List of information')]),
  d('list', 'other', Z9, ['Листа на информации со кои располага, редовно ажурирана', 'A list of the information it holds, kept up to date'], 'partly',
    ['Има страница со листата, без датум; повеќе линкови на неа не се отвораат.', 'There is a page with the list, undated; several links on it do not open.'], [finding(18), finding(19)]),
  d('annual', 'other', Z36, ['Годишен извештај за спроведување на законот, доставен до Агенцијата до 31 јануари и објавен на веб-страницата', 'An annual report on applying the law, sent to the Agency by 31 January and published on the website'], 'missing',
    ['Извештај за 2025 не е пронајден; најновиот понуден е за 2023. Проверено и во менито на 20.12.2026.', 'No report for 2025 was found; the newest offered is for 2023. Checked against the menu as well on 20 Dec 2026.'], [finding(13)]),
  d('opendata', 'psd', P5, ['Да ги објавува податоците што ги создава, и како необработени податоци во отворен формат', 'To publish the data it creates, and as raw data in an open format'], 'partly',
    ['Страницата набројува 21 вид податоци: 13 имаат празен линк, 7 водат до обични страници, а еден до датотека. На националниот портал data.gov.mk нема збирки на општината (проверено на 20.12.2026).', 'The page lists 21 kinds of data: 13 have an empty link, 7 lead to ordinary pages and one to a file. The national portal data.gov.mk holds no data sets of the municipality (checked 20 Dec 2026).'], [finding(12)]),
  d('update', 'psd', P7, ['Податоците да се ажурираат редовно, а страницата да работи', 'To keep the data regularly updated and the page working'], 'partly',
    ['Единствената датотека е од април 2025.', 'The only file is from April 2025.'], [finding(12)]),
  d('stopnotice', 'psd', P6, ['Да објави кога престанува да објавува податоци', 'To announce when it stops publishing data'], 'na',
    ['Не се однесува: не видовме збирка што престанала да се објавува. Страницата за отворени податоци и натаму постои, а на националниот портал data.gov.mk Центар нема збирки (проверено на 20.12.2026).', 'Does not apply: we saw no data set whose publishing has stopped. The open-data page is still there, and Centar has no data sets on the national portal data.gov.mk (checked 20 Dec 2026).'], [page('dokumenti/opstinski-dokumenti/otvoreni-podatoci', 'Отворени податоци', 'Open data')]),
]

export const DUTY_TOPIC: Record<string, import('../../taxonomy').TopicId> = {
  competences: 'rights', contact: 'rights', officials: 'rights', officer: 'rights', whistle: 'rights', staff: 'rights', laws: 'rights', organigram: 'rights',
  bylaws: 'decisions', strategies: 'decisions', programmes: 'decisions', gazette: 'decisions', supervision: 'decisions', statistics: 'decisions',
  budget: 'money', quarterly: 'money', audit: 'money', tariffs: 'money', procurement: 'money',
  services: 'services', howto: 'rights', list: 'rights', annual: 'rights', opendata: 'rights', update: 'rights', stopnotice: 'rights',
}
