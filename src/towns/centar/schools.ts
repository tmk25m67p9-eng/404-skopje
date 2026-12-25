import type { SchoolDuty, SchoolStatus, T } from '../../town/types'

/**
 * What the law says a school must publish, held against the websites of Centar's primary schools (read 1 Dec 2026: the home page, the
 * menu pages and the document pages of seven sites, and some files of five schools downloaded later that day; the eighth site, switched off
 * then, was read on 22 Dec 2026: 52 pages, and three files downloaded that day). The
 * laws and articles are those read for Karpoš on 29 and 30 Nov 2026 and were not re-read for Centar. Added in the second stage, NOT yet
 * reviewed. "Missing" means not found on the school's own pages that were read; it does not mean it exists nowhere. No names are copied.
 */
export type SchoolId = 'oou-kiro-gligorov' | 'oou-kiril-metodij' | 'oou-goce-delcev' | 'oou-dimitar-miladinov' | 'oou-pestaloci' | 'oou-11-oktomvri' | 'oou-kole-nedelkovski' | 'oou-koco-racin'
type Cell = SchoolDuty['cells'][string]

const Z9: T = { mk: 'Законот за слободен пристап до информации од јавен карактер, чл. 9', en: 'Law on Free Access to Public Information, Art. 9' }
const Z10: T = { mk: 'Законот за слободен пристап до информации од јавен карактер, чл. 10(1)', en: 'Law on Free Access to Public Information, Art. 10(1)' }
const ZU: T = { mk: 'Законот за заштита на укажувачи, чл. 4', en: 'Law on the Protection of Whistleblowers, Art. 4' }
const O49: T = { mk: 'Законот за основното образование, чл. 49(11)', en: 'Law on Primary Education, Art. 49(11)' }
const O33: T = { mk: 'Законот за основното образование, чл. 33(1)', en: 'Law on Primary Education, Art. 33(1)' }
const O130: T = { mk: 'Законот за основното образование, чл. 130(1)', en: 'Law on Primary Education, Art. 130(1)' }
const O159: T = { mk: 'Законот за основното образование, чл. 159', en: 'Law on Primary Education, Art. 159' }
const L: T = { mk: 'Закон за заштита на личните податоци', en: 'Law on the Protection of Personal Data' }

const c = (s: SchoolStatus, mk: string, en: string): Cell => ({ s, note: { mk, en } })

