import type { Duty, T } from '../../town/types'

/**
 * What national law says the municipality must publish, held against what is on its site (pages read on 20 Dec 2026; files not opened). NOT reviewed.
 * `basis` names the law and the article (texts read for this project on 23 Nov 2026, links in src/laws.tsx).
 * "present": a page or file for it is there (a linked file was not opened: the note says so). "partly": there, but incomplete, old or
 * unreadable. "missing": searched for and not found. "unchecked": not examined. Duties set by the municipality's own Statute are not listed yet.
 */
const Z10: T = { mk: "Законот за слободен пристап до информации од јавен карактер, чл. 10(1)", en: "Law on Free Access to Public Information, Art. 10(1)" }
const Z9: T = { mk: "Законот за слободен пристап до информации од јавен карактер, чл. 9", en: "Law on Free Access to Public Information, Art. 9" }
const Z36: T = { mk: "Законот за слободен пристап до информации од јавен карактер, чл. 36(1)", en: "Law on Free Access to Public Information, Art. 36(1)" }
const P5: T = { mk: "Законот за користење на податоците од јавниот сектор, чл. 5(1)", en: "Law on the Use of Public Sector Data, Art. 5(1)" }
const P7: T = { mk: "Законот за користење на податоците од јавниот сектор, чл. 7", en: "Law on the Use of Public Sector Data, Art. 7" }
const P6: T = { mk: "Законот за користење на податоците од јавниот сектор, чл. 6", en: "Law on the Use of Public Sector Data, Art. 6" }

const page = (href: string, mk: string, en: string) => ({ label: { mk, en }, href })
const d = (id: string, group: Duty['group'], basis: T, what: [string, string], status: Duty['status'], note: [string, string], evidence?: Duty['evidence']): Duty =>
  ({ id, group, basis, what: { mk: what[0], en: what[1] }, status, note: { mk: note[0], en: note[1] }, evidence })

