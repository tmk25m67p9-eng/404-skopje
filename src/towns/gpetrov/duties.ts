import type { Duty, T } from '../../town/types'

/**
 * What national law says the municipality must publish, held against what is on its site (18 Dec 2026, pages opened through a polite reader and documents downloaded and counted).
 * `basis` names the law and the article (texts read for this project on 23 Nov 2026, links in src/laws.tsx).
 * "present": a page or file for it is there (a linked file was not always opened: the note says so). "partly": there, but incomplete, old or
 * unreadable. "missing": searched for and not found. "unchecked": not examined. The municipality's own Statute was not read for its duties, so those are not listed.
 * Drafted by an unattended run; NOT reviewed by a person.
 * Duties left "Not checked" were read on 20 Dec 2026 (menu, search and pages, by program; files not opened); NOT reviewed.
 */
const Z10: T = { mk: 'Законот за слободен пристап до информации од јавен карактер, чл. 10(1)', en: 'Law on Free Access to Public Information, Art. 10(1)' }
const Z9: T = { mk: 'Законот за слободен пристап до информации од јавен карактер, чл. 9', en: 'Law on Free Access to Public Information, Art. 9' }
const Z36: T = { mk: 'Законот за слободен пристап до информации од јавен карактер, чл. 36(1)', en: 'Law on Free Access to Public Information, Art. 36(1)' }
const P5: T = { mk: 'Законот за користење на податоците од јавниот сектор, чл. 5(1)', en: 'Law on the Use of Public Sector Data, Art. 5(1)' }
const P6: T = { mk: 'Законот за користење на податоците од јавниот сектор, чл. 6', en: 'Law on the Use of Public Sector Data, Art. 6' }
const P7: T = { mk: 'Законот за користење на податоците од јавниот сектор, чл. 7', en: 'Law on the Use of Public Sector Data, Art. 7' }

const G = 'https://opstinagpetrov.gov.mk'
const page = (slug: string, mk: string, en: string) => ({ label: { mk, en }, href: `${G}/${slug}/` })
const finding = (n: number) => ({ label: { mk: `Наод ${n}`, en: `Finding ${n}` }, href: `#/naodi?id=${n}` })
const d = (id: string, group: Duty['group'], basis: T, what: [string, string], status: Duty['status'], note: [string, string], evidence?: Duty['evidence']): Duty =>
  ({ id, group, basis, what: { mk: what[0], en: what[1] }, status, note: { mk: note[0], en: note[1] }, evidence })

