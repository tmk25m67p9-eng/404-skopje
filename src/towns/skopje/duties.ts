import type { Duty, T } from '../../town/types'

/**
 * What national law says the municipality must publish, held against what is on its site (18 Dec 2026, pages opened by program; piece 12a). NOT reviewed.
 * `basis` names the law and the article (texts read for this project on 23 Nov 2026, links in src/laws.tsx).
 * "present": a page or file for it is there (a linked file was not always opened: the note says so). "partly": there, but incomplete, old or
 * unreadable. "missing": searched for and not found. "unchecked": not examined. Duties set by the municipality's own Statute are not listed yet.
 */
const Z10: T = { mk: 'Законот за слободен пристап до информации од јавен карактер, чл. 10(1)', en: 'Law on Free Access to Public Information, Art. 10(1)' }
const Z9: T = { mk: 'Законот за слободен пристап до информации од јавен карактер, чл. 9', en: 'Law on Free Access to Public Information, Art. 9' }
const Z36: T = { mk: 'Законот за слободен пристап до информации од јавен карактер, чл. 36(1)', en: 'Law on Free Access to Public Information, Art. 36(1)' }
const P5: T = { mk: 'Законот за користење на податоците од јавниот сектор, чл. 5(1)', en: 'Law on the Use of Public Sector Data, Art. 5(1)' }
const P7: T = { mk: 'Законот за користење на податоците од јавниот сектор, чл. 7', en: 'Law on the Use of Public Sector Data, Art. 7' }
const P6: T = { mk: 'Законот за користење на податоците од јавниот сектор, чл. 6', en: 'Law on the Use of Public Sector Data, Art. 6' }

const finding = (n: number) => ({ label: { mk: `Наод ${n}`, en: `Finding ${n}` }, href: `#/naodi?id=${n}` })
const d = (id: string, group: Duty['group'], basis: T, what: [string, string], status: Duty['status'], note: [string, string], evidence?: Duty['evidence']): Duty =>
  ({ id, group, basis, what: { mk: what[0], en: what[1] }, status, note: { mk: note[0], en: note[1] }, evidence })

