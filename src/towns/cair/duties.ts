import type { Duty, T } from '../../town/types'

/**
 * What national law says the municipality must publish, held against what is on its site (22 Dec 2026: every page, news post, document entry and
 * file name was searched through the site's own data; files were not opened unless the note says so).
 * `basis` names the law and the article (texts read for this project on 23 Nov 2026, links in src/laws.tsx).
 * "present": a page or file for it is there. "partly": there, but incomplete, old or unreadable. "missing": searched for and not found.
 */
const Z10: T = { mk: 'Законот за слободен пристап до информации од јавен карактер, чл. 10(1)', en: 'Law on Free Access to Public Information, Art. 10(1)' }
const Z9: T = { mk: 'Законот за слободен пристап до информации од јавен карактер, чл. 9', en: 'Law on Free Access to Public Information, Art. 9' }
const Z36: T = { mk: 'Законот за слободен пристап до информации од јавен карактер, чл. 36(1)', en: 'Law on Free Access to Public Information, Art. 36(1)' }
const P5: T = { mk: 'Законот за користење на податоците од јавниот сектор, чл. 5(1)', en: 'Law on the Use of Public Sector Data, Art. 5(1)' }
const P7: T = { mk: 'Законот за користење на податоците од јавниот сектор, чл. 7', en: 'Law on the Use of Public Sector Data, Art. 7' }
const P6: T = { mk: 'Законот за користење на податоците од јавниот сектор, чл. 6', en: 'Law on the Use of Public Sector Data, Art. 6' }

const K = 'https://cair.gov.mk'
const page = (path: string, mk: string, en: string) => ({ label: { mk, en }, href: `${K}/${path}` })
const finding = (n: number) => ({ label: { mk: `Наод ${n}`, en: `Finding ${n}` }, href: `#/naodi?id=${n}` })
const d = (id: string, group: Duty['group'], basis: T, what: [string, string], status: Duty['status'], note: [string, string], evidence?: Duty['evidence']): Duty =>
  ({ id, group, basis, what: { mk: what[0], en: what[1] }, status, note: { mk: note[0], en: note[1] }, evidence })