export const SCHOOL_DUTIES: (SchoolDuty & { cells: Record<SchoolId, Cell> })[] = [
  { id: 'contact', basis: Z10, short: { mk: 'Контакт', en: 'Contact' }, what: { mk: 'Основни податоци за контакт: назив, адреса, телефон, е-пошта, веб-страница', en: 'Basic contact data: name, address, telephone, e-mail, website' }, cells: {
    'oou-kiro-gligorov': c('partly', 'Адреса и телефон; како е-пошта сандаче на yahoo.com.', 'Address and telephone; a yahoo.com mailbox as the e-mail.'),
    'oou-kiril-metodij': c('present', 'Адреса, телефон и службени е-пошти.', 'Address, telephone and official e-mail addresses.'),
    'oou-goce-delcev': c('present', 'Адреса, телефон и службена е-пошта.', 'Address, telephone and an official e-mail.'),
    'oou-dimitar-miladinov': c('present', 'Адреса, телефон и службена е-пошта.', 'Address, telephone and an official e-mail.'),
    'oou-pestaloci': c('partly', 'Адреса и телефон; како е-пошта сандаче на gmail.com.', 'Address and telephone; a gmail.com mailbox as the e-mail.'),
    'oou-11-oktomvri': c('present', 'Телефон и службени е-пошти.', 'Telephone and official e-mail addresses.'),
    'oou-kole-nedelkovski': c('present', 'Адреса, телефон и службени е-пошти.', 'Address, telephone and official e-mail addresses.'),
    'oou-koco-racin': c('partly', 'Адреса и телефон; како е-пошта сандаче на yahoo.com.', 'Address and telephone; a yahoo.com mailbox as the e-mail.') } },
  { id: 'staff', basis: Z10, short: { mk: 'Список на вработени', en: 'Staff list' }, what: { mk: 'Список на вработени со позиција, службена е-пошта и телефон', en: 'A list of staff with position, official e-mail and telephone' }, cells: {
    'oou-kiro-gligorov': c('partly', 'Имиња и паралелки; без е-пошта или телефон.', 'Names and classes; no e-mail or telephone.'),
    'oou-kiril-metodij': c('partly', 'Имиња и функции; без е-пошта или телефон.', 'Names and roles; no e-mail or telephone.'),
    'oou-goce-delcev': c('missing', 'Список не е пронајден на прочитаните страници.', 'No list was found on the pages read.'),
    'oou-dimitar-miladinov': c('partly', 'Имиња и функции; без е-пошта или телефон.', 'Names and roles; no e-mail or telephone.'),
    'oou-pestaloci': c('unchecked', 'Списокот е PDF. Датотеката не е отворена.', 'The list is a PDF. The file was not opened.'),
    'oou-11-oktomvri': c('partly', 'Имиња со е-пошти, дел од нив приватни; без телефони.', 'Names with e-mail addresses, some of them private; no telephones.'),
    'oou-kole-nedelkovski': c('partly', 'Имиња и функции; без е-пошта или телефон.', 'Names and roles; no e-mail or telephone.'),
    'oou-koco-racin': c('partly', 'Имиња и паралелки; без контакт за секого.', 'Names and classes; no contact for each person.') } },
  { id: 'officer', basis: Z10, short: { mk: 'Лице за информации', en: 'Information officer' }, what: { mk: 'Контакт на службеното лице за посредување со информации', en: 'Contact of the information officer' }, cells: {
    'oou-kiro-gligorov': c('unchecked', 'Одлука за определување на лицата е објавена како датотека. Датотеката не е отворена.', 'A decision naming the officers is published as a file. The file was not opened.'),
    'oou-kiril-metodij': c('present', 'Име, телефон и е-пошта на службеното лице.', 'Name, telephone and e-mail of the officer.'),
    'oou-goce-delcev': c('missing', 'Не е пронајдено на прочитаните страници.', 'Not found on the pages read.'),
    'oou-dimitar-miladinov': c('present', 'Имиња, телефони и е-пошта на службени лица.', 'Names, telephones and an e-mail of the officers.'),
    'oou-pestaloci': c('missing', 'Не е пронајдено на прочитаните страници.', 'Not found on the pages read.'),
    'oou-11-oktomvri': c('missing', 'Не е пронајдено; линковите на страницата за информации не работат.', 'Not found; the links on the information page do not work.'),
    'oou-kole-nedelkovski': c('unchecked', 'Решение за определување на лицата е објавено како датотека. Датотеката не е отворена.', 'A ruling naming the officers is published as a file. The file was not opened.'),
    'oou-koco-racin': c('missing', 'Не е пронајдено на прочитаните страници.', 'Not found on the pages read.') } },
  { id: 'list', basis: Z9, short: { mk: 'Листа на информации', en: 'List of information' }, what: { mk: 'Листа на информации со кои располага, редовно ажурирана', en: 'A list of the information it holds, kept up to date' }, cells: {
    'oou-kiro-gligorov': c('missing', 'Не е пронајдено на прочитаните страници.', 'Not found on the pages read.'),
    'oou-kiril-metodij': c('partly', 'Листата е објавена како датотека, без датум.', 'The list is published as a file, with no date.'),
    'oou-goce-delcev': c('missing', 'Не е пронајдено на прочитаните страници.', 'Not found on the pages read.'),
    'oou-dimitar-miladinov': c('missing', 'Не е пронајдено на прочитаните страници.', 'Not found on the pages read.'),
    'oou-pestaloci': c('missing', 'Не е пронајдено на прочитаните страници.', 'Not found on the pages read.'),
    'oou-11-oktomvri': c('missing', 'Не е пронајдено на прочитаните страници.', 'Not found on the pages read.'),
    'oou-kole-nedelkovski': c('unchecked', 'Одлука за листата е објавена како датотека. Датотеката не е отворена.', 'A decision on the list is published as a file. The file was not opened.'),
    'oou-koco-racin': c('missing', 'Не е пронајдено на прочитаните страници.', 'Not found on the pages read.') } },
  { id: 'whistle', basis: ZU, short: { mk: 'Заштитено пријавување', en: 'Protected reporting' }, what: { mk: 'Контакт на лицето за заштитено внатрешно пријавување (или на раководното лице, ако нема овластено лице)', en: 'Contact of the person for protected internal reporting (or the head, where there is none appointed)' }, cells: {
    'oou-kiro-gligorov': c('missing', 'Не е пронајдено на прочитаните страници.', 'Not found on the pages read.'),
    'oou-kiril-metodij': c('missing', 'Не е пронајдено на прочитаните страници.', 'Not found on the pages read.'),
    'oou-goce-delcev': c('missing', 'Не е пронајдено на прочитаните страници.', 'Not found on the pages read.'),
    'oou-dimitar-miladinov': c('missing', 'Во списокот на задолжителни информации кај оваа ставка стои коса црта.', 'The school’s list of required information puts a slash against this item.'),
    'oou-pestaloci': c('missing', 'Не е пронајдено на прочитаните страници.', 'Not found on the pages read.'),
    'oou-11-oktomvri': c('missing', 'Не е пронајдено на прочитаните страници.', 'Not found on the pages read.'),
    'oou-kole-nedelkovski': c('missing', 'Не е пронајдено на прочитаните страници.', 'Not found on the pages read.'),
    'oou-koco-racin': c('missing', 'Не е пронајдено на прочитаните страници.', 'Not found on the pages read.') } },
  { id: 'programme', basis: Z10, short: { mk: 'Годишна програма', en: 'Annual programme' }, what: { mk: 'Годишна програма (план) за работа, за тековната учебна година', en: 'The annual work programme (plan) for the current school year' }, cells: {
    'oou-kiro-gligorov': c('present', 'Програмата за 2026/2027 е објавена.', 'The 2026/27 programme is published.'),
    'oou-kiril-metodij': c('present', 'Програмата за 2026/2027 е објавена.', 'The 2026/27 programme is published.'),
    'oou-goce-delcev': c('present', 'Програмата за 2026/2027 е објавена.', 'The 2026/27 programme is published.'),
    'oou-dimitar-miladinov': c('present', 'Програмата за 2026/2027 е објавена.', 'The 2026/27 programme is published.'),
    'oou-pestaloci': c('present', 'Програмата за 2026/2027 е објавена.', 'The 2026/27 programme is published.'),
    'oou-11-oktomvri': c('present', 'Програмата за 2026/2027 е објавена.', 'The 2026/27 programme is published.'),
    'oou-kole-nedelkovski': c('present', 'Програмата за 2026/2027 е објавена.', 'The 2026/27 programme is published.'),
    'oou-koco-racin': c('present', 'Програмата за 2026/2027 е објавена.', 'The 2026/27 programme is published.') } },
  { id: 'parents', basis: O49, short: { mk: 'Програмата на интернет', en: 'Programme online' }, what: { mk: 'Годишната програма: да се објави на интернет-страницата на училиштето', en: 'The annual programme: published on the school’s website' }, cells: {
    'oou-kiro-gligorov': c('present', 'На сајтот на училиштето.', 'On the school’s website.'),
    'oou-kiril-metodij': c('present', 'На сајтот на училиштето.', 'On the school’s website.'),
    'oou-goce-delcev': c('present', 'На сајтот на училиштето.', 'On the school’s website.'),
    'oou-dimitar-miladinov': c('present', 'На сајтот на училиштето.', 'On the school’s website.'),
    'oou-pestaloci': c('present', 'На сајтот на училиштето.', 'On the school’s website.'),
    'oou-11-oktomvri': c('present', 'На сајтот на училиштето.', 'On the school’s website.'),
    'oou-kole-nedelkovski': c('present', 'На сајтот на училиштето.', 'On the school’s website.'),
    'oou-koco-racin': c('present', 'На сајтот на училиштето.', 'On the school’s website.') } },
  { id: 'selfeval', basis: O130, short: { mk: 'Самоевалуација', en: 'Self-evaluation' }, what: { mk: 'Резултатите од самоевалуацијата: на интернет-страницата на училиштето и на општината', en: 'Self-evaluation results: on the school’s website and the municipality’s' }, cells: {
    'oou-kiro-gligorov': c('partly', 'На сајтот на училиштето; на сајтот на општината не е пронајдена.', 'On the school’s site; not found on the municipality’s.'),
    'oou-kiril-metodij': c('partly', 'На сајтот на училиштето; на сајтот на општината не е пронајдена.', 'On the school’s site; not found on the municipality’s.'),
    'oou-goce-delcev': c('partly', 'На сајтот на училиштето; на сајтот на општината не е пронајдена.', 'On the school’s site; not found on the municipality’s.'),
    'oou-dimitar-miladinov': c('partly', 'На сајтот на училиштето; на сајтот на општината не е пронајдена.', 'On the school’s site; not found on the municipality’s.'),
    'oou-pestaloci': c('partly', 'На сајтот на училиштето; на сајтот на општината не е пронајдена.', 'On the school’s site; not found on the municipality’s.'),
    'oou-11-oktomvri': c('partly', 'На сајтот на училиштето; на сајтот на општината не е пронајдена.', 'On the school’s site; not found on the municipality’s.'),
    'oou-kole-nedelkovski': c('partly', 'На сајтот на училиштето; на сајтот на општината не е пронајдена.', 'On the school’s site; not found on the municipality’s.'),
    'oou-koco-racin': c('partly', 'На сајтот на училиштето; на сајтот на општината не е пронајдена.', 'On the school’s site; not found on the municipality’s.') } },
  { id: 'extra', basis: O33, short: { mk: 'Додатна настава', en: 'Extra classes' }, what: { mk: 'Месечен распоред за додатна и дополнителна настава, на огласна табла и на интернет-страницата', en: 'A monthly timetable for additional and supplementary classes, on the notice board and the website' }, cells: {
    'oou-kiro-gligorov': c('present', 'Распоред за 2026/2027.', 'A timetable for 2026/27.'),
    'oou-kiril-metodij': c('present', 'Распореди за 2026/2027 како датотеки.', 'Timetables for 2026/27 as files.'),
    'oou-goce-delcev': c('present', 'Распоред за 2026/2027 како датотека.', 'A 2026/27 timetable as a file.'),
    'oou-dimitar-miladinov': c('present', 'Распоред за 2026/27.', 'A timetable for 2026/27.'),
    'oou-pestaloci': c('missing', 'Најновиот пронајден распоред е за 2022/2023.', 'The newest timetable found is for 2022/23.'),
    'oou-11-oktomvri': c('present', 'Распоред за 2026/27 како датотека.', 'A 2026/27 timetable as a file.'),
    'oou-kole-nedelkovski': c('present', 'Распоред за 2026/2027.', 'A timetable for 2026/27.'),
    'oou-koco-racin': c('missing', 'Најновиот пронајден распоред е за 2025/2026.', 'The newest timetable found is for 2025/26.') } },
  { id: 'accounts', basis: Z10, short: { mk: 'Буџет и сметка', en: 'Budget and accounts' }, what: { mk: 'Годишен буџет (финансиски план) и завршна сметка', en: 'The annual budget (financial plan) and the final account' }, cells: {
    'oou-kiro-gligorov': c('partly', 'Завршна сметка за 2025; финансиски план не е пронајден.', 'A 2025 final account; no financial plan found.'),
    'oou-kiril-metodij': c('partly', 'Годишни сметки за 2025; финансиски план не е пронајден.', 'Annual accounts for 2025; no financial plan found.'),
    'oou-goce-delcev': c('partly', 'Завршна сметка за 2025; финансиски план не е пронајден.', 'A 2025 final account; no financial plan found.'),
    'oou-dimitar-miladinov': c('partly', 'Завршна сметка за 2025; финансиски план не е пронајден.', 'A 2025 final account; no financial plan found.'),
    'oou-pestaloci': c('missing', 'Најновата сметка на страницата за документи е за 2020; план не е пронајден.', 'The newest account on the documents page is for 2020; no plan found.'),
    'oou-11-oktomvri': c('partly', 'Завршна сметка за 2025; финансиски план не е пронајден.', 'A 2025 final account; no financial plan found.'),
    'oou-kole-nedelkovski': c('missing', 'Најновата пронајдена сметка е за 2023; план не е пронајден.', 'The newest account found is for 2023; no plan found.'),
    'oou-koco-racin': c('partly', 'Завршна сметка за 2025; финансиски план не е пронајден.', 'A 2025 final account; no financial plan found.') } },
  { id: 'muni', basis: O159, short: { mk: 'Во службениот гласник', en: 'In the official gazette' }, what: { mk: 'Податоците од финансискиот план и завршната сметка на училиштата: општината ги објавува во своето службено гласило', en: 'Data from schools’ financial plans and final accounts: the municipality publishes them in its official gazette' }, cells: {
    'oou-kiro-gligorov': c('unchecked', 'Не е пронајдено во содржините на гласниците за 2026; скенираните страници не се прочитани за ова.', 'Not found in the contents of the 2026 gazettes; the scanned pages were not read for this.'),
    'oou-kiril-metodij': c('unchecked', 'Не е пронајдено во содржините на гласниците за 2026; скенираните страници не се прочитани за ова.', 'Not found in the contents of the 2026 gazettes; the scanned pages were not read for this.'),
    'oou-goce-delcev': c('unchecked', 'Не е пронајдено во содржините на гласниците за 2026; скенираните страници не се прочитани за ова.', 'Not found in the contents of the 2026 gazettes; the scanned pages were not read for this.'),
    'oou-dimitar-miladinov': c('unchecked', 'Не е пронајдено во содржините на гласниците за 2026; скенираните страници не се прочитани за ова.', 'Not found in the contents of the 2026 gazettes; the scanned pages were not read for this.'),
    'oou-pestaloci': c('unchecked', 'Не е пронајдено во содржините на гласниците за 2026; скенираните страници не се прочитани за ова.', 'Not found in the contents of the 2026 gazettes; the scanned pages were not read for this.'),
    'oou-11-oktomvri': c('unchecked', 'Не е пронајдено во содржините на гласниците за 2026; скенираните страници не се прочитани за ова.', 'Not found in the contents of the 2026 gazettes; the scanned pages were not read for this.'),
    'oou-kole-nedelkovski': c('unchecked', 'Не е пронајдено во содржините на гласниците за 2026; скенираните страници не се прочитани за ова.', 'Not found in the contents of the 2026 gazettes; the scanned pages were not read for this.'),
    'oou-koco-racin': c('unchecked', 'Не е пронајдено во содржините на гласниците за 2026; скенираните страници не се прочитани за ова.', 'Not found in the contents of the 2026 gazettes; the scanned pages were not read for this.') } },
  { id: 'privacy', basis: L, short: { mk: 'Приватност', en: 'Privacy' }, what: { mk: 'Известување за приватност', en: 'A privacy notice' }, cells: {
    'oou-kiro-gligorov': c('missing', 'Известување за приватност не е пронајдено.', 'No privacy notice was found.'),
    'oou-kiril-metodij': c('present', 'Известување за приватност има на сајтот.', 'There is a privacy notice on the site.'),
    'oou-goce-delcev': c('missing', 'Известување за приватност не е пронајдено.', 'No privacy notice was found.'),
    'oou-dimitar-miladinov': c('missing', 'Известување за приватност не е пронајдено.', 'No privacy notice was found.'),
    'oou-pestaloci': c('missing', 'Известување за приватност не е пронајдено.', 'No privacy notice was found.'),
    'oou-11-oktomvri': c('missing', 'Известување за приватност не е пронајдено.', 'No privacy notice was found.'),
    'oou-kole-nedelkovski': c('missing', 'Известување за приватност не е пронајдено.', 'No privacy notice was found.'),
    'oou-koco-racin': c('missing', 'Известување за приватност не е пронајдено.', 'No privacy notice was found.') } },
]
