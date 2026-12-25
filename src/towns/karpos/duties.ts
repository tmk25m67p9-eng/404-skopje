import type { Duty, T } from '../../town/types'

/**
 * What national law says the municipality must publish, held against what is on its site (29 Nov 2026, pages opened in a browser; reviewed by a person that day).
 * `basis` names the law and the article (texts read for this project on 23 Nov 2026, links in src/laws.tsx).
 * "present": a page or file for it is there (a linked file was not always opened: the note says so). "partly": there, but incomplete, old or
 * unreadable. "missing": searched for and not found. "unchecked": not examined. The municipality's own Statute could not be searched and
 * was not read, so its duties are not listed.
 * Duties left "Not checked" were read on 20 Dec 2026 (menu, search and pages, by program; files not opened); NOT reviewed.
 */
const Z10: T = { mk: 'Законот за слободен пристап до информации од јавен карактер, чл. 10(1)', en: 'Law on Free Access to Public Information, Art. 10(1)' }
const Z9: T = { mk: 'Законот за слободен пристап до информации од јавен карактер, чл. 9', en: 'Law on Free Access to Public Information, Art. 9' }
const Z36: T = { mk: 'Законот за слободен пристап до информации од јавен карактер, чл. 36(1)', en: 'Law on Free Access to Public Information, Art. 36(1)' }
const P5: T = { mk: 'Законот за користење на податоците од јавниот сектор, чл. 5(1)', en: 'Law on the Use of Public Sector Data, Art. 5(1)' }
const P7: T = { mk: 'Законот за користење на податоците од јавниот сектор, чл. 7', en: 'Law on the Use of Public Sector Data, Art. 7' }
const P6: T = { mk: 'Законот за користење на податоците од јавниот сектор, чл. 6', en: 'Law on the Use of Public Sector Data, Art. 6' }

const K = 'https://karpos.gov.mk'
const page = (slug: string, mk: string, en: string) => ({ label: { mk, en }, href: `${K}/${encodeURI(slug)}/` })
const finding = (n: number) => ({ label: { mk: `Наод ${n}`, en: `Finding ${n}` }, href: `#/naodi?id=${n}` })
const d = (id: string, group: Duty['group'], basis: T, what: [string, string], status: Duty['status'], note: [string, string], evidence?: Duty['evidence']): Duty =>
  ({ id, group, basis, what: { mk: what[0], en: what[1] }, status, note: { mk: note[0], en: note[1] }, evidence })

