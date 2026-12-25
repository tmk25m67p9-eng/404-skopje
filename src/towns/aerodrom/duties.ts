import type { Duty, T } from '../../town/types'

/**
 * What national law says the municipality must publish, held against what is on its site (18 Dec 2026, pages read through the site's data interface
 * and, where a list loads more on a click, in a browser). NOT reviewed. `basis` names the law and the article (as read for Karpoš and Centar; not re-read
 * for Aerodrom). "present": a page or file for it is there (a linked file was not always opened: the note says so). "partly": there, but incomplete or
 * unreadable. "missing": searched for and not found. "unchecked": not examined. Duties set by the municipality's own Statute are not listed yet.
 * Duties left "Not checked" were read on 20 Dec 2026 (menu, search and pages, by program; files not opened); NOT reviewed.
 */
const Z10: T = { mk: 'Законот за слободен пристап до информации од јавен карактер, чл. 10(1)', en: 'Law on Free Access to Public Information, Art. 10(1)' }
const Z9: T = { mk: 'Законот за слободен пристап до информации од јавен карактер, чл. 9', en: 'Law on Free Access to Public Information, Art. 9' }
const Z36: T = { mk: 'Законот за слободен пристап до информации од јавен карактер, чл. 36(1)', en: 'Law on Free Access to Public Information, Art. 36(1)' }
const P5: T = { mk: 'Законот за користење на податоците од јавниот сектор, чл. 5(1)', en: 'Law on the Use of Public Sector Data, Art. 5(1)' }
const P7: T = { mk: 'Законот за користење на податоците од јавниот сектор, чл. 7', en: 'Law on the Use of Public Sector Data, Art. 7' }
const P6: T = { mk: 'Законот за користење на податоците од јавниот сектор, чл. 6', en: 'Law on the Use of Public Sector Data, Art. 6' }

const A = 'https://aerodrom.gov.mk'
const page = (path: string, mk: string, en: string) => ({ label: { mk, en }, href: `${A}/${path}` })
const finding = (n: number) => ({ label: { mk: `Наод ${n}`, en: `Finding ${n}` }, href: `#/naodi?id=${n}` })
const d = (id: string, group: Duty['group'], basis: T, what: [string, string], status: Duty['status'], note: [string, string], evidence?: Duty['evidence']): Duty =>
  ({ id, group, basis, what: { mk: what[0], en: what[1] }, status, note: { mk: note[0], en: note[1] }, evidence })

