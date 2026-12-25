import type { Duty, T } from '../../town/types'

/**
 * What national law says the municipality must publish, held against what is on its site (18 Dec 2026, pages opened by an unattended run).
 * `basis` names the law and the article (texts as read for Karpoš, links in src/laws.tsx). "present": a page or file for it is there (a linked file
 * was not always opened: the note says so). "partly": there, but incomplete, old or unreadable. "missing": searched for and not found.
 * "unchecked": not examined. DRAFTED, not reviewed by a person.
 */
const Z10: T = { mk: 'Законот за слободен пристап до информации од јавен карактер, чл. 10(1)', en: 'Law on Free Access to Public Information, Art. 10(1)' }
const Z9: T = { mk: 'Законот за слободен пристап до информации од јавен карактер, чл. 9', en: 'Law on Free Access to Public Information, Art. 9' }
const Z36: T = { mk: 'Законот за слободен пристап до информации од јавен карактер, чл. 36(1)', en: 'Law on Free Access to Public Information, Art. 36(1)' }
const P5: T = { mk: 'Законот за користење на податоците од јавниот сектор, чл. 5(1)', en: 'Law on the Use of Public Sector Data, Art. 5(1)' }
const P7: T = { mk: 'Законот за користење на податоците од јавниот сектор, чл. 7', en: 'Law on the Use of Public Sector Data, Art. 7' }
const P6: T = { mk: 'Законот за користење на податоците од јавниот сектор, чл. 6', en: 'Law on the Use of Public Sector Data, Art. 6' }

const d = (id: string, group: Duty['group'], basis: T, what: [string, string], status: Duty['status'], note: [string, string], evidence?: Duty['evidence']): Duty =>
  ({ id, group, basis, what: { mk: what[0], en: what[1] }, status, note: { mk: note[0], en: note[1] }, evidence })
const pg = (href: string, mk: string, en: string) => ({ label: { mk, en }, href })