export const DUTIES: Duty[] = [
  d('competences', 'zspi10', Z10, ['Надлежностите што ги извршува', 'The competences it carries out'], 'present',
    ['Статутот на сајтот ги наведува надлежностите на општината, а има и страница за надлежностите на советот. Не се споредени со законот.', 'The Statute on the site lists the municipality’s competences, and there is a page on the council’s competences. They were not compared with the law.'], [page('statut-i-komunes-cair/?lang=mk', 'Статут', 'Statute'), page('kompetenca-e-keshillit-te-komunes-cair/', 'Надлежност на советот', 'Competences of the council')]),
  d('contact', 'zspi10', Z10, ['Основни податоци за контакт: назив, адреса, телефон, факс, е-пошта, веб-страница', 'Basic contact data: name, address, telephone, fax, email, website'], 'present',
    ['Контактната страница има адреса, телефон, е-пошта и контакти по сектори. Факс не е баран.', 'The contact page has an address, telephone, e-mail and contacts by sector. A fax was not looked for.'], [page('kontakt/?lang=mk', 'Контакт', 'Contact')]),
  d('officials', 'zspi10', Z10, ['Податоци за функционерот (биографија, контакт)', 'Data on the official (biography, contact)'], 'partly',
    ['Има биографија на градоначалникот и страница на претседателот на советот. Страницата „Секретар на општината“ е празна, а советниците немаат контакт.', 'There is a biography of the mayor and a page of the council’s president. The page “Secretary of the municipality” is empty, and councillors have no contact.'], [page('kryetar-i-komunes-se-cairit/', 'Градоначалник', 'Mayor'), finding(5), finding(11)]),
  d('officer', 'zspi10', Z10, ['Контакт на службеното лице за посредување со информации', 'Contact of the information officer'], 'partly',
    ['Страницата за информации од јавен карактер има само наслов. Службено лице со контакт е наведено само во годишниот извештај за 2022 година.', 'The page on public information has a title only. An officer with contact details is named only in the 2022 annual report.'], [finding(8)]),
  d('whistle', 'zspi10', Z10, ['Податоци за пријавување неправилности', 'Data on reporting wrongdoing'], 'partly',
    ['Не најдовме страница за пријавување неправилности. Овластено лице со контакт е наведено само во годишниот извештај за 2022 година.', 'We found no page on reporting wrongdoing. An authorised person with contact details is named only in the 2022 annual report.'], [finding(54)]),
  d('staff', 'zspi10', Z10, ['Список на вработените', 'List of staff'], 'partly',
    ['Страницата „Администрација“ ги наведува раководителите на секторите и одделенијата со телефон и дел со е-пошта. Целосен список на вработените не најдовме.', 'The “Administration” page lists the heads of sectors and departments with telephone and some with e-mail. We found no full list of staff.'], [page('administrata/?lang=mk', 'Администрација', 'Administration')]),
  d('laws', 'zspi10', Z10, ['Закони и прописи што ги применува', 'Laws and regulations it applies'], 'present',
    ['Меѓу документите има категорија „Закони“ со 17 објави; не е проверено дали се важечки и целосни.', 'The documents have a category “Laws” with 17 entries; whether they are current and complete was not checked.'], [page('cat_doc/ligjet/', 'Закони', 'Laws')]),
  d('bylaws', 'zspi10', Z10, ['Одлуки и прописи на општината', 'The municipality’s decisions and regulations'], 'partly',
    ['Има Статут, правилници и кодекс, но службениот гласник има големи празнини.', 'There are the Statute, rulebooks and a code, but the official gazette has large gaps.'], [page('cat_doc/juridiku/', 'Правни документи', 'Legal documents'), finding(1)]),
  d('organigram', 'zspi10', Z10, ['Организациска структура', 'Organisational structure'], 'present',
    ['Има страница со органограм како PDF (март 2026); датотеката не е отворена.', 'There is a page with an organisation chart as a PDF (March 2026); the file was not opened.'], [page('organogrami-i-komunes-cair/', 'Органограм', 'Organisation chart')]),
  d('strategies', 'zspi10', Z10, ['Стратегии и планови', 'Strategies and plans'], 'partly',
    ['Објавена е стратегија за туризам. За Планот за локален развој 2025–2029 има само најава за расправа, без самиот план.', 'A tourism strategy is published. For the Local Development Plan 2025–2029 there is only the announcement of a consultation, not the plan.'], [page('cat_doc/strategji/', 'Стратегии', 'Strategies'), finding(52)]),
  d('programmes', 'zspi10', Z10, ['Програми', 'Programmes'], 'partly',
    ['Има пет програми (осветлување, паркови, улици, зимска служба, урбанистички планови), објавени во октомври 2024. Понови не најдовме.', 'There are five programmes (lighting, parks, streets, winter service, urban plans), published in October 2024. We found none newer.'], [page('cat_doc/programet/', 'Програми', 'Programmes')]),
  d('budget', 'zspi10', Z10, ['Буџет и завршна сметка', 'Budget and final account'], 'partly',
    ['Буџетот за 2026 година е објавен како слика, а завршна сметка за 2024 година нема. Дел од објавите немаат датотека.', 'The 2026 budget is published as a picture, and there is no final account for 2024. Some entries have no file.'], [finding(22), finding(2), finding(51)]),
  d('quarterly', 'zspi10', Z10, ['Квартални извештаи за буџетот', 'Quarterly budget reports'], 'partly',
    ['Има извештаи само за четирите квартали од 2023 година, сите како слики.', 'There are reports only for the four quarters of 2023, all as pictures.'], [finding(4)]),
  d('audit', 'zspi10', Z10, ['Ревизорски извештаи', 'Audit reports'], 'missing',
    ['Не најдовме ревизорски извештаи. На страницата „Администрација“ е наведено одделение за внатрешна ревизија.', 'We found no audit reports. The “Administration” page lists an internal audit department.'], [page('administrata/?lang=mk', 'Администрација', 'Administration')]),
  d('services', 'zspi10', Z10, ['Услуги што ги дава и како се добиваат', 'Services it provides and how to get them'], 'partly',
    ['Има 15 обрасци за барања (Word-датотеки). Опис на услугите со цена, рок и правна заштита не најдовме, ниту начин барањето да се поднесе преку интернет.', 'There are 15 request forms (Word files). We found no description of the services with price, time limit and remedy, and no way to submit a request online.'], [page('cat_doc/formularet-2/', 'Обрасци', 'Forms')]),
  d('tariffs', 'zspi10', Z10, ['Тарифи и такси', 'Tariffs and fees'], 'missing',
    ['Во страниците, вестите и објавите не најдовме тарифник. Текстот на датотеките не е пребаран.', 'We found no tariff in the pages, news or entries. The text of the files was not searched.']),
  d('howto', 'zspi10', Z10, ['Како да се поднесе барање, формулари', 'How to submit a request, forms'], 'partly',
    ['Има образец за барање и за жалба (октомври 2024), но страницата што треба да објасни како се бара информација е празна.', 'There is a request form and an appeal form (October 2024), but the page that should explain how to ask is empty.'], [page('cat_doc/informata-me-karakter-publik/?lang=mk', 'Информации од јавен карактер', 'Information of public character'), finding(8)]),
  d('procurement', 'zspi10', Z10, ['Јавни набавки', 'Public procurement'], 'partly',
    ['Има категорија „Јавни набавки“, но најновата објава е од 25 октомври 2024 година.', 'There is a “Public procurement” category, but the newest entry is dated 25 October 2024.'], [finding(15)]),
  d('gazette', 'zspi10', Z10, ['Службен гласник', 'Official gazette'], 'partly',
    ['Има 102 објави, но ниту еден број за 2024 година и само еден за 2026 година.', 'There are 102 entries, but no issue for 2024 and only one for 2026.'], [finding(1)]),
  d('supervision', 'zspi10', Z10, ['Надзор над работата', 'Supervision of its work'], 'missing',
    ['Извештаи до органите за контрола и надзор не најдовме.', 'We found no reports to supervisory bodies.']),
  d('statistics', 'zspi10', Z10, ['Статистика за барањата', 'Statistics on requests'], 'missing',
    ['Статистички податоци за работата не најдовме. Текстот на датотеките не е пребаран.', 'We found no statistical data on its work. The text of the files was not searched.']),
  d('list', 'other', Z9, ['Список на информации од јавен карактер', 'List of public-interest information'], 'missing',
    ['Не најдовме листа на информациите што општината ги има.', 'We found no list of the information the municipality holds.'], [finding(9)]),
  d('annual', 'other', Z36, ['Годишен извештај за слободниот пристап до информации', 'Annual report on free access to information'], 'partly',
    ['Најдовме извештаи за 2021 година (објавен во февруари 2022) и за 2022 година (објавен во април 2023). За 2023, 2024 и 2025 година не најдовме.', 'We found reports for 2021 (published in February 2022) and 2022 (published in April 2023). We found none for 2023, 2024 or 2025.'], [page('cat_doc/raportet/', 'Извештаи', 'Reports')]),
  d('opendata', 'psd', P5, ['Отворени податоци', 'Open data'], 'missing',
    ['На сајтот не најдовме отворени податоци, а пребарувањето на националниот портал data.gov.mk за „Чаир“ не дава резултати (22.12.2026).', 'We found no open data on the site, and a search for “Čair” on the national portal data.gov.mk gives no results (22 Dec 2026).']),
  d('update', 'psd', P7, ['Ажурирање на објавените податоци', 'Keeping published data up to date'], 'na',
    ['Не се однесува: не најдовме објавени збирки податоци на општината, ни на сајтот ни на националниот портал (22.12.2026).', 'Does not apply: we found no data sets published by the municipality, on its site or on the national portal (22 Dec 2026).']),
  d('stopnotice', 'psd', P6, ['Известување за престанок на достапност', 'Notice when data stops being available'], 'na',
    ['Не се однесува: не најдовме објавени збирки податоци на општината, ни на сајтот ни на националниот портал (22.12.2026).', 'Does not apply: we found no data sets published by the municipality, on its site or on the national portal (22 Dec 2026).']),
]

export const DUTY_TOPIC: Record<string, import('../../taxonomy').TopicId> = {
  competences: 'rights', contact: 'rights', officials: 'rights', officer: 'rights', whistle: 'rights', staff: 'rights', laws: 'rights', organigram: 'rights',
  bylaws: 'decisions', strategies: 'decisions', programmes: 'decisions', gazette: 'decisions', supervision: 'decisions', statistics: 'decisions',
  budget: 'money', quarterly: 'money', audit: 'money', tariffs: 'money', procurement: 'money',
  services: 'services', howto: 'rights', list: 'rights', annual: 'rights', opendata: 'rights', update: 'rights', stopnotice: 'rights',
}