export const DUTIES: Duty[] = [
  d('competences', 'zspi10', Z10, ["Надлежностите што ги извршува", "The competences it carries out"], 'present',
    ["Менито има страница „Надлежности“ на Советот; нејзината содржина не е споредена со законот.", "The menu has a Council “Competences” page; its content was not compared with the law."], [page('https://opstinakiselavoda.gov.mk/%d0%bd%d0%b0%d0%b4%d0%bb%d0%b5%d0%b6%d0%bd%d0%be%d1%81%d1%82%d0%b8-2/', "Надлежности", "Competences")]),
  d('contact', 'zspi10', Z10, ["Основни податоци за контакт: назив, адреса, телефон, факс, е-пошта, веб-страница", "Basic contact data: name, address, telephone, fax, email, website"], 'present',
    ["Страницата „Контакти“ има адреса, телефон, факс и е-пошта, и контакти по сектори.", "The “Contact” page has an address, telephone, fax and e-mail, and contacts by department."], [page('https://opstinakiselavoda.gov.mk/%d0%ba%d0%be%d0%bd%d1%82%d0%b0%d0%ba%d1%82%d0%b8/', "Контакт", "Contact")]),
  d('officials', 'zspi10', Z10, ["Податоци за функционерот (биографија, контакт)", "Data on the official (biography, contact)"], 'present',
    ["Има страница за градоначалникот и страница со советниците; контактот на градоначалникот е на страницата „Контакти“.", "There is a page for the mayor and a page with the councillors; the mayor’s contact is on the “Contact” page."], [page('https://opstinakiselavoda.gov.mk/gradonacalnik/', "Градоначалник", "Mayor"), page('https://opstinakiselavoda.gov.mk/kategorija-sovet/sovetnici/', "Советници", "Councillors")]),
  d('officer', 'zspi10', Z10, ["Контакт на службеното лице за посредување со информации", "Contact of the information officer"], 'present',
    ["Страницата „Лица за посредување со информации од јавен карактер“ наведува четири службени лица со е-пошта и телефон, и образец за барање и за жалба (Word датотеки). Образецот не е отворен.", "The page “Persons mediating information of a public character” names four officers with e-mail and telephone, and a request form and an appeal form (Word files). The forms were not opened."], [page('https://opstinakiselavoda.gov.mk/%d0%bb%d0%b8%d1%86%d0%b0-%d0%b7%d0%b0-%d0%bf%d0%be%d1%81%d1%80%d0%b5%d0%b4%d1%83%d0%b2%d0%b0%d1%9a%d0%b5-%d1%81%d0%be-%d0%b8%d0%bd%d1%84%d0%be%d1%80%d0%bc%d0%b0%d1%86%d0%b8%d0%b8-%d0%be%d0%b4-%d1%98/', "Лица за посредување", "Information officers")]),
  d('whistle', 'zspi10', Z10, ["Податоци за пријавување неправилности", "Data on reporting wrongdoing"], 'unchecked',
    ["Страницата со листа на информации го наведува ова како точка; контактот не е побаран на сајтот.", "The information-list page names this as an item; the contact was not looked for on the site."], [page('https://opstinakiselavoda.gov.mk/%d0%bb%d0%b8%d1%86%d0%b0-%d0%bd%d0%b0-%d0%b8%d0%bd%d1%84%d0%be%d1%80%d0%bc%d0%b0%d1%86%d0%b8%d0%b8-%d0%be%d0%b4-%d1%98%d0%b0%d0%b2%d0%b5%d0%bd-%d0%ba%d0%b0%d1%80%d0%b0%d0%ba%d1%82%d0%b5%d1%80/', "Листа на информации", "Information list")]),
  d('staff', 'zspi10', Z10, ["Список на вработените", "List of staff"], 'unchecked',
    ["Менито има страница „Сектори“; не е отворена. Страницата „Контакти“ ги наведува раководителите на секторите.", "The menu has a “Departments” page; it was not opened. The “Contact” page names the department heads."], [page('https://opstinakiselavoda.gov.mk/%d0%ba%d0%be%d0%bd%d1%82%d0%b0%d0%ba%d1%82%d0%b8/', "Контакт", "Contact")]),
  d('laws', 'zspi10', Z10, ["Закони и прописи што ги применува", "Laws and regulations it applies"], 'unchecked',
    ["Не е барано.", "Not looked for."]),
  d('bylaws', 'zspi10', Z10, ["Одлуки и прописи на општината", "The municipality’s decisions and regulations"], 'present',
    ["Страницата „Прописи“ има Статут (пречистен текст од декември 2019, со линкови до измените), службени гласници, правилници, колективен договор за 2022, 2023 и 2025 и етички кодекси.", "The “Regulations” page has the Statute (consolidated text of December 2019, with links to the amendments), official gazettes, rules, the collective agreement for 2022, 2023 and 2025 and codes of ethics."], [page('https://opstinakiselavoda.gov.mk/dokumentacija/', "Прописи", "Regulations"), page('https://opstinakiselavoda.gov.mk/%d1%81%d1%82%d0%b0%d1%82%d1%83%d1%82/', "Статут", "Statute")]),
  d('organigram', 'zspi10', Z10, ["Организациска структура", "Organisational structure"], 'unchecked',
    ["Страницата „Сектори“ во менито не е отворена.", "The “Departments” page in the menu was not opened."]),
  d('strategies', 'zspi10', Z10, ["Стратегии и планови", "Strategies and plans"], 'unchecked',
    ["Менито има страница „Стратегии“; не е отворена.", "The menu has a “Strategies” page; it was not opened."]),
  d('programmes', 'zspi10', Z10, ["Програми", "Programmes"], 'partly',
    ["Страницата „Буџетски програми“ има 13 програми, сите за 2024 (наод 9).", "The “Budget programmes” page has 13 programmes, all for 2024 (finding 9)."], [page('https://opstinakiselavoda.gov.mk/budzetski-programi/', "Буџетски програми", "Budget programmes")]),
  d('budget', 'zspi10', Z10, ["Буџет и завршна сметка", "Budget and final account"], 'present',
    ["Страницата „Буџети“ има буџети за 2022 до 2026 со ребаланси, а „Завршни сметки“ има завршни сметки за 2015 до 2025. Девет датотеки се преземени на 21.12.2026: буџетите и завршната сметка се зачувани како латинични кодови, па не се пребаруваат на кирилица (само 1 од 39 страници на буџетот за 2026).", "The “Budgets” page has budgets for 2022 to 2026 with revisions, and “Final accounts” has final accounts for 2015 to 2025. Nine files were downloaded on 21 Dec 2026: the budgets and the final account are stored as Latin codes, so a Cyrillic search finds nothing (only 1 of 39 pages of the 2026 budget)."], [page('https://opstinakiselavoda.gov.mk/%d0%b1%d1%83%d1%9f%d0%b5%d1%82%d0%b8/', "Буџети", "Budgets"), page('https://opstinakiselavoda.gov.mk/%d0%b7%d0%b0%d0%b2%d1%80%d1%88%d0%bd%d0%b8-%d1%81%d0%bc%d0%b5%d1%82%d0%ba%d0%b8/', "Завршни сметки", "Final accounts")]),
  d('quarterly', 'zspi10', Z10, ["Квартални буџетски извештаи", "Quarterly budget reports"], 'present',
    ["Страницата „Квартални извештаи“ има извештаи од 2021 до вториот квартал од 2026. Првите два квартала од 2026 се качени на 24.9.2026 (заглавие на датотеката).", "The “Quarterly reports” page has reports from 2021 up to the second quarter of 2026. The first two quarters of 2026 were uploaded on 24 Sep 2026 (the file header)."], [page('https://opstinakiselavoda.gov.mk/%d0%ba%d0%b2%d0%b0%d1%80%d1%82%d0%b0%d0%bb%d0%bd%d0%b8-%d0%b8%d0%b7%d0%b2%d0%b5%d1%88%d1%82%d0%b0%d1%98%d0%b8/', "Квартални извештаи", "Quarterly reports")]),
  d('audit', 'zspi10', Z10, ["Ревизорски извештаи", "Audit reports"], 'unchecked',
    ["Менито има страница „Ревизија“; не е отворена.", "The menu has an “Audit” page; it was not opened."]),
  d('services', 'zspi10', Z10, ["Услуги што ги дава и како се добиваат", "Services it provides and how to get them"], 'unchecked',
    ["Менито води до е-сервиси на друга адреса (euslugi.opstinakiselavoda.gov.mk) и до е-извод од план; не се отворени.", "The menu leads to e-services at another address (euslugi.opstinakiselavoda.gov.mk) and to an extract from the plan; they were not opened."]),
  d('tariffs', 'zspi10', Z10, ["Тарифници и надоместоци", "Tariffs and fees"], 'unchecked',
    ["Не е барано.", "Not looked for."]),
  d('howto', 'zspi10', Z10, ["Како се поднесува барање, формулари", "How to submit a request, forms"], 'present',
    ["Страницата „Формулари“ има 49 PDF линкови до формулари (дел од нив до старата адреса) (градба, урбанизам, комунални работи, увид во списи), и страница „Пријавете проблем“ со формулар. Формуларите не се отворени; не е проверено колку чини, колку трае и каде се поднесува.", "The “Forms” page has 49 PDF links to forms (some of them to the old address) (building, planning, communal work, access to files), and a “Report a problem” page with a form. The forms were not opened; cost, time and where to submit were not checked."], [page('https://opstinakiselavoda.gov.mk/%d1%84%d0%be%d1%80%d0%bc%d1%83%d0%bb%d0%b0%d1%80%d0%b8-%d0%b8-%d0%b6%d0%b8%d1%80%d0%be-%d1%81%d0%bc%d0%b5%d1%82%d0%ba%d0%b8/', "Формулари", "Forms")]),
  d('procurement', 'zspi10', Z10, ["Јавни набавки", "Public procurement"], 'partly',
    ["Страницата „Јавни набавки“ има четири копчиња што водат до списоците на националниот портал (наод 4); на самата страница нема план ниту договори.", "The “Public procurement” page has four buttons that lead to the national portal’s lists (finding 4); the page itself holds no plan and no contracts."], [page('https://opstinakiselavoda.gov.mk/javni-nabavki/', "Јавни набавки", "Public procurement")]),
  d('gazette', 'zspi10', Z10, ['Службен гласник', 'Official gazette'], 'present',
    ["Страницата има гласници за 2024 (15), 2025 (20) и 2026 (10, до бр. 10). Бр. 3 од 2024 води до датотека на Google Drive, не на сајтот. Датотеките за бр. 19 и 20 од 2025 и за сите десет броја од 2026 се во папката за декември 2026; кај бр. 1 и бр. 10 од 2026 заглавието дава 3.12.2026. Кога секој број првпат бил достапен не се знае; гласниците бр. 1 и бр. 10 се прочитани на 21.12.2026 (датирани 22.1. и 21.9.2026).", "The page has gazettes for 2024 (15), 2025 (20) and 2026 (10, up to no. 10). No. 3 of 2024 leads to a file on Google Drive, not on the site. The files for nos. 19 and 20 of 2025 and for all ten numbers of 2026 are in the folder for December 2026; for nos. 1 and 10 of 2026 the header gives 3 Dec 2026. When each number first became available is not known; gazettes 1 and 10 were read on 21 Dec 2026 (dated 22 Jan and 21 Sep 2026)."], [page('https://opstinakiselavoda.gov.mk/%d0%b0%d0%ba%d1%82%d1%83%d0%b5%d0%bb%d0%bd%d0%b8-%d1%81%d0%bb%d1%83%d0%b6%d0%b1%d0%b5%d0%bd%d0%b8-%d0%b3%d0%bb%d0%b0%d1%81%d0%bd%d0%b8%d1%86%d0%b8/', 'Службени гласници', 'Official gazettes')]),
  d('supervision', 'zspi10', Z10, ["Надзор над работата", "Supervision of its work"], 'unchecked',
    ["Не е барано.", "Not looked for."]),
  d('statistics', 'zspi10', Z10, ["Статистика за барањата", "Statistics on requests"], 'unchecked',
    ["Не е барано; годишните извештаи за пристап до информации се на страницата за листа на информации (види подолу).", "Not looked for; the annual reports on access to information are on the information-list page (see below)."]),
  d('list', 'other', Z9, ["Листа на информации од јавен карактер", "List of public-interest information"], 'present',
    ["Страницата „Листа на информации од јавен карактер“ ја наведува листата со 20 точки; линковите под точките не се отворени.", "The page “List of information of a public character” gives the list of 20 items; the links under the items were not opened."], [page('https://opstinakiselavoda.gov.mk/%d0%bb%d0%b8%d1%86%d0%b0-%d0%bd%d0%b0-%d0%b8%d0%bd%d1%84%d0%be%d1%80%d0%bc%d0%b0%d1%86%d0%b8%d0%b8-%d0%be%d0%b4-%d1%98%d0%b0%d0%b2%d0%b5%d0%bd-%d0%ba%d0%b0%d1%80%d0%b0%d0%ba%d1%82%d0%b5%d1%80/', "Листа на информации", "Information list")]),
  d('annual', 'other', Z36, ["Годишен извештај за слободен пристап до информации", "Annual report on free access to information"], 'present',
    ["На истата страница се наведени годишни извештаи за 2023, 2024 и 2025. Не се отворени.", "The same page lists annual reports for 2023, 2024 and 2025. They were not opened."], [page('https://opstinakiselavoda.gov.mk/%d0%bb%d0%b8%d1%86%d0%b0-%d0%bd%d0%b0-%d0%b8%d0%bd%d1%84%d0%be%d1%80%d0%bc%d0%b0%d1%86%d0%b8%d0%b8-%d0%be%d0%b4-%d1%98%d0%b0%d0%b2%d0%b5%d0%bd-%d0%ba%d0%b0%d1%80%d0%b0%d0%ba%d1%82%d0%b5%d1%80/', "Листа на информации", "Information list")]),
  d('opendata', 'psd', P5, ["Отворени податоци", "Open data"], 'unchecked',
    ["Не е барано.", "Not looked for."]),
  d('update', 'psd', P7, ["Одржување на објавените податоци", "Keeping published data up to date"], 'na',
    ["Не се применува додека нема објавени отворени податоци.", "Does not apply until open data is published."]),
  d('stopnotice', 'psd', P6, ["Известување кога податоците престануваат да се објавуваат", "Notice when data stops being available"], 'na',
    ["Не се применува додека нема објавени отворени податоци.", "Does not apply until open data is published."]),
]

export const DUTY_TOPIC: Record<string, import('../../taxonomy').TopicId> = {
  competences: 'rights', contact: 'rights', officials: 'rights', officer: 'rights', whistle: 'rights', staff: 'rights', laws: 'rights', bylaws: 'decisions', organigram: 'rights', strategies: 'decisions', programmes: 'decisions', budget: 'money', quarterly: 'money', audit: 'money', services: 'services', tariffs: 'money', howto: 'rights', procurement: 'money', gazette: 'decisions', supervision: 'decisions', statistics: 'decisions', list: 'rights', annual: 'rights', opendata: 'rights', update: 'rights', stopnotice: 'rights',
}
