import type { SchoolDuty, SchoolStatus, T } from '../../town/types'

/**
 * What the law says a school must publish, held against what the home pages of Kisela Voda's eight primary schools and two kindergartens show (read 20 Dec 2026).
 * The list of schools and their addresses is the municipality's page “Основни училишта” and its menu of kindergartens. ONLY the home page of each site was read
 * (one request each, robots.txt obeyed): “unchecked” therefore means a link for the duty was not found among the home page's links, NOT that it is missing;
 * “missing” is not used, because no school's site was looked through. “Present” means a link is there; its file or page was not opened. Files were not downloaded.
 * Two sites did not open (Krume Kepeski answered HTTP 500; Kuzman Šapkarev's address was not found). No names are copied.
 * NOT reviewed. The laws and articles are those read for Karpoš on 29 and 30 Nov 2026; a kindergarten is not covered by the primary-education articles.
 */
export type SchoolId =
  | 'oou-krume-kepeski'
  | 'oou-kiril-pejcinovik'
  | 'oou-nevena-georgieva-dunja'
  | 'oou-partenija-zografski'
  | 'oou-kuzman-josifovski-pitu'
  | 'oou-rajko-zhinzifov'
  | 'oou-kuzman-shapkarev'
  | 'oou-sv-kliment-ohridski'
  | 'kg-8-mart'
  | 'kg-veseli-cvetovi'
type Cell = SchoolDuty['cells'][string]

const Z10: T = { mk: 'Законот за слободен пристап до информации од јавен карактер, чл. 10(1)', en: 'Law on Free Access to Public Information, Art. 10(1)' }
const Z9: T = { mk: 'Законот за слободен пристап до информации од јавен карактер, чл. 9', en: 'Law on Free Access to Public Information, Art. 9' }
const ZU: T = { mk: 'Законот за заштита на укажувачи, чл. 4', en: 'Law on the Protection of Whistleblowers, Art. 4' }
const O33: T = { mk: 'Законот за основното образование, чл. 33(1)', en: 'Law on Primary Education, Art. 33(1)' }
const O130: T = { mk: 'Законот за основното образование, чл. 130(1)', en: 'Law on Primary Education, Art. 130(1)' }

const c = (s: SchoolStatus, mk: string, en: string): Cell => ({ s, note: { mk, en } })