export const DUTIES: Duty[] = [
  d("competences", "zspi10", Z10, ["Надлежностите што ги извршува", "The competences it carries out"], "unchecked",
    ["Не е испитано.", "Not examined."]),
  d("contact", "zspi10", Z10, ["Основни податоци за контакт: назив, адреса, телефон, факс, е-пошта, веб-страница", "Basic contact data: name, address, telephone, fax, email, website"], "present",
    ["Страницата „Контакт“ има адреса, телефони, факс и е-пошта за Градоначалникот, Советот и службите.", "The “Contact” page has an address, telephones, fax and e-mail for the Mayor, the Council and the departments."], [{ label: {"mk":"Контакт","en":"Contact"}, href: "https://skopje.gov.mk/mk/kontakt/" }]),
  d("officials", "zspi10", Z10, ["Податоци за функционерот (биографија, контакт)", "Data on the official (biography, contact)"], "present",
    ["Има страница за Градоначалникот и страница за Советот со членовите и службени е-адреси.", "There is a page for the Mayor and a page for the Council with its members and official e-mail addresses."], [{ label: {"mk":"Совет","en":"Council"}, href: "https://skopje.gov.mk/mk/skopje/sovet/" }]),
  d("officer", "zspi10", Z10, ["Контакт на службеното лице за посредување со информации", "Contact of the information officer"], "present",
    ["Страницата „Контакт“ наведува службено лице за информации од јавен карактер и офицер за заштита на лични податоци.", "The “Contact” page names an officer for public-interest information and a data-protection officer."], [{ label: {"mk":"Контакт","en":"Contact"}, href: "https://skopje.gov.mk/mk/kontakt/" }]),
  d("whistle", "zspi10", Z10, ["Податоци за пријавување неправилности", "Data on reporting wrongdoing"], "present",
    ["Страницата „Контакт“ има дел „Заштита на укажувачи“ со овластени лица; содржината не е споредена со правилникот.", "The “Contact” page has a section “Protection of whistleblowers” with authorised persons; its content was not compared with the rules."], [{ label: {"mk":"Контакт","en":"Contact"}, href: "https://skopje.gov.mk/mk/kontakt/" }]),
  d("staff", "zspi10", Z10, ["Список на вработените", "List of staff"], "unchecked",
    ["Не е испитано.", "Not examined."]),
  d("laws", "zspi10", Z10, ["Закони и прописи што ги применува", "Laws and regulations it applies"], "unchecked",
    ["Не е испитано.", "Not examined."]),
  d("bylaws", "zspi10", Z10, ["Одлуки и прописи на општината", "The municipality’s decisions and regulations"], "unchecked",
    ["Не е испитано.", "Not examined."]),
  d("organigram", "zspi10", Z10, ["Организациска структура", "Organisational structure"], "unchecked",
    ["Не е испитано.", "Not examined."]),
  d("strategies", "zspi10", Z10, ["Стратегии и планови", "Strategies and plans"], "unchecked",
    ["Не е испитано.", "Not examined."]),
  d("programmes", "zspi10", Z10, ["Програми", "Programmes"], "unchecked",
    ["Не е испитано.", "Not examined."]),
  d("budget", "zspi10", Z10, ["Буџет и завршна сметка", "Budget and final account"], "partly",
    ["Буџетите и годишните сметки се објавени, но буџетите за 2025 и 2026 и годишната сметка за 2025 се скенирани.", "The budgets and annual accounts are published, but the 2025 and 2026 budgets and the 2025 annual account are scans."], [finding(1), finding(2)]),
  d("quarterly", "zspi10", Z10, ["Квартални извештаи за буџетот", "Quarterly budget reports"], "present",
    ["Извештаите за извршување на буџетот за 2026 (три квартали) и за претходните години се на страницата; третиот има грешен датум во насловот.", "The budget-execution reports for 2026 (three quarters) and earlier years are on the page; the third has a wrong date in its title."], [finding(3)]),
  d("audit", "zspi10", Z10, ["Ревизорски извештаи", "Audit reports"], "unchecked",
    ["Не е испитано.", "Not examined."]),
  d("services", "zspi10", Z10, ["Услуги што ги дава и како се добиваат", "Services it provides and how to get them"], "unchecked",
    ["Не е испитано.", "Not examined."]),
  d("tariffs", "zspi10", Z10, ["Тарифи и такси", "Tariffs and fees"], "unchecked",
    ["Не е испитано.", "Not examined."]),
  d("howto", "zspi10", Z10, ["Како да се поднесе барање, формулари", "How to submit a request, forms"], "partly",
    ["Има дел „Услуги“ во седум групи; поднесувањето и формулари не се испитани.", "There is a “Services” section in seven groups; submitting and forms were not examined."], [{ label: {"mk":"Услуги","en":"Services"}, href: "https://skopje.gov.mk/mk/city-uslugi/" }]),
  d("procurement", "zspi10", Z10, ["Јавни набавки", "Public procurement"], "partly",
    ["Договорите се на националниот портал (318 за Градот); страница на сајтот на Градот не е проверена.", "The contracts are on the national portal (318 for the City); a page on the City’s own site was not checked."], [finding(4)]),
  d("gazette", "zspi10", Z10, ["Службен гласник", "Official gazette"], "present",
    ["Службениот гласник е на посебна адреса (http://) со броеви до 2026 (12 броја).", "The official gazette is at a separate address (http://) with issues up to 2026 (12 numbers)."], [finding(14)]),
  d("supervision", "zspi10", Z10, ["Надзор над работата", "Supervision of its work"], "unchecked",
    ["Не е испитано.", "Not examined."]),
  d("statistics", "zspi10", Z10, ["Статистика за барањата", "Statistics on requests"], "unchecked",
    ["Не е испитано.", "Not examined."]),
  d("list", "other", Z9, ["Список на информации од јавен карактер", "List of public-interest information"], "unchecked",
    ["Не е испитано.", "Not examined."]),
  d("annual", "other", Z36, ["Годишен извештај за слободниот пристап до информации", "Annual report on free access to information"], "unchecked",
    ["Не е испитано.", "Not examined."]),
  d("opendata", "psd", P5, ["Отворени податоци", "Open data"], "unchecked",
    ["Не е испитано.", "Not examined."]),
  d("update", "psd", P7, ["Ажурирање на објавените податоци", "Keeping published data up to date"], "unchecked",
    ["Не е испитано.", "Not examined."]),
  d("stopnotice", "psd", P6, ["Известување за престанок на достапност", "Notice when data stops being available"], "unchecked",
    ["Не е испитано.", "Not examined."]),
]

export const DUTY_TOPIC: Record<string, import('../../taxonomy').TopicId> = {"competences":"rights","contact":"rights","officials":"rights","officer":"rights","whistle":"rights","staff":"rights","laws":"rights","organigram":"rights","bylaws":"decisions","strategies":"decisions","programmes":"decisions","gazette":"decisions","supervision":"decisions","statistics":"decisions","budget":"money","quarterly":"money","audit":"money","tariffs":"money","procurement":"money","services":"services","howto":"rights","list":"rights","annual":"rights","opendata":"rights","update":"rights","stopnotice":"rights"}