export const DUTIES: Duty[] = [
  d("competences", "zspi10", Z10, ["Надлежностите што ги извршува", "The competences it carries out"], "present",
    ["Страницата „Надлежности“ на градоначалникот ги набројува неговите надлежности; страницата „Надлежности на советот“ не е отворена.", "The mayor’s “Competences” page lists his competences; the “Council competences” page was not opened."], [pg("https://gazibaba.gov.mk/nadlezhnosti/", "Надлежности", "Competences")]),
  d("contact", "zspi10", Z10, ["Основни податоци за контакт: назив, адреса, телефон, факс, е-пошта, веб-страница", "Basic contact data: name, address, telephone, fax, email, website"], "present",
    ["Страницата „Контакт“ ги има адресата, телефонот, е-поштата и работното и приемното време; формуларот на неа не е испробан.", "The Contact page has the address, telephone, e-mail and working and reception hours; its form was not tried."], [pg("https://gazibaba.gov.mk/kontakt/", "Контакт", "Contact")]),
  d("officials", "zspi10", Z10, ["Податоци за функционерот (биографија, контакт)", "Data on the official (biography, contact)"], "present",
    ["Постојат страници за биографија на градоначалникот и на претседателот на советот и список на советниците (датотека од ноември 2026); списокот не е отворен.", "There are pages with the biographies of the mayor and the council president and a list of councillors (a file of November 2026); the list was not opened."], [pg("https://gazibaba.gov.mk/pretsedatel-na-sovet/", "Претседател на совет", "Council president")]),
  d("officer", "zspi10", Z10, ["Контакт на службеното лице за посредување со информации", "Contact of the information officer"], "present",
    ["Две службени лица за информации се наведени со адреса, е-пошта и телефони.", "Two information officers are listed with address, e-mail and telephones."], [pg("https://gazibaba.gov.mk/sloboden-pristap-do-informacii/", "Информации од јавен карактер", "Public information")]),
  d("whistle", "zspi10", Z10, ["Контакт на лицето за заштитено внатрешно пријавување", "Contact of the person for protected internal reporting"], "present",
    ["Страницата „Интегритет и антикорупција“ наведува лице за заштитено внатрешно пријавување и правилник; датотеките не се отворени.", "The “Integrity and anti-corruption” page names a person for protected internal reporting and a rulebook; the files were not opened."], [pg("https://gazibaba.gov.mk/integritet-i-antikorupcija/", "Интегритет и антикорупција", "Integrity and anti-corruption")]),
  d("staff", "zspi10", Z10, ["Список на вработени со позиција, службена е-пошта и телефон", "A list of staff with position, official email and telephone"], "partly",
    ["Списокот на вработени е датотека од август 2025; дали ја има позицијата, службената е-пошта и телефонот не е проверено.", "The staff list is a file of August 2025; whether it has position, official e-mail and telephone was not checked."]),
  d("laws", "zspi10", Z10, ["Законите од надлежноста на имателот", "The laws that concern its competence"], "present",
    ["Страницата за регулатива нуди список на закони од надлежноста на општината (март 2026); датотеката не е отворена.", "The regulations page offers a list of laws within the municipality’s competence (March 2026); the file was not opened."]),
  d("bylaws", "zspi10", Z10, ["Прописите што ги донесува: правилници, уредби, програми, решенија", "The rules it makes: rulebooks, decrees, programmes, decisions"], "present",
    ["Службениот гласник е објавен (за 2026 броевите 1 до 15); содржината не е читана.", "The Official Gazette is published (issues 1 to 15 for 2026); its contents were not read."], [pg("https://gazibaba.gov.mk/sluzhben-glasnik/", "Службен гласник", "Official Gazette")]),
  d("organigram", "zspi10", Z10, ["Органограм за внатрешна организација", "An organisation chart"], "missing",
    ["Страницата „Органограм“ е празна (наод 3).", "The “Organogram” page is empty (finding 3)."], [pg("https://gazibaba.gov.mk/organogram/", "Органограм", "Organogram")]),
  d("strategies", "zspi10", Z10, ["Стратешки планови и стратегии", "Strategic plans and strategies"], "present",
    ["Страницата „Стратешки документи“ нуди Интегриран локален развоен план 2024-2027; стратегиите 2020-2025 се наведени како такви.", "The “Strategic documents” page offers the Integrated Local Development Plan 2024-2027; the strategies 2020-2025 are listed as such."], [pg("https://gazibaba.gov.mk/strateshki-dokumenti/", "Стратешки документи", "Strategic documents")]),
  d("programmes", "zspi10", Z10, ["Годишни планови и програми за работа", "Annual plans and work programmes"], "partly",
    ["Има програми по сектори; програмата поврзана во менито за транспарентност е од 2024.", "There are programmes by sector; the programme linked in the transparency menu is from 2024."]),
  d("budget", "zspi10", Z10, ["Годишен буџет и завршна сметка", "The annual budget and final accounts"], "partly",
    ["Објавени се, на друг сајт на општината, но табелите на буџетот за 2026 се главно со латинични кодови (наод 15).", "They are published, on another site of the municipality, but the 2026 budget’s tables are mostly stored as Latin codes (finding 15)."], [pg("https://business.gazibaba.gov.mk/mk/finansii-i-budget/budzet-na-ogb/228-budzet-2026", "Буџет 2026", "Budget 2026")]),
  d("quarterly", "zspi10", Z10, ["Годишни финансиски планови по квартали и програми за реализација на буџетот", "Annual financial plans by quarter and programmes for carrying out the budget"], "partly",
    ["Првиот и вториот квартален извештај за 2026 се на страницата; третиот не (наод 17).", "The first and second quarterly reports for 2026 are on the page; the third is not (finding 17)."], [pg("https://business.gazibaba.gov.mk/mk/finansii-i-budget/budzet-na-ogb/228-budzet-2026", "Буџет 2026", "Budget 2026")]),
  d("audit", "zspi10", Z10, ["Ревизорски извештај", "The audit report"], "unchecked",
    ["Не е проверено.", "Not checked."]),
  d("services", "zspi10", Z10, ["Видови услуги: физичка достапност, е-услуги, законски основи, потребни документи, правна заштита", "Types of services: physical access, e-services, legal bases, documents needed, legal remedy"], "unchecked",
    ["Не е проверено.", "Not checked."]),
  d("tariffs", "zspi10", Z10, ["Тарифници за надоместоци", "Tariffs for fees"], "partly",
    ["Страницата „Даноци и такси“ нуди датотека со 2015 во името и одлуки за данок на имот; тековните тарифи не се споредени.", "The “Taxes and fees” page offers a file with 2015 in its name and property-tax decisions; the current tariffs were not compared."], [pg("https://gazibaba.gov.mk/danoci/", "Даноци и такси", "Taxes and fees")]),
  d("howto", "zspi10", Z10, ["Начин на поднесување барање за информација", "How to submit a request for information"], "present",
    ["Страницата за информации од јавен карактер нуди два образеца (барање и жалба) и процедура.", "The public-information page offers two forms (request and appeal) and a procedure."], [pg("https://gazibaba.gov.mk/sloboden-pristap-do-informacii/", "Информации од јавен карактер", "Public information")]),
  d("procurement", "zspi10", Z10, ["Целата документација за јавни набавки, концесии и јавно-приватно партнерство", "All documentation on public procurement, concessions and public-private partnership"], "partly",
    ["Страницата нуди годишни планови за 2023 и 2024; договори нема (наод 18).", "The page offers annual plans for 2023 and 2024; no contracts (finding 18)."], [pg("https://gazibaba.gov.mk/javni-nabavki/", "Јавни набавки", "Public procurement")]),
  d("gazette", "zspi10", Z10, ["Соопштенија, билтени и службени гласила", "Press releases, bulletins and official gazettes"], "present",
    ["Службениот гласник, вестите и „Општински весник“ (до број 29) се објавени.", "The Official Gazette, the news and the “Municipal newspaper” (up to issue 29) are published."], [pg("https://gazibaba.gov.mk/sluzhben-glasnik/", "Службен гласник", "Official Gazette")]),
  d("supervision", "zspi10", Z10, ["Извештаи за работа до органите за контрола и надзор", "Reports on its work to the bodies that control and supervise it"], "unchecked",
    ["Не е проверено.", "Not checked."]),
  d("statistics", "zspi10", Z10, ["Статистички податоци за работата", "Statistical data on its work"], "unchecked",
    ["Страницата „Гази Баба низ бројки“ постои; не е отворена.", "The “Gazi Baba in numbers” page exists; it was not opened."]),
  d("list", "other", Z9, ["Листа на информации со кои располага, редовно ажурирана", "A list of the information it holds, kept up to date"], "partly",
    ["Листата е усвоена на 27.2.2014 (наод 20).", "The list was adopted on 27 Feb 2014 (finding 20)."], [pg("https://gazibaba.gov.mk/wp-content/uploads/2023/04/lista_informacii_od_javen_karakter.pdf", "Листа", "List")]),
  d("annual", "other", Z36, ["Годишен извештај за спроведување на законот, доставен до Агенцијата до 31 јануари и објавен на веб-страницата", "An annual report on applying the law, sent to the Agency by 31 January and published on the website"], "partly",
    ["Извештаите за 2022 до 2025 се на страницата, сите како скенирани документи без текст (наод 21).", "The reports for 2022 to 2025 are on the page, all as scans without text (finding 21)."], [pg("https://gazibaba.gov.mk/sloboden-pristap-do-informacii/", "Информации од јавен карактер", "Public information")]),
  d("opendata", "psd", P5, ["Да ги објавува податоците што ги создава, и како необработени податоци во отворен формат", "To publish the data it creates, and as raw data in an open format"], "present",
    ["Страницата „Отворени податоци“ има контакт-лице, процедури и 56 датотеки; форматот и ажурноста не се проверени.", "The “Open data” page has a contact person, procedures and 56 files; format and currency were not checked."], [pg("https://gazibaba.gov.mk/kontakt-lice-za-otvoreni-podatoci/", "Отворени податоци", "Open data")]),
  d("update", "psd", P7, ["Податоците да се ажурираат редовно, а страницата да работи", "To keep the data regularly updated and the page working"], "unchecked",
    ["Не е проверено.", "Not checked."]),
  d("stopnotice", "psd", P6, ["Да објави кога престанува да објавува податоци", "To announce when it stops publishing data"], "unchecked",
    ["Не е проверено.", "Not checked."]),
]

export const DUTY_TOPIC: Record<string, import('../../taxonomy').TopicId> = {
  competences: 'rights', contact: 'rights', officials: 'rights', officer: 'rights', whistle: 'rights', staff: 'rights', laws: 'rights', organigram: 'rights',
  bylaws: 'decisions', strategies: 'decisions', programmes: 'decisions', gazette: 'decisions', supervision: 'decisions', statistics: 'decisions',
  budget: 'money', quarterly: 'money', audit: 'money', tariffs: 'money', procurement: 'money',
  services: 'services', howto: 'rights', list: 'rights', annual: 'rights', opendata: 'rights', update: 'rights', stopnotice: 'rights',
}