export const SCHOOL_DUTIES: (SchoolDuty & { cells: Record<SchoolId, Cell> })[] = [
  { id: "site", basis: Z10, short: { mk: "Веб-страница", en: "Website" }, what: { mk: "Основни податоци за контакт, вклучително веб-страница", en: "Basic contact data, including a website" }, cells: {
    "oou-krume-kepeski": c("unchecked", "Сајтот не одговори (HTTP 500 на барањето од 20.12.2026); ништо не е прочитано.", "The site did not answer (HTTP 500 to the request of 20 Dec 2026); nothing was read."),
    "oou-kiril-pejcinovik": c("present", "Веб-страница што ја наведува општината се отвора (20.12.2026).", "The website the municipality lists opens (20 Dec 2026)."),
    "oou-nevena-georgieva-dunja": c("partly", "Веб-страницата се отвора само преку http (адресата на општината е http), без безбедна врска.", "The website opens only over http (the municipality’s address is http), with no secure connection."),
    "oou-partenija-zografski": c("present", "Веб-страница што ја наведува општината се отвора (20.12.2026).", "The website the municipality lists opens (20 Dec 2026)."),
    "oou-kuzman-josifovski-pitu": c("present", "Веб-страница што ја наведува општината се отвора (20.12.2026).", "The website the municipality lists opens (20 Dec 2026)."),
    "oou-rajko-zhinzifov": c("present", "Веб-страница на Google Sites; се отвора (20.12.2026).", "A Google Sites page; it opens (20 Dec 2026)."),
    "oou-kuzman-shapkarev": c("unchecked", "Адресата што ја наведува општината не се отвора (доменот не е пронајден на 20.12.2026); ништо не е прочитано.", "The address the municipality gives does not open (the domain was not found on 20 Dec 2026); nothing was read."),
    "oou-sv-kliment-ohridski": c("present", "Веб-страница што ја наведува општината се отвора (20.12.2026).", "The website the municipality lists opens (20 Dec 2026)."),
    "kg-8-mart": c("present", "Веб-страница што ја наведува општината се отвора (20.12.2026).", "The website the municipality lists opens (20 Dec 2026)."),
    "kg-veseli-cvetovi": c("present", "Веб-страница што ја наведува општината се отвора (20.12.2026).", "The website the municipality lists opens (20 Dec 2026).") } },
  { id: "program", basis: O33, short: { mk: "Годишна програма", en: "Annual programme" }, what: { mk: "Годишна програма за работа на училиштето", en: "The school’s annual work programme" }, cells: {
    "oou-krume-kepeski": c("unchecked", "Сајтот не одговори (HTTP 500 на барањето од 20.12.2026); ништо не е прочитано.", "The site did not answer (HTTP 500 to the request of 20 Dec 2026); nothing was read."),
    "oou-kiril-pejcinovik": c("unchecked", "Прочитана е само насловната страница: меѓу нејзините линкови не е пронајден линк за ова. Подстраниците не се отворени.", "Only the home page was read: none of its links is for this. The sub-pages were not opened."),
    "oou-nevena-georgieva-dunja": c("unchecked", "Прочитана е само насловната страница: меѓу нејзините линкови не е пронајден линк за ова. Подстраниците не се отворени.", "Only the home page was read: none of its links is for this. The sub-pages were not opened."),
    "oou-partenija-zografski": c("partly", "Линкот „Годишна програма“ на насловната води до датотека од 2021 (програма 2020–21); понова не е пронајдена на насловната.", "The “Annual programme” link on the home page leads to a file from 2021 (programme 2020–21); no newer one was found on the home page."),
    "oou-kuzman-josifovski-pitu": c("unchecked", "Прочитана е само насловната страница: меѓу нејзините линкови не е пронајден линк за ова. Подстраниците не се отворени.", "Only the home page was read: none of its links is for this. The sub-pages were not opened."),
    "oou-rajko-zhinzifov": c("present", "Има страница „Годишна програма за работа на училиштето“; годината и содржината не се прочитани.", "There is a page “Annual work programme of the school”; its year and content were not read."),
    "oou-kuzman-shapkarev": c("unchecked", "Адресата што ја наведува општината не се отвора (доменот не е пронајден на 20.12.2026); ништо не е прочитано.", "The address the municipality gives does not open (the domain was not found on 20 Dec 2026); nothing was read."),
    "oou-sv-kliment-ohridski": c("present", "Има линк „Годишна програма 2026/2027“ (и за 2021/2022); датотеката не е отворена.", "There is a link “Annual programme 2026/2027” (and for 2021/2022); the file was not opened."),
    "kg-8-mart": c("present", "На сајтот на „8 Март“ има линк „Годишна програма“; датотеката не е отворена. (Членот за програма важи за основните училишта; ова е само забелешка.)", "The site of “8 Mart” has a link “Annual programme”; the file was not opened. (The article on the programme applies to primary schools; this is a note only.)"),
    "kg-veseli-cvetovi": c("present", "На сајтот на „Весели Цветови“ има линк „Годишна програма“; датотеката не е отворена. (Членот за програма важи за основните училишта; ова е само забелешка.)", "The site of “Veseli Cvetovi” has a link “Annual programme”; the file was not opened. (The article on the programme applies to primary schools; this is a note only.)") } },
  { id: "accounts", basis: O130, short: { mk: "Финансиски план и завршна сметка", en: "Financial plan and final account" }, what: { mk: "Финансиски план и завршна сметка", en: "Financial plan and final account" }, cells: {
    "oou-krume-kepeski": c("unchecked", "Сајтот не одговори (HTTP 500 на барањето од 20.12.2026); ништо не е прочитано.", "The site did not answer (HTTP 500 to the request of 20 Dec 2026); nothing was read."),
    "oou-kiril-pejcinovik": c("unchecked", "Прочитана е само насловната страница: меѓу нејзините линкови не е пронајден линк за ова. Подстраниците не се отворени.", "Only the home page was read: none of its links is for this. The sub-pages were not opened."),
    "oou-nevena-georgieva-dunja": c("unchecked", "Прочитана е само насловната страница: меѓу нејзините линкови не е пронајден линк за ова. Подстраниците не се отворени.", "Only the home page was read: none of its links is for this. The sub-pages were not opened."),
    "oou-partenija-zografski": c("unchecked", "Прочитана е само насловната страница: меѓу нејзините линкови не е пронајден линк за ова. Подстраниците не се отворени.", "Only the home page was read: none of its links is for this. The sub-pages were not opened."),
    "oou-kuzman-josifovski-pitu": c("unchecked", "Прочитана е само насловната страница: меѓу нејзините линкови не е пронајден линк за ова. Подстраниците не се отворени.", "Only the home page was read: none of its links is for this. The sub-pages were not opened."),
    "oou-rajko-zhinzifov": c("unchecked", "Прочитана е само насловната страница: меѓу нејзините линкови не е пронајден линк за ова. Подстраниците не се отворени.", "Only the home page was read: none of its links is for this. The sub-pages were not opened."),
    "oou-kuzman-shapkarev": c("unchecked", "Адресата што ја наведува општината не се отвора (доменот не е пронајден на 20.12.2026); ништо не е прочитано.", "The address the municipality gives does not open (the domain was not found on 20 Dec 2026); nothing was read."),
    "oou-sv-kliment-ohridski": c("partly", "Има линк „Годишен финансиски план 2022г“; понов план и завршна сметка не се пронајдени на насловната.", "There is a link “Annual financial plan 2022”; no newer plan and no final account were found on the home page."),
    "kg-8-mart": c("na", "Членот важи за основните училишта, не за градинки.", "The article applies to primary schools, not kindergartens."),
    "kg-veseli-cvetovi": c("na", "Членот важи за основните училишта, не за градинки.", "The article applies to primary schools, not kindergartens.") } },
  { id: "foi", basis: Z9, short: { mk: "Листа на информации", en: "List of information" }, what: { mk: "Листа на информации со кои располага", en: "A list of the information it holds" }, cells: {
    "oou-krume-kepeski": c("unchecked", "Сајтот не одговори (HTTP 500 на барањето од 20.12.2026); ништо не е прочитано.", "The site did not answer (HTTP 500 to the request of 20 Dec 2026); nothing was read."),
    "oou-kiril-pejcinovik": c("unchecked", "Прочитана е само насловната страница: меѓу нејзините линкови не е пронајден линк за ова. Подстраниците не се отворени.", "Only the home page was read: none of its links is for this. The sub-pages were not opened."),
    "oou-nevena-georgieva-dunja": c("unchecked", "Прочитана е само насловната страница: меѓу нејзините линкови не е пронајден линк за ова. Подстраниците не се отворени.", "Only the home page was read: none of its links is for this. The sub-pages were not opened."),
    "oou-partenija-zografski": c("unchecked", "Прочитана е само насловната страница: меѓу нејзините линкови не е пронајден линк за ова. Подстраниците не се отворени.", "Only the home page was read: none of its links is for this. The sub-pages were not opened."),
    "oou-kuzman-josifovski-pitu": c("unchecked", "Прочитана е само насловната страница: меѓу нејзините линкови не е пронајден линк за ова. Подстраниците не се отворени.", "Only the home page was read: none of its links is for this. The sub-pages were not opened."),
    "oou-rajko-zhinzifov": c("present", "Има страница „Информации од јавен карактер“; содржината не е прочитана.", "There is a page “Information of a public character”; its content was not read."),
    "oou-kuzman-shapkarev": c("unchecked", "Адресата што ја наведува општината не се отвора (доменот не е пронајден на 20.12.2026); ништо не е прочитано.", "The address the municipality gives does not open (the domain was not found on 20 Dec 2026); nothing was read."),
    "oou-sv-kliment-ohridski": c("unchecked", "Прочитана е само насловната страница: меѓу нејзините линкови не е пронајден линк за ова. Подстраниците не се отворени.", "Only the home page was read: none of its links is for this. The sub-pages were not opened."),
    "kg-8-mart": c("unchecked", "Прочитана е само насловната страница: меѓу нејзините линкови не е пронајден линк за ова. Подстраниците не се отворени.", "Only the home page was read: none of its links is for this. The sub-pages were not opened."),
    "kg-veseli-cvetovi": c("unchecked", "Прочитана е само насловната страница: меѓу нејзините линкови не е пронајден линк за ова. Подстраниците не се отворени.", "Only the home page was read: none of its links is for this. The sub-pages were not opened.") } },
  { id: "whistle", basis: ZU, short: { mk: "Внатрешно пријавување", en: "Internal reporting" }, what: { mk: "Контакт на лицето овластено за заштитено внатрешно пријавување", en: "Contact of the person authorised for protected internal reporting" }, cells: {
    "oou-krume-kepeski": c("unchecked", "Сајтот не одговори (HTTP 500 на барањето од 20.12.2026); ништо не е прочитано.", "The site did not answer (HTTP 500 to the request of 20 Dec 2026); nothing was read."),
    "oou-kiril-pejcinovik": c("unchecked", "Прочитана е само насловната страница: меѓу нејзините линкови не е пронајден линк за ова. Подстраниците не се отворени.", "Only the home page was read: none of its links is for this. The sub-pages were not opened."),
    "oou-nevena-georgieva-dunja": c("unchecked", "Прочитана е само насловната страница: меѓу нејзините линкови не е пронајден линк за ова. Подстраниците не се отворени.", "Only the home page was read: none of its links is for this. The sub-pages were not opened."),
    "oou-partenija-zografski": c("unchecked", "Прочитана е само насловната страница: меѓу нејзините линкови не е пронајден линк за ова. Подстраниците не се отворени.", "Only the home page was read: none of its links is for this. The sub-pages were not opened."),
    "oou-kuzman-josifovski-pitu": c("unchecked", "Прочитана е само насловната страница: меѓу нејзините линкови не е пронајден линк за ова. Подстраниците не се отворени.", "Only the home page was read: none of its links is for this. The sub-pages were not opened."),
    "oou-rajko-zhinzifov": c("present", "Има страница „Контакт со службеното лице овластено за внатрешно пријавување“; содржината не е прочитана.", "There is a page “Contact of the official authorised for internal reporting”; its content was not read."),
    "oou-kuzman-shapkarev": c("unchecked", "Адресата што ја наведува општината не се отвора (доменот не е пронајден на 20.12.2026); ништо не е прочитано.", "The address the municipality gives does not open (the domain was not found on 20 Dec 2026); nothing was read."),
    "oou-sv-kliment-ohridski": c("unchecked", "Прочитана е само насловната страница: меѓу нејзините линкови не е пронајден линк за ова. Подстраниците не се отворени.", "Only the home page was read: none of its links is for this. The sub-pages were not opened."),
    "kg-8-mart": c("unchecked", "Прочитана е само насловната страница: меѓу нејзините линкови не е пронајден линк за ова. Подстраниците не се отворени.", "Only the home page was read: none of its links is for this. The sub-pages were not opened."),
    "kg-veseli-cvetovi": c("unchecked", "Прочитана е само насловната страница: меѓу нејзините линкови не е пронајден линк за ова. Подстраниците не се отворени.", "Only the home page was read: none of its links is for this. The sub-pages were not opened.") } },
]