export const DUTIES: Duty[] = [
  d('competences', 'zspi10', Z10, ['Надлежностите што ги извршува', 'The competences it carries out'], 'present',
    ['Страниците „Надлежности на Советот“ и „Градоначалник: надлежности“ ги набројуваат надлежностите.', 'The pages “Competences of the Council” and “Mayor: competences” list the competences.'], [page('sovet-2/nadlezhnosti-na-sovetot', 'Надлежности на Советот', 'Council competences')]),
  d('contact', 'zspi10', Z10, ['Основни податоци за контакт: назив, адреса, телефон, факс, е-пошта, веб-страница', 'Basic contact data: name, address, telephone, fax, email, website'], 'present',
    ['Страницата „Контакт“ ги има адресата, четири телефона, е-поштата и работното време, и формулар за порака.', 'The “Contact” page has the address, four telephones, the email and the opening hours, and a message form.'], [page('contact', 'Контакт', 'Contact')]),
  d('officials', 'zspi10', Z10, ['Податоци за функционерот (биографија, контакт)', 'Data on the official (biography, contact)'], 'partly',
    ['Страницата „Градоначалник“ и контактот на градоначалникот има; страницата „Претседател на Совет“ е празна (наод 20).', 'The “Mayor” page and the mayor’s contact exist; the “Council president” page is empty (finding 20).'], [finding(20)]),
  d('officer', 'zspi10', Z10, ['Контакт на службеното лице за посредување со информации', 'Contact of the information officer'], 'present',
    ['Наведени се две службени лица со телефон и е-пошта.', 'Two officers are listed with telephone and email.']),
  d('whistle', 'zspi10', Z10, ['Контакт на лицето за заштитено внатрешно пријавување', 'Contact of the person for protected internal reporting'], 'present',
    ['Страницата „Заштита на укажувачи“ го наведува овластеното лице, со телефон и е-пошта; не наведува орган надвор од општината (наод 9).', 'The “Protection of whistleblowers” page names the authorised person, with telephone and email; it names no body outside the municipality (finding 9).'], [finding(9)]),
  d('staff', 'zspi10', Z10, ['Список на вработени со позиција, службена е-пошта и телефон', 'A list of staff with position, official email and telephone'], 'present',
    ['Страницата „Контакти на вработени“ нуди една Excel-датотека; датотеката не е отворена.', 'The “Employee contacts” page offers one Excel file; the file was not opened.']),
  d('laws', 'zspi10', Z10, ['Законите од надлежноста на имателот', 'The laws that concern its competence'], 'present',
    ['Страницата „Закони“ под „Профил“ постои; не е отворена до крај.', 'A “Laws” page exists under “Profile”; it was not opened to the end.']),
  d('bylaws', 'zspi10', Z10, ['Прописите што ги донесува: правилници, уредби, програми, решенија', 'The rules it makes: rulebooks, decrees, programmes, decisions'], 'partly',
    ['Службените гласници се објавени, но во пет од 12-те броја за 2026 има страници со латинични кодови, а недостасува бр. 6 (наоди 8 и 30).', 'The gazettes are published, but five of the 12 issues of 2026 have pages stored as Latin codes, and no. 6 is missing (findings 8 and 30).'], [finding(8), finding(30)]),
  d('organigram', 'zspi10', Z10, ['Органограм за внатрешна организација', 'An organisation chart'], 'partly',
    ['Страницата „Организациона структура“ е една слика без текст; не е прочитано колку е актуелна.', 'The “Organisation structure” page is one picture with no text; how current it is was not read.']),
  d('strategies', 'zspi10', Z10, ['Стратешки планови и стратегии', 'Strategic plans and strategies'], 'partly',
    ['Има страници за стратегиите за родова еднаквост 2017-2022 и 2024-2027. Други стратегии во менито не најдовме.', 'There are pages for the gender equality strategies of 2017-2022 and 2024-2027. We found no other strategies in the menu.'], [page('javni-dejnosti/стратегија-за-унапредување-на-родова', 'Стратегија 2024-2027', 'Strategy 2024-2027')]),
  d('programmes', 'zspi10', Z10, ['Годишни планови и програми за работа', 'Annual plans and programmes of work'], 'partly',
    ['Страниците „Програми“ (спорт, култура, еднакви можности, урбанизам) имаат програми за 2021 и 2022; понови на нив нема.', 'The “Programmes” pages (sport, culture, equal opportunities, urban planning) hold programmes for 2021 and 2022; there are no newer ones on them.'], [page('javni-dejnosti/kultura/programi', 'Програми за култура', 'Culture programmes')]),
  d('budget', 'zspi10', Z10, ['Годишен буџет и завршна сметка', 'The annual budget and final account'], 'partly',
    ['Објавени се, но голем дел од страниците се со латинични кодови (наоди 27 и 28).', 'They are published, but a large part of the pages is stored as Latin codes (findings 27 and 28).'], [finding(27), finding(28)]),
  d('quarterly', 'zspi10', Z10, ['Годишни финансиски планови по квартали и програми за реализација на буџетот', 'Annual financial plans by quarter and programmes for carrying out the budget'], 'partly',
    ['Кварталните извештаи запираат на четвртиот квартал 2025 и повеќето страници се со латинични кодови (наоди 6 и 29).', 'The quarterly reports stop at the fourth quarter of 2025 and most pages are stored as Latin codes (findings 6 and 29).'], [finding(6), finding(29)]),
  d('audit', 'zspi10', Z10, ['Ревизорски извештај', 'The audit report'], 'partly',
    ['Страницата „Ревизорски извештаи“ има извештаи за 2014 и 2017; поново нема. Отворен е само одговорот на серверот за еден линк.', 'The “Audit reports” page has reports for 2014 and 2017; nothing newer. Only one link was tried, by the server’s answer.'], [page('finansii/revizorski-izveshtai', 'Ревизорски извештаи', 'Audit reports')]),
  d('services', 'zspi10', Z10, ['Видови услуги: физичка достапност, е-услуги, законски основи, потребни документи, цена', 'Kinds of services: physical access, e-services, legal bases, documents needed, price'], 'partly',
    ['Страницата „Е-услуги“ нуди линкови до пет национални системи, а на сајтот има 51 формулар за печатење.', 'The “E-services” page offers links to five national systems, and the site has 51 forms to print.']),
  d('tariffs', 'zspi10', Z10, ['Тарифници за надоместоци', 'Tariffs for fees'], 'missing',
    ['Прегледани се менито, страниците со барања и е-услуги и пребарувањето: тарифник не најдовме. PDF-документите не се читани.', 'We looked through the menu, the forms and e-services pages and the search: no tariff was found. The PDF documents were not read.']),
  d('howto', 'zspi10', Z10, ['Начин на поднесување барање за информација', 'How to submit a request for information'], 'present',
    ['Постојат страница за барање за пристап до информации и упатство за спроведување на законот.', 'There is a page for a request for access to information and a guide to carrying out the law.']),
  d('procurement', 'zspi10', Z10, ['Целата документација за јавни набавки, концесии и јавно-приватно партнерство', 'All procurement, concession and public-private partnership documentation'], 'partly',
    ['Страниците за планови и договори се рамка од националниот портал, а годишниот план за 2026 е скениран (наод 4).', 'The pages for plans and contracts are a frame of the national portal, and the 2026 annual plan is a scan (finding 4).'], [finding(4)]),
  d('gazette', 'zspi10', Z10, ['Соопштенија, билтени и службени гласила', 'Press releases, bulletins and official gazettes'], 'partly',
    ['Гласниците се објавени, но недостасува бр. 6 од 2026 и 565 страници се со латинични кодови (наоди 8 и 30).', 'The gazettes are published, but no. 6 of 2026 is missing and 565 pages are stored as Latin codes (findings 8 and 30).'], [finding(8), finding(30)]),
  d('supervision', 'zspi10', Z10, ['Извештаи за работа до органите за контрола и надзор', 'Reports of work to the control and supervisory bodies'], 'missing',
    ['Извештаи за кои пишува дека се доставени до надзорен орган не најдовме. Има извештаи за реализација на програми и годишни извештаи за слободен пристап.', 'We found no reports said to be sent to a supervisory body. There are reports on carrying out programmes and annual reports on free access.']),
  d('statistics', 'zspi10', Z10, ['Статистички податоци за работата', 'Statistics on its work'], 'missing',
    ['Прегледани се менито и пребарувањето: статистички податоци за работата не најдовме.', 'We looked through the menu and the search: no statistical data on its work was found.']),
  d('list', 'other', Z9, ['Листа на информации со кои располага, редовно ажурирана', 'A list of the information it holds, kept up to date'], 'partly',
    ['Листата е скенирана, на три страници, што носи 2024 (наод 1).', 'The list is a three-page scan that carries 2024 (finding 1).'], [finding(1)]),
  d('annual', 'other', Z36, ['Годишен извештај за спроведување на законот, доставен до Агенцијата до 31 јануари', 'Annual report on carrying out the law, sent to the Agency by 31 January'], 'partly',
    ['Извештајот за 2025 е една скенирана страница, ставена на сајтот на 3.2.2026 (наод 2).', 'The 2025 report is one scanned page, put on the site on 3 Feb 2026 (finding 2).'], [finding(2)]),
  d('opendata', 'psd', P5, ['Да ги објавува податоците што ги создава, и како необработени податоци во отворен формат', 'To publish the data it creates, also as raw data in an open format'], 'partly',
    ['Посебна страница со отворени податоци не најдовме. На страницата „Буџет“ има три CSV-датотеки: приходи и расходи за 2021 и расходи за 2022. Општината е меѓу организациите на националниот портал data.gov.mk, но таму нема ниту една збирка податоци (проверено на 28.12.2026).', 'No separate open-data page was found. The “Budget” page has three CSV files: revenue and spending for 2021 and spending for 2022. The municipality is among the organisations on the national portal data.gov.mk, but has no dataset there (checked 28 Dec 2026).']),
  d('update', 'psd', P7, ['Податоците да се ажурираат редовно, а страницата да работи', 'The data to be updated regularly and the page to work'], 'unchecked',
    ['Не е проверено. На сајтот има три CSV-датотеки за буџетот за 2021 и 2022, а на националниот портал data.gov.mk нема ниту една збирка на општината (проверено на 28.12.2026).', 'Not checked. The site has three CSV files for the 2021 and 2022 budgets, and the national portal data.gov.mk holds no dataset of the municipality (checked 28 Dec 2026).']),
  d('stopnotice', 'psd', P6, ['Да објави кога престанува да објавува податоци', 'To announce when it stops publishing data'], 'unchecked',
    ['Не е проверено. На сајтот има три CSV-датотеки за буџетот за 2021 и 2022, а на националниот портал data.gov.mk нема ниту една збирка на општината (проверено на 28.12.2026).', 'Not checked. The site has three CSV files for the 2021 and 2022 budgets, and the national portal data.gov.mk holds no dataset of the municipality (checked 28 Dec 2026).']),
]

export const DUTY_TOPIC: Record<string, import('../../taxonomy').TopicId> = {
  competences: 'rights', contact: 'rights', officials: 'rights', officer: 'rights', whistle: 'rights', staff: 'rights', laws: 'rights', organigram: 'rights',
  bylaws: 'decisions', strategies: 'decisions', programmes: 'decisions', gazette: 'decisions', supervision: 'decisions', statistics: 'decisions',
  budget: 'money', quarterly: 'money', audit: 'money', tariffs: 'money', procurement: 'money',
  services: 'services', howto: 'rights', list: 'rights', annual: 'rights', opendata: 'rights', update: 'rights', stopnotice: 'rights',
}