export const DUTIES: Duty[] = [
  d('competences', 'zspi10', Z10, ['Надлежностите што ги извршува', 'The competences it carries out'], 'present',
    ['Има страници „Надлежности на Општината“, на градоначалникот и на Советот.', 'There are pages on the municipality’s, the mayor’s and the Council’s competences.'], [page('%d0%bd%d0%b0%d0%b4%d0%bb%d0%b5%d0%b6%d0%bd%d0%be%d1%81%d1%82-%d0%bd%d0%b0-%d0%be%d0%bf%d1%88%d1%82%d0%b8%d0%bd%d0%b0%d1%82%d0%b0/', 'Надлежности', 'Competences')]),
  d('contact', 'zspi10', Z10, ['Основни податоци за контакт: назив, адреса, телефон, факс, е-пошта, веб-страница', 'Basic contact data: name, address, telephone, fax, email, website'], 'present',
    ['Страниците „Контакт-информации“ и „Контактирајте нѐ“ ги даваат податоците по одделенија; факс не е баран.', 'The “Contact information” and “Contact us” pages give the data by unit; a fax number was not looked for.'], [finding(15)]),
  d('officials', 'zspi10', Z10, ['Податоци за функционерот (биографија, контакт)', 'Data on the official (biography, contact)'], 'present',
    ['Има страници за градоначалникот („Биографија и контакт“), претседателот на Советот и советниците. Нивната содржина не е читана.', 'There are pages for the mayor (“Biography and contact”), the Council’s president and the councillors. Their contents were not read.'], [page('gradonachalnik/', 'Градоначалник', 'Mayor')]),
  d('officer', 'zspi10', Z10, ['Контакт на службеното лице за посредување со информации', 'Contact of the information officer'], 'present',
    ['Страницата „Информации од јавен карактер“ наведува две лица со телефон и е-пошта на општинскиот домен.', 'The “Public information” page names two officers with telephone and email on the municipality’s domain.']),
  d('whistle', 'zspi10', Z10, ['Контакт на лицето за заштитено внатрешно пријавување', 'Contact of the person for protected internal reporting'], 'present',
    ['Страницата „Лице за интегритет“ има телефон, е-пошта и линкови до надворешни канали (ДКСК, МВР, правобранител).', 'The “Integrity officer” page has telephone, email and links to outside channels (anti-corruption commission, police, ombudsman).']),
  d('staff', 'zspi10', Z10, ['Список на вработени со позиција, службена е-пошта и телефон', 'A list of staff with position, official email and telephone'], 'present',
    ['Листата на информации води до табела на вработени (Excel) и до страница со позиции и службени адреси; датотеката не е отворена.', 'The list of information links to a staff table (Excel) and to a page with positions and official addresses; the file was not opened.']),
  d('laws', 'zspi10', Z10, ['Законите од надлежноста на имателот', 'The laws that concern its competence'], 'partly',
    ['Листата води до сајтови на министерства, но „Закон за локалната самоуправа“ и „Закон за слободен пристап“ не отвораат ништо.', 'The list links to ministries’ sites, but “Law on local self-government” and “Law on free access” open nothing.'], [finding(9)]),
  d('bylaws', 'zspi10', Z10, ['Прописите што ги донесува: правилници, уредби, програми, решенија', 'The rules it makes: rulebooks, decrees, programmes, decisions'], 'present',
    ['Службениот гласник има 21 број за 2026; последниот е од 14.12.2026. Најновите се Word-датотеки.', 'The official gazette has 21 issues for 2026; the latest is dated 14 Dec 2026. The newest are Word files.'], [page('municipality-official-gazettes/', 'Службен гласник', 'Official gazette')]),
  d('organigram', 'zspi10', Z10, ['Органограм за внатрешна организација', 'An organisation chart'], 'present',
    ['Органограмот (слика) и списокот на сектори и одделенија се на страницата „Администрација“. Страницата „Структура“ е празна (наод 11).', 'The organisation chart (a picture) and the list of sectors and units are on the “Administration” page. The “Structure” page is empty (finding 11).'], [page('администрација/', 'Администрација', 'Administration'), finding(11)]),
  d('strategies', 'zspi10', Z10, ['Стратешки планови и стратегии', 'Strategic plans and strategies'], 'partly',
    ['Стратегијата за локален економски развој и еколошкиот акциски план 2024-2030 се отвораат (не се прочитани). Листата на информации наведува и стратегии за образование, социјална заштита, култура и млади, без линкови.', 'The local economic development strategy and the environmental action plan 2024-2030 open (not read). The list of information also names strategies for education, social care, culture and youth, with no links.'], [page('листа-на-информации-од-јавен-карактер/', 'Листа на информации', 'List of information')]),
  d('programmes', 'zspi10', Z10, ['Годишни планови и програми за работа', 'Annual plans and work programmes'], 'partly',
    ['„Годишни програми“ на листата не отвора ништо; програми за еднакви можности (2026) се објавени на своја страница.', '“Annual programmes” on the list opens nothing; equal-opportunity programmes (2026) are published on their own page.'], [finding(9)]),
  d('budget', 'zspi10', Z10, ['Годишен буџет и завршна сметка', 'The annual budget and final accounts'], 'partly',
    ['Објавени се, но табелите се со латинични кодови од стар фонт или се скенирани.', 'They are published, but the tables are stored as Latin codes from an old font, or scans.'], [finding(6), finding(2)]),
  d('quarterly', 'zspi10', Z10, ['Годишни финансиски планови по квартали и програми за реализација на буџетот', 'Annual financial plans by quarter and programmes for carrying out the budget'], 'partly',
    ['Образци за првиот и вториот квартал на 2026 се објавени; за третиот не се пронајдени.', 'Forms for the first and second quarters of 2026 are published; none was found for the third.'], [finding(3), finding(1)]),
  d('audit', 'zspi10', Z10, ['Ревизорски извештај', 'The audit report'], 'partly',
    ['Листата води до извештај на Државниот завод за ревизија за 2021 и до извештај од внатрешна ревизија за 2025; поновите извештаи на ДЗР не се проверени.', 'The list links to the State Audit Office’s report for 2021 and to an internal audit report for 2025; newer audit-office reports were not checked.']),
  d('services', 'zspi10', Z10, ['Видови услуги: физичка достапност, е-услуги, законски основи, потребни документи, правна заштита', 'Types of services: physical access, e-services, legal bases, documents needed, legal remedy'], 'partly',
    ['Страницата „е-услуги“ вели „наскоро“; на „Урбанизам“ има постапки и формулари.', 'The “e-services” page says “soon”; the “Urbanism” page has procedures and forms.'], [finding(16)]),
  d('tariffs', 'zspi10', Z10, ['Тарифници за надоместоци', 'Tariffs for fees'], 'present',
    ['Листата има датотека „Административни такси“ (Excel); не е отворена.', 'The list has an “Administrative fees” file (Excel); it was not opened.']),
  d('howto', 'zspi10', Z10, ['Начин на поднесување барање за информација', 'How to submit a request for information'], 'present',
    ['Има закон, образец за барање, образец за жалба и линк до Агенцијата.', 'There is the law, a request form, an appeal form and a link to the Agency.']),
  d('procurement', 'zspi10', Z10, ['Целата документација за јавни набавки, концесии и јавно-приватно партнерство', 'All documentation on public procurement, concessions and public-private partnership'], 'partly',
    ['Листата води до е-набавки и до датотека за договори за јавно-приватно партнерство; сите осум плана за набавки не отвораат ништо.', 'The list links to the procurement portal and to a file of public-private partnership contracts; all eight procurement plans open nothing.'], [finding(9)]),
  d('gazette', 'zspi10', Z10, ['Соопштенија, билтени и службени гласила', 'Press releases, bulletins and official gazettes'], 'present',
    ['Вестите и гласниците се објавуваат редовно; гласникот бр. 20 носи датум 26.11.2026, денот на седницата.', 'News and gazettes are published regularly; gazette no. 20 is dated 26 Nov 2026, the day of the session.']),
  d('supervision', 'zspi10', Z10, ['Извештаи за работа до органите за контрола и надзор', 'Reports on its work to the bodies that control and supervise it'], 'partly',
    ['Во листата на информации, под оваа обврска, насловите на извештаите не водат никаде. На други страници има годишни извештаи за слободен пристап (2021-2025) и на инспекцискиот сектор (2022-2025); не пишува дека вторите се доставени до надзорен орган.', 'In the list of information, under this duty, the report titles lead nowhere. Other pages hold annual reports on free access (2021-2025) and of the inspection sector (2022-2025); nothing says the latter are sent to a supervisory body.'], [page('листа-на-информации-од-јавен-карактер/', 'Листа на информации', 'List of information'), page('инспекција/', 'Инспекција', 'Inspection')]),
  d('statistics', 'zspi10', Z10, ['Статистички податоци за работата', 'Statistical data on its work'], 'present',
    ['Има статистички податоци по пол за 2025 и годишни извештаи на инспекцијата; не се отворени.', 'There are statistics by sex for 2025 and the inspection unit’s annual reports; they were not opened.']),
  d('list', 'other', Z9, ['Листа на информации со кои располага, редовно ажурирана', 'A list of the information it holds, kept up to date'], 'partly',
    ['Листата постои (страницата е изменета 13.11.2026), но 35 од 90 линкови не отвораат ништо и нема датум на ажурирање на страницата.', 'The list exists (the page was changed on 13 Nov 2026), but 35 of 90 links open nothing and the page shows no update date.'], [finding(9)]),
  d('annual', 'other', Z36, ['Годишен извештај за спроведување на законот, доставен до Агенцијата до 31 јануари и објавен на веб-страницата', 'An annual report on applying the law, sent to the Agency by 31 January and published on the website'], 'present',
    ['Страницата „Информации од јавен карактер“ нуди годишни извештаи за 2021 до 2025; датумот на објава и испраќањето до Агенцијата не се проверени.', 'The “Public information” page offers annual reports for 2021 to 2025; the date of publication and filing with the Agency were not checked.']),
  d('opendata', 'psd', P5, ['Да ги објавува податоците што ги создава, и како необработени податоци во отворен формат', 'To publish the data it creates, and as raw data in an open format'], 'partly',
    ['На националниот портал data.gov.mk има 10 збирки на Аеродром (буџети, гласници, набавки, инспекции и друго), ставени во октомври 2026. На сајтот на општината не најдовме страница за отворени податоци ни линк до порталот.', 'The national portal data.gov.mk holds 10 Aerodrom data sets (budgets, gazettes, procurement, inspections and more), added in October 2026. On the municipality’s site we found no open-data page and no link to the portal.'], [page('municipality-documents/', 'Документи', 'Documents')]),
  d('update', 'psd', P7, ['Податоците да се ажурираат редовно, а страницата да работи', 'To keep the data regularly updated and the page working'], 'partly',
    ['На data.gov.mk има 10 збирки, ставени од 19 до 30.10.2026 и оттогаш неменувани. Буџетот за 2026 е таму, но не и неговиот ребаланс што е на сајтот на општината. Датотеките не се отворани.', 'data.gov.mk holds 10 data sets, added from 19 to 30 Oct 2026 and unchanged since. The 2026 budget is there, but not its revision, which is on the municipality’s site. The files were not opened.']),
  d('stopnotice', 'psd', P6, ['Да објави кога престанува да објавува податоци', 'To announce when it stops publishing data'], 'na',
    ['Не се однесува: објавувањето не е запрено. Збирките на Аеродром се ставени на националниот портал data.gov.mk од 19 до 30.10.2026.', 'Does not apply: publishing has not stopped. Aerodrom’s data sets were put on the national portal data.gov.mk from 19 to 30 Oct 2026.']),
]

export const DUTY_TOPIC: Record<string, import('../../taxonomy').TopicId> = {
  competences: 'rights', contact: 'rights', officials: 'rights', officer: 'rights', whistle: 'rights', staff: 'rights', laws: 'rights', organigram: 'rights',
  bylaws: 'decisions', strategies: 'decisions', programmes: 'decisions', gazette: 'decisions', supervision: 'decisions', statistics: 'decisions',
  budget: 'money', quarterly: 'money', audit: 'money', tariffs: 'money', procurement: 'money',
  services: 'services', howto: 'rights', list: 'rights', annual: 'rights', opendata: 'rights', update: 'rights', stopnotice: 'rights',
}