export const DUTIES: Duty[] = [
  d('competences', 'zspi10', Z10, ['Надлежностите што ги извршува', 'The competences it carries out'], 'present',
    ['Страницата „Совет“ ги набројува надлежностите на Советот.', 'The Council page lists the Council’s competences.'], [page('совет-2', 'Совет', 'Council')]),
  d('contact', 'zspi10', Z10, ['Основни податоци за контакт: назив, адреса, телефон, факс, е-пошта, веб-страница', 'Basic contact data: name, address, telephone, fax, email, website'], 'present',
    ['Страницата „Контакт“ ги има адресата, телефоните, е-поштата и веб-страницата.', 'The Contact page has the address, telephones, email and website.'], [page('contact', 'Контакт', 'Contact')]),
  d('officials', 'zspi10', Z10, ['Податоци за функционерот (биографија, контакт)', 'Data on the official (biography, contact)'], 'present',
    ['Има страница со биографија на градоначалникот и страница на советниците со службени адреси.', 'There is a page with the mayor’s biography and a councillors’ page with official addresses.'], [page('градоначалник', 'Градоначалник', 'Mayor'), finding(13)]),
  d('officer', 'zspi10', Z10, ['Контакт на службеното лице за посредување со информации', 'Contact of the information officer'], 'present',
    ['Наведени се три службени лица со телефон и е-пошта; едниот линк за е-пошта не работи.', 'Three officers are listed with telephone and email; one email link is broken.'], [finding(24)]),
  d('whistle', 'zspi10', Z10, ['Контакт на лицето за заштитено внатрешно пријавување', 'Contact of the person for protected internal reporting'], 'present',
    ['Страницата „Пријави корупција“ наведува лице за заштитено пријавување и лице за интегритет, со телефон и е-пошта.', 'The “Report corruption” page names a person for protected reporting and an integrity officer, with telephone and email.'], [page('пријави-корупција', 'Пријави корупција', 'Report corruption')]),
  d('staff', 'zspi10', Z10, ['Список на вработени со позиција, службена е-пошта и телефон', 'A list of staff with position, official email and telephone'], 'partly',
    ['Excel-датотеката на страницата за слободен пристап (2022) дава 29 раководни лица со функција, телефон и е-пошта, не сите вработени, и е застарена: го наведува претходниот градоначалник. Страницата „Сектори“ дава раководители со е-пошта и дел со телефон.', 'The Excel file on the free-access page (2022) gives 29 managers with position, telephone and email, not all staff, and is out of date: it names the previous mayor. The “Sectors” page gives heads with email, some with a telephone.'], [page('сектори-2', 'Сектори', 'Sectors'), page('слободен-пристап-до-информации-2', 'Слободен пристап', 'Free access')]),
  d('laws', 'zspi10', Z10, ['Законите од надлежноста на имателот', 'The laws that concern its competence'], 'present',
    ['Страницата нуди список „ажуриран во март 2026“; датотеката не е отворена.', 'The page offers a list marked “updated March 2026”; the file was not opened.'], [page('закони-и-подзаконски-акти', 'Закони и подзаконски акти', 'Laws and bylaws')]),
  d('bylaws', 'zspi10', Z10, ['Прописите што ги донесува: правилници, уредби, програми, решенија', 'The rules it makes: rulebooks, decrees, programmes, decisions'], 'partly',
    ['Службените гласници се објавени, но повеќето страници од 2026 не се пребаруваат; Статутот и Деловникот исто така.', 'The gazettes are published, but most 2026 pages cannot be searched; neither can the Statute and council rules.'], [finding(1), finding(4)]),
  d('organigram', 'zspi10', Z10, ['Органограм за внатрешна организација', 'An organisation chart'], 'partly',
    ['Има слика поставена во 2020 и датотека со 2016 во името; дали шемата е ажурна не е проверено.', 'There is a picture uploaded in 2020 and a file with 2016 in its name; whether the chart is current was not checked.'], [finding(25)]),
  d('strategies', 'zspi10', Z10, ['Стратешки планови и стратегии', 'Strategic plans and strategies'], 'present',
    ['Страницата „Документи“ нуди стратешки план 2022-2026 и стратегии.', 'The Documents page offers a 2022-2026 strategic plan and strategies.'], [page('стратешки-документи', 'Документи', 'Documents')]),
  d('programmes', 'zspi10', Z10, ['Годишни планови и програми за работа', 'Annual plans and work programmes'], 'present',
    ['Програмите за 2026 се објавени по области.', 'The 2026 programmes are published by area.'], [page('годишни-програми-за-2026-година', 'Програми за 2026', 'Programmes for 2026')]),
  d('budget', 'zspi10', Z10, ['Годишен буџет и завршна сметка', 'The annual budget and final accounts'], 'partly',
    ['Објавени се, но буџетот е запишан со латинични кодови, а извештајот и сметката за 2025 не се пребаруваат. Има и табели во Excel.', 'They are published, but the budget is stored as Latin codes and the 2025 report and account cannot be searched. Excel tables are also there.'], [finding(2), finding(3), finding(7)]),
  d('quarterly', 'zspi10', Z10, ['Годишни финансиски планови по квартали и програми за реализација на буџетот', 'Annual financial plans by quarter and programmes for carrying out the budget'], 'partly',
    ['Квартални извештаи за извршување на буџетот се објавени од 2023 до јуни 2026; извештајот до септември 2026 е само во гласник. Квартални финансиски планови не се пронајдени по име на страница.', 'Quarterly reports on carrying out the budget are published from 2023 to June 2026; the one to September 2026 is only in a gazette. No quarterly financial plans were found by page name.'], [page('квартални-извештаи-за-извршување-на-б', 'Квартални извештаи', 'Quarterly reports'), finding(35), finding(37), finding(57)]),
  d('audit', 'zspi10', Z10, ['Ревизорски извештај', 'The audit report'], 'present',
    ['Страницата на државниот ревизор нуди конечен извештај за 2021 (објавен во јуни 2023); понов не е наведен. Датотеките не се отворени.', 'The state auditor page offers a final report for 2021 (published June 2023); none newer is listed. The files were not opened.'], [page('извештај-на-овластен-државен-ревизор', 'Извештај на ревизорот', 'Auditor’s report')]),
  d('services', 'zspi10', Z10, ['Видови услуги: физичка достапност, е-услуги, законски основи, потребни документи, правна заштита', 'Types of services: physical access, e-services, legal bases, documents needed, legal remedy'], 'partly',
    ['Страницата „Услуги“ е список на линкови, главно кон формулари и надворешни услуги; постапка по услуга не е најдена на неа.', 'The Services page is a list of links, mostly to forms and outside services; no procedure per service was found on it.'], [page('услуги', 'Услуги', 'Services'), finding(18)]),
  d('tariffs', 'zspi10', Z10, ['Тарифници за надоместоци', 'Tariffs for fees'], 'present',
    ['Страницата „Формулари“ наведува список на административни такси и износи.', 'The Forms page lists administrative fees and amounts.'], [page('формулари-copy', 'Формулари', 'Forms')]),
  d('howto', 'zspi10', Z10, ['Начин на поднесување барање за информација', 'How to submit a request for information'], 'present',
    ['Страницата за информации од јавен карактер нуди образец за барање и жалба.', 'The public information page offers forms for a request and an appeal.'], [page('слободен-пристап-до-информации-2', 'Слободен пристап', 'Free access')]),
  d('procurement', 'zspi10', Z10, ['Целата документација за јавни набавки, концесии и јавно-приватно партнерство', 'All documentation on public procurement, concessions and public-private partnership'], 'partly',
    ['Страницата ги вгради списоците од националниот портал; сопствени датотеки има за плановите за 2020, 2022 и 2023. Целосноста на документацијата не е проверена.', 'The page embeds the national portal’s lists; its own files cover the plans for 2020, 2022 and 2023. Whether the documentation is complete was not checked.'], [page('јавни-набавки', 'Јавни набавки', 'Public procurement'), finding(8)]),
  d('gazette', 'zspi10', Z10, ['Соопштенија, билтени и службени гласила', 'Press releases, bulletins and official gazettes'], 'partly',
    ['Вестите, гласниците и огласната табла се објавуваат (најновиот запис на таблата е од 14.12.2026); повеќето гласници не се пребаруваат.', 'News, gazettes and the notice board are published (the newest entry on the board is from 14 Dec 2026); most gazettes cannot be searched.'], [finding(1)]),
  d('supervision', 'zspi10', Z10, ['Извештаи за работа до органите за контрола и надзор', 'Reports on its work to the bodies that control and supervise it'], 'missing',
    ['Извештаи за кои пишува дека се доставени до надзорен орган не најдовме. Има извештаи на инспекторатот и годишни извештаи за слободен пристап.', 'We found no reports said to be sent to a supervisory body. There are inspectorate reports and annual reports on free access.'], [page('извештаи-од-сектор-инспекторат', 'Извештаи на инспекторатот', 'Inspectorate reports')]),
  d('statistics', 'zspi10', Z10, ['Статистички податоци за работата', 'Statistical data on its work'], 'partly',
    ['Има извештаи на инспекторатот за водени постапки (меѓу нив за 2024); датотеките не се читани. Статистика за работата на другите сектори не најдовме.', 'There are inspectorate reports on the procedures it ran (among them for 2024); the files were not read. We found no statistics on the work of other sectors.'], [page('извештаи-од-сектор-инспекторат', 'Извештаи на инспекторатот', 'Inspectorate reports')]),
  d('list', 'other', Z9, ['Листа на информации со кои располага, редовно ажурирана', 'A list of the information it holds, kept up to date'], 'partly',
    ['Понудена е листата усвоена во јануари 2019.', 'The list offered is the one adopted in January 2019.'], [finding(5)]),
  d('annual', 'other', Z36, ['Годишен извештај за спроведување на законот, доставен до Агенцијата до 31 јануари и објавен на веб-страницата', 'An annual report on applying the law, sent to the Agency by 31 January and published on the website'], 'present',
    ['Извештајот за 2025 носи датум 21.1.2026 и е на страницата, како фотографија.', 'The 2025 report is dated 21 Jan 2026 and is on the page, as a picture.'], [finding(6)]),
  d('opendata', 'psd', P5, ['Да ги објавува податоците што ги создава, и како необработени податоци во отворен формат', 'To publish the data it creates, and as raw data in an open format'], 'partly',
    ['Страницата „Отворени податоци“ нуди буџетски табели во Excel и дневни редови, а на националниот портал data.gov.mk има 78 збирки (проверено на 20.12.2026).', 'The “Open data” page offers budget tables in Excel and agendas, and the national portal data.gov.mk holds 78 data sets (checked 20 Dec 2026).'], [page('отворени-податоци', 'Отворени податоци', 'Open data')]),
  d('update', 'psd', P7, ['Податоците да се ажурираат редовно, а страницата да работи', 'To keep the data regularly updated and the page working'], 'partly',
    ['На data.gov.mk збирките се менувани до 11.12.2026 и третиот ребаланс е таму. Страницата „Отворени податоци“ на општината доцни: го нема третиот ребаланс (ноември), а дневните редови одат до 18. седница (28.09.2026).', 'On data.gov.mk the data sets were changed up to 11 Dec 2026 and the third budget revision is there. The municipality’s “Open data” page lags: it lacks the third revision (November) and its agendas stop at the 18th session (28 Sep 2026).'], [page('отворени-податоци', 'Отворени податоци', 'Open data')]),
  d('stopnotice', 'psd', P6, ['Да објави кога престанува да објавува податоци', 'To announce when it stops publishing data'], 'na',
    ['Не се однесува: објавувањето не е запрено. На националниот портал data.gov.mk има 78 збирки на Карпош, со измени до 11.12.2026.', 'Does not apply: publishing has not stopped. The national portal data.gov.mk holds 78 Karpoš data sets, changed up to 11 Dec 2026.'], [page('отворени-податоци', 'Отворени податоци', 'Open data')]),
]

export const DUTY_TOPIC: Record<string, import('../../taxonomy').TopicId> = {
  competences: 'rights', contact: 'rights', officials: 'rights', officer: 'rights', whistle: 'rights', staff: 'rights', laws: 'rights', organigram: 'rights',
  bylaws: 'decisions', strategies: 'decisions', programmes: 'decisions', gazette: 'decisions', supervision: 'decisions', statistics: 'decisions',
  budget: 'money', quarterly: 'money', audit: 'money', tariffs: 'money', procurement: 'money',
  services: 'services', howto: 'rights', list: 'rights', annual: 'rights', opendata: 'rights', update: 'rights', stopnotice: 'rights',
}
