import type { SchoolDuty, SchoolStatus, T } from '../../town/types'

/**
 * What the law says a school must publish, held against what each of Saraj's eight primary schools and its kindergarten publish on their own websites (read 20 Dec 2026).
 * The list of schools and their addresses is the municipality's. “Missing” means not found on the pages read; “unchecked” means the site could not be read or a file was not opened.
 * Files were not downloaded, so a status rests on the page that lists a file. The city's secondary school in Saraj is in the City's table. No names are copied.
 * Written by an unattended run, NOT reviewed. The laws and articles are those read for Karpoš on 29 and 30 Nov 2026; a kindergarten is not covered by the primary-education articles.
 */
export type SchoolId =
  | 'oou-dituria'
  | 'oou-bajram-shabani'
  | 'oou-emin-duraku'
  | 'oou-ibe-palikuqa'
  | 'oou-drita'
  | 'oou-faik-konica'
  | 'oou-bedri-tairi'
  | 'oou-sami-frasheri'
  | 'kg-filizi'
type Cell = SchoolDuty['cells'][string]

const Z10: T = { mk: 'Законот за слободен пристап до информации од јавен карактер, чл. 10(1)', en: 'Law on Free Access to Public Information, Art. 10(1)' }
const Z9: T = { mk: 'Законот за слободен пристап до информации од јавен карактер, чл. 9', en: 'Law on Free Access to Public Information, Art. 9' }
const ZU: T = { mk: 'Законот за заштита на укажувачи, чл. 4', en: 'Law on the Protection of Whistleblowers, Art. 4' }
const O33: T = { mk: 'Законот за основното образование, чл. 33(1)', en: 'Law on Primary Education, Art. 33(1)' }
const O49: T = { mk: 'Законот за основното образование, чл. 49(11)', en: 'Law on Primary Education, Art. 49(11)' }
const O130: T = { mk: 'Законот за основното образование, чл. 130(1)', en: 'Law on Primary Education, Art. 130(1)' }

const c = (s: SchoolStatus, mk: string, en: string): Cell => ({ s, note: { mk, en } })

export const SCHOOL_DUTIES: (SchoolDuty & { cells: Record<SchoolId, Cell> })[] = [
  { id: 'contact', basis: Z10, short: { mk: 'Контакт', en: 'Contact' }, what: { mk: 'Основни податоци за контакт: назив, адреса, телефон, е-пошта, веб-страница', en: 'Basic contact data: name, address, telephone, e-mail, website' }, cells: {
    'oou-dituria': c('partly', 'Адреса, телефон и веб-страница; на страницата за контакт стои само пример-адреса за е-пошта.', 'Address, telephone and website; the contact page shows only a sample e-mail address.'),
    'oou-bajram-shabani': c('partly', 'Адреса и телефон; како е-пошта сандаче на gmail.com.', 'Address and telephone; a gmail.com mailbox as the e-mail.'),
    'oou-emin-duraku': c('unchecked', 'Адресата што ја наведува општината не се отвора (доменот не е пронајден); ништо не е прочитано.', 'The address the municipality gives does not open (the domain was not found); nothing was read.'),
    'oou-ibe-palikuqa': c('partly', 'Адреса и телефон; службена е-пошта не е пронајдена.', 'Address and telephone; no official e-mail was found.'),
    'oou-drita': c('unchecked', 'Адресата што ја наведува општината не се отвора (доменот не е пронајден); ништо не е прочитано.', 'The address the municipality gives does not open (the domain was not found); nothing was read.'),
    'oou-faik-konica': c('partly', 'Адреса и телефон; како е-пошта сандаче на hotmail.com.', 'Address and telephone; a hotmail.com mailbox as the e-mail.'),
    'oou-bedri-tairi': c('partly', 'Адреса и телефон; како е-пошта сандаче на hotmail.com.', 'Address and telephone; a hotmail.com mailbox as the e-mail.'),
    'oou-sami-frasheri': c('partly', 'Адреса и телефон; службена е-пошта не е пронајдена.', 'Address and telephone; no official e-mail was found.'),
    'kg-filizi': c('unchecked', 'Адресата што ја наведува општината не се отвора (доменот не е пронајден); ништо не е прочитано.', 'The address the municipality gives does not open (the domain was not found); nothing was read.') } },
  { id: 'staff', basis: Z10, short: { mk: 'Список на вработени', en: 'Staff list' }, what: { mk: 'Список на вработени со позиција, службена е-пошта и телефон', en: 'A list of staff with position, official e-mail and telephone' }, cells: {
    'oou-dituria': c('missing', 'Список не е пронајден на прочитаните страници.', 'No list was found on the pages read.'),
    'oou-bajram-shabani': c('partly', 'Имиња и работни места; без е-пошта или телефон.', 'Names and posts; no e-mail or telephone.'),
    'oou-emin-duraku': c('unchecked', 'Адресата што ја наведува општината не се отвора (доменот не е пронајден); ништо не е прочитано.', 'The address the municipality gives does not open (the domain was not found); nothing was read.'),
    'oou-ibe-palikuqa': c('missing', 'Список не е пронајден на прочитаните страници.', 'No list was found on the pages read.'),
    'oou-drita': c('unchecked', 'Адресата што ја наведува општината не се отвора (доменот не е пронајден); ништо не е прочитано.', 'The address the municipality gives does not open (the domain was not found); nothing was read.'),
    'oou-faik-konica': c('missing', 'Список не е пронајден на прочитаните страници.', 'No list was found on the pages read.'),
    'oou-bedri-tairi': c('partly', 'Имиња и работни места; без е-пошта или телефон.', 'Names and posts; no e-mail or telephone.'),
    'oou-sami-frasheri': c('missing', 'Список не е пронајден на прочитаните страници.', 'No list was found on the pages read.'),
    'kg-filizi': c('unchecked', 'Адресата што ја наведува општината не се отвора (доменот не е пронајден); ништо не е прочитано.', 'The address the municipality gives does not open (the domain was not found); nothing was read.') } },
  { id: 'officer', basis: Z10, short: { mk: 'Лице за информации', en: 'Information officer' }, what: { mk: 'Контакт на службеното лице за посредување со информации', en: 'Contact of the official who handles requests for information' }, cells: {
    'oou-dituria': c('missing', 'Именувано лице не е пронајдено на прочитаните страници.', 'No named officer was found on the pages read.'),
    'oou-bajram-shabani': c('missing', 'Именувано лице не е пронајдено на прочитаните страници.', 'No named officer was found on the pages read.'),
    'oou-emin-duraku': c('unchecked', 'Адресата што ја наведува општината не се отвора (доменот не е пронајден); ништо не е прочитано.', 'The address the municipality gives does not open (the domain was not found); nothing was read.'),
    'oou-ibe-palikuqa': c('missing', 'Именувано лице не е пронајдено на прочитаните страници.', 'No named officer was found on the pages read.'),
    'oou-drita': c('unchecked', 'Адресата што ја наведува општината не се отвора (доменот не е пронајден); ништо не е прочитано.', 'The address the municipality gives does not open (the domain was not found); nothing was read.'),
    'oou-faik-konica': c('missing', 'Именувано лице не е пронајдено на прочитаните страници.', 'No named officer was found on the pages read.'),
    'oou-bedri-tairi': c('missing', 'Именувано лице не е пронајдено на прочитаните страници.', 'No named officer was found on the pages read.'),
    'oou-sami-frasheri': c('missing', 'Именувано лице не е пронајдено на прочитаните страници.', 'No named officer was found on the pages read.'),
    'kg-filizi': c('unchecked', 'Адресата што ја наведува општината не се отвора (доменот не е пронајден); ништо не е прочитано.', 'The address the municipality gives does not open (the domain was not found); nothing was read.') } },
  { id: 'list', basis: Z9, short: { mk: 'Листа на информации', en: 'List of information' }, what: { mk: 'Листа на информации со кои располага, редовно ажурирана', en: 'A list of the information it holds, kept up to date' }, cells: {
    'oou-dituria': c('missing', 'Листа не е пронајдена на прочитаните страници.', 'No list was found on the pages read.'),
    'oou-bajram-shabani': c('missing', 'Страницата „документи од јавен карактер“ содржи само сметки; листа не е пронајдена.', 'The page of public documents holds only accounts; no list was found.'),
    'oou-emin-duraku': c('unchecked', 'Адресата што ја наведува општината не се отвора (доменот не е пронајден); ништо не е прочитано.', 'The address the municipality gives does not open (the domain was not found); nothing was read.'),
    'oou-ibe-palikuqa': c('missing', 'Листа не е пронајдена на прочитаните страници.', 'No list was found on the pages read.'),
    'oou-drita': c('unchecked', 'Адресата што ја наведува општината не се отвора (доменот не е пронајден); ништо не е прочитано.', 'The address the municipality gives does not open (the domain was not found); nothing was read.'),
    'oou-faik-konica': c('missing', 'Листа не е пронајдена на прочитаните страници.', 'No list was found on the pages read.'),
    'oou-bedri-tairi': c('missing', 'Насловот „информации од јавен карактер“ води до закони, систематизација и контакт; листа не е пронајдена.', 'The heading on public information leads to laws, the job structure and contact; no list was found.'),
    'oou-sami-frasheri': c('missing', 'Листа не е пронајдена на прочитаните страници.', 'No list was found on the pages read.'),
    'kg-filizi': c('unchecked', 'Адресата што ја наведува општината не се отвора (доменот не е пронајден); ништо не е прочитано.', 'The address the municipality gives does not open (the domain was not found); nothing was read.') } },
  { id: 'whistle', basis: ZU, short: { mk: 'Укажувачи', en: 'Whistleblowing' }, what: { mk: 'Контакт на лицето за заштитено внатрешно пријавување (или на раководното лице, ако нема овластено лице)', en: 'Contact of the person for protected internal reporting (or of the head, if none is authorised)' }, cells: {
    'oou-dituria': c('missing', 'Контакт не е пронајден на прочитаните страници.', 'No contact was found on the pages read.'),
    'oou-bajram-shabani': c('missing', 'Контакт не е пронајден на прочитаните страници.', 'No contact was found on the pages read.'),
    'oou-emin-duraku': c('unchecked', 'Адресата што ја наведува општината не се отвора (доменот не е пронајден); ништо не е прочитано.', 'The address the municipality gives does not open (the domain was not found); nothing was read.'),
    'oou-ibe-palikuqa': c('missing', 'Контакт не е пронајден на прочитаните страници.', 'No contact was found on the pages read.'),
    'oou-drita': c('unchecked', 'Адресата што ја наведува општината не се отвора (доменот не е пронајден); ништо не е прочитано.', 'The address the municipality gives does not open (the domain was not found); nothing was read.'),
    'oou-faik-konica': c('missing', 'Контакт не е пронајден на прочитаните страници.', 'No contact was found on the pages read.'),
    'oou-bedri-tairi': c('missing', 'Контакт не е пронајден на прочитаните страници.', 'No contact was found on the pages read.'),
    'oou-sami-frasheri': c('missing', 'Контакт не е пронајден на прочитаните страници.', 'No contact was found on the pages read.'),
    'kg-filizi': c('unchecked', 'Адресата што ја наведува општината не се отвора (доменот не е пронајден); ништо не е прочитано.', 'The address the municipality gives does not open (the domain was not found); nothing was read.') } },
  { id: 'programme', basis: Z10, short: { mk: 'Годишна програма', en: 'Annual programme' }, what: { mk: 'Годишна програма (план) за работа, за тековната учебна година', en: 'The annual work programme for the current school year' }, cells: {
    'oou-dituria': c('present', 'Годишна програма за 2026/2027 е објавена.', 'An annual programme for 2026/2027 is published.'),
    'oou-bajram-shabani': c('missing', 'Годишна програма не е пронајдена на прочитаните страници.', 'No annual programme was found on the pages read.'),
    'oou-emin-duraku': c('unchecked', 'Адресата што ја наведува општината не се отвора (доменот не е пронајден); ништо не е прочитано.', 'The address the municipality gives does not open (the domain was not found); nothing was read.'),
    'oou-ibe-palikuqa': c('present', 'Годишна програма за 2026/2027 е објавена.', 'An annual programme for 2026/2027 is published.'),
    'oou-drita': c('unchecked', 'Адресата што ја наведува општината не се отвора (доменот не е пронајден); ништо не е прочитано.', 'The address the municipality gives does not open (the domain was not found); nothing was read.'),
    'oou-faik-konica': c('present', 'Годишна програма за 2026/2027 е објавена.', 'An annual programme for 2026/2027 is published.'),
    'oou-bedri-tairi': c('partly', 'Најновата пронајдена годишна програма е за 2024/2025.', 'The newest annual programme found is for 2024/2025.'),
    'oou-sami-frasheri': c('missing', 'Годишна програма не е пронајдена на прочитаните страници.', 'No annual programme was found on the pages read.'),
    'kg-filizi': c('unchecked', 'Адресата што ја наведува општината не се отвора (доменот не е пронајден); ништо не е прочитано.', 'The address the municipality gives does not open (the domain was not found); nothing was read.') } },
  { id: 'parents', basis: O49, short: { mk: 'Програма за родителите', en: 'Programme online' }, what: { mk: 'Годишната програма: да се објави на интернет-страницата на училиштето', en: 'The annual programme: to be published on the school’s website' }, cells: {
    'oou-dituria': c('present', 'Програмата за 2026/2027 е на сајтот на училиштето.', 'The programme for 2026/2027 is on the school’s site.'),
    'oou-bajram-shabani': c('missing', 'Годишна програма не е пронајдена на прочитаните страници.', 'No annual programme was found on the pages read.'),
    'oou-emin-duraku': c('unchecked', 'Адресата што ја наведува општината не се отвора (доменот не е пронајден); ништо не е прочитано.', 'The address the municipality gives does not open (the domain was not found); nothing was read.'),
    'oou-ibe-palikuqa': c('present', 'Програмата за 2026/2027 е на сајтот на училиштето.', 'The programme for 2026/2027 is on the school’s site.'),
    'oou-drita': c('unchecked', 'Адресата што ја наведува општината не се отвора (доменот не е пронајден); ништо не е прочитано.', 'The address the municipality gives does not open (the domain was not found); nothing was read.'),
    'oou-faik-konica': c('present', 'Програмата за 2026/2027 е на сајтот на училиштето.', 'The programme for 2026/2027 is on the school’s site.'),
    'oou-bedri-tairi': c('partly', 'Најновата програма на сајтот е за 2024/2025.', 'The newest programme on the site is for 2024/2025.'),
    'oou-sami-frasheri': c('missing', 'Годишна програма не е пронајдена на прочитаните страници.', 'No annual programme was found on the pages read.'),
    'kg-filizi': c('na', 'Членот важи за основните училишта, не за градинки.', 'The article applies to primary schools, not kindergartens.') } },
  { id: 'selfeval', basis: O130, short: { mk: 'Самоевалуација', en: 'Self-evaluation' }, what: { mk: 'Резултатите од самоевалуацијата: на интернет-страницата на училиштето и на општината', en: 'Self-evaluation results: on the school’s and the municipality’s websites' }, cells: {
    'oou-dituria': c('partly', 'Датотеки за 2022–2024 се на сајтот на училиштето. На сајтот на општината не е пронајдена.', 'Files for 2022–2024 are on the school’s site. None was found on the municipality’s site.'),
    'oou-bajram-shabani': c('unchecked', 'Објавени се документи по подрачја на квалитет (април 2025); не се отворени за да се види дали се самоевалуацијата.', 'Documents by area of quality are published (April 2025); they were not opened to see whether they are the self-evaluation.'),
    'oou-emin-duraku': c('unchecked', 'Адресата што ја наведува општината не се отвора (доменот не е пронајден); ништо не е прочитано.', 'The address the municipality gives does not open (the domain was not found); nothing was read.'),
    'oou-ibe-palikuqa': c('partly', 'Самоевалуација за 2024–2026 е на сајтот на училиштето. На сајтот на општината не е пронајдена.', 'A self-evaluation for 2024–2026 is on the school’s site. None was found on the municipality’s site.'),
    'oou-drita': c('unchecked', 'Адресата што ја наведува општината не се отвора (доменот не е пронајден); ништо не е прочитано.', 'The address the municipality gives does not open (the domain was not found); nothing was read.'),
    'oou-faik-konica': c('missing', 'Резултати не се пронајдени на прочитаните страници.', 'No results were found on the pages read.'),
    'oou-bedri-tairi': c('partly', 'Датотеки за самоевалуација (април 2025) се на сајтот на училиштето. На сајтот на општината не е пронајдена.', 'Self-evaluation files (April 2025) are on the school’s site. None was found on the municipality’s site.'),
    'oou-sami-frasheri': c('missing', 'Резултати не се пронајдени на прочитаните страници.', 'No results were found on the pages read.'),
    'kg-filizi': c('na', 'Членот важи за основните училишта, не за градинки.', 'The article applies to primary schools, not kindergartens.') } },
  { id: 'extra', basis: O33, short: { mk: 'Додатна настава', en: 'Extra classes' }, what: { mk: 'Месечен распоред за додатна и дополнителна настава, на огласна табла и на интернет-страницата', en: 'A monthly timetable of extra and remedial classes, on a noticeboard and the website' }, cells: {
    'oou-dituria': c('missing', 'Распоред не е пронајден на прочитаните страници.', 'No timetable was found on the pages read.'),
    'oou-bajram-shabani': c('missing', 'Распоред не е пронајден на прочитаните страници.', 'No timetable was found on the pages read.'),
    'oou-emin-duraku': c('unchecked', 'Адресата што ја наведува општината не се отвора (доменот не е пронајден); ништо не е прочитано.', 'The address the municipality gives does not open (the domain was not found); nothing was read.'),
    'oou-ibe-palikuqa': c('missing', 'Распоред не е пронајден на прочитаните страници.', 'No timetable was found on the pages read.'),
    'oou-drita': c('unchecked', 'Адресата што ја наведува општината не се отвора (доменот не е пронајден); ништо не е прочитано.', 'The address the municipality gives does not open (the domain was not found); nothing was read.'),
    'oou-faik-konica': c('missing', 'Распоред не е пронајден на прочитаните страници.', 'No timetable was found on the pages read.'),
    'oou-bedri-tairi': c('missing', 'Распоред не е пронајден на прочитаните страници.', 'No timetable was found on the pages read.'),
    'oou-sami-frasheri': c('missing', 'Распоред не е пронајден на прочитаните страници.', 'No timetable was found on the pages read.'),
    'kg-filizi': c('na', 'Членот важи за основните училишта, не за градинки.', 'The article applies to primary schools, not kindergartens.') } },
  { id: 'accounts', basis: Z10, short: { mk: 'Буџет и сметка', en: 'Budget and account' }, what: { mk: 'Годишен буџет (финансиски план) и завршна сметка', en: 'Annual budget (financial plan) and final account' }, cells: {
    'oou-dituria': c('missing', 'Буџет или завршна сметка не се пронајдени на прочитаните страници.', 'No budget or final account was found on the pages read.'),
    'oou-bajram-shabani': c('partly', 'Завршна сметка за 2025; финансиски план не е пронајден.', 'A final account for 2025; no financial plan was found.'),
    'oou-emin-duraku': c('unchecked', 'Адресата што ја наведува општината не се отвора (доменот не е пронајден); ништо не е прочитано.', 'The address the municipality gives does not open (the domain was not found); nothing was read.'),
    'oou-ibe-palikuqa': c('missing', 'Има квартален извештај за успехот, но не и буџет или завршна сметка.', 'There is a quarterly report on results, but no budget or final account.'),
    'oou-drita': c('unchecked', 'Адресата што ја наведува општината не се отвора (доменот не е пронајден); ништо не е прочитано.', 'The address the municipality gives does not open (the domain was not found); nothing was read.'),
    'oou-faik-konica': c('partly', 'Завршна сметка за 2024; финансиски план не е пронајден.', 'A final account for 2024; no financial plan was found.'),
    'oou-bedri-tairi': c('partly', 'Завршна сметка за 2025; финансиски план не е пронајден.', 'A final account for 2025; no financial plan was found.'),
    'oou-sami-frasheri': c('missing', 'Буџет или завршна сметка не се пронајдени на прочитаните страници.', 'No budget or final account was found on the pages read.'),
    'kg-filizi': c('unchecked', 'Адресата што ја наведува општината не се отвора (доменот не е пронајден); ништо не е прочитано.', 'The address the municipality gives does not open (the domain was not found); nothing was read.') } },
]
