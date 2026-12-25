import type { SchoolDuty, SchoolStatus, T } from '../../town/types'

/**
 * What the law says a school must publish, held against what each of the 22 secondary schools on the City's list publishes on its own website (read 20 Dec 2026).
 * “Missing” means not found on the pages read; “unchecked” means the site could not be read or a file was not opened. Files were not downloaded, so a status rests on the page that lists a file.
 * The duties the primary-education law adds are left out: the secondary-education law in force has not been read. No names are copied.
 * Written by an unattended run, NOT reviewed. The laws and articles are those read for Karpoš on 29 and 30 Nov 2026.
 */
export type SchoolId =
  | 'sugs-nikola-karev'
  | 'sugs-korcagin'
  | 'sugs-josip-broz-tito'
  | 'sugs-mihajlo-pupin'
  | 'sugs-boro-petrusevski'
  | 'sugs-orce-nikolov'
  | 'sugs-koco-racin'
  | 'sugs-pance-arsovski'
  | 'sugs-georgi-dimitrov'
  | 'sugs-vasil-antevski'
  | 'sugs-vlado-tasevski'
  | 'sugs-dimitar-vlahov'
  | 'sugs-braka-miladinovci'
  | 'sugs-zdravko-cvetkovski'
  | 'sugs-arseni-jovkov'
  | 'sugs-lazar-tanev'
  | 'sugs-8-septemvri'
  | 'sugs-cvetan-dimov'
  | 'sugs-karagjozov'
  | 'sugs-zef-ljush-marku'
  | 'sugs-saraj'
  | 'sugs-shaip-jusuf'
type Cell = SchoolDuty['cells'][string]

const Z10: T = { mk: 'Законот за слободен пристап до информации од јавен карактер, чл. 10(1)', en: 'Law on Free Access to Public Information, Art. 10(1)' }
const Z9: T = { mk: 'Законот за слободен пристап до информации од јавен карактер, чл. 9', en: 'Law on Free Access to Public Information, Art. 9' }
const ZU: T = { mk: 'Законот за заштита на укажувачи, чл. 4', en: 'Law on the Protection of Whistleblowers, Art. 4' }

const c = (s: SchoolStatus, mk: string, en: string): Cell => ({ s, note: { mk, en } })

export const SCHOOL_DUTIES: (SchoolDuty & { cells: Record<SchoolId, Cell> })[] = [
  { id: 'contact', basis: Z10, short: { mk: 'Контакт', en: 'Contact' }, what: { mk: 'Основни податоци за контакт: назив, адреса, телефон, е-пошта, веб-страница', en: 'Basic contact data: name, address, telephone, e-mail, website' }, cells: {
    'sugs-nikola-karev': c('partly', 'Адреса и телефон; како е-пошта сандаче на yahoo.com.', 'Address and telephone; a yahoo.com mailbox as the e-mail.'),
    'sugs-korcagin': c('partly', 'Адреса и телефон; службена е-пошта не е пронајдена.', 'Address and telephone; no official e-mail was found.'),
    'sugs-josip-broz-tito': c('unchecked', 'Сајтот одговара со грешка на robots.txt (500), па ништо не е прочитано.', 'The site answers robots.txt with an error (500), so nothing was read.'),
    'sugs-mihajlo-pupin': c('present', 'Адреса, телефон и службена е-пошта.', 'Address, telephone and an official e-mail.'),
    'sugs-boro-petrusevski': c('present', 'Адреса, телефон и службена е-пошта.', 'Address, telephone and an official e-mail.'),
    'sugs-orce-nikolov': c('partly', 'Адреса и службена е-пошта; телефон не е пронајден на страницата за контакт.', 'Address and official e-mail; no telephone was found on the contact page.'),
    'sugs-koco-racin': c('unchecked', 'Наместо сајтот стои известување на давателот дека е суспендиран; ништо не е прочитано.', 'A notice from the host that the site is suspended stands in its place; nothing was read.'),
    'sugs-pance-arsovski': c('partly', 'Телефон; службена е-пошта не е пронајдена на прочитаните страници.', 'A telephone; no official e-mail was found on the pages read.'),
    'sugs-georgi-dimitrov': c('partly', 'Адреса и телефон; службена е-пошта не е пронајдена.', 'Address and telephone; no official e-mail was found.'),
    'sugs-vasil-antevski': c('present', 'Адреса, телефон и службена е-пошта.', 'Address, telephone and an official e-mail.'),
    'sugs-vlado-tasevski': c('present', 'Адреса, телефон и службена е-пошта.', 'Address, telephone and an official e-mail.'),
    'sugs-dimitar-vlahov': c('partly', 'Адреса и телефон; како е-пошта сандаче на yahoo.com.', 'Address and telephone; a yahoo.com mailbox as the e-mail.'),
    'sugs-braka-miladinovci': c('partly', 'Адреса и телефон; како е-пошта сандаче на yahoo.com.', 'Address and telephone; a yahoo.com mailbox as the e-mail.'),
    'sugs-zdravko-cvetkovski': c('partly', 'Адреса и телефон; службена е-пошта не е пронајдена.', 'Address and telephone; no official e-mail was found.'),
    'sugs-arseni-jovkov': c('partly', 'Адреса и телефон; како е-пошта сандаче на yahoo.com.', 'Address and telephone; a yahoo.com mailbox as the e-mail.'),
    'sugs-lazar-tanev': c('present', 'Адреса, телефон и службена е-пошта.', 'Address, telephone and an official e-mail.'),
    'sugs-8-septemvri': c('unchecked', 'Градот не наведува веб-страница и не пронајдовме; ништо не е прочитано.', 'The City gives no website and we found none; nothing was read.'),
    'sugs-cvetan-dimov': c('present', 'Адреса, телефон и службена е-пошта.', 'Address, telephone and an official e-mail.'),
    'sugs-karagjozov': c('present', 'Адреса, телефон и службена е-пошта.', 'Address, telephone and an official e-mail.'),
    'sugs-zef-ljush-marku': c('partly', 'Адреса и телефон; како е-пошта сандаче на yahoo.com.', 'Address and telephone; a yahoo.com mailbox as the e-mail.'),
    'sugs-saraj': c('present', 'Адреса, телефон и службена е-пошта.', 'Address, telephone and an official e-mail.'),
    'sugs-shaip-jusuf': c('present', 'Адреса, телефон и службена е-пошта.', 'Address, telephone and an official e-mail.') } },
  { id: 'staff', basis: Z10, short: { mk: 'Список на вработени', en: 'Staff list' }, what: { mk: 'Список на вработени со позиција, службена е-пошта и телефон', en: 'A list of staff with position, official e-mail and telephone' }, cells: {
    'sugs-nikola-karev': c('partly', 'Имиња и работни места; колоната за е-пошта беше без адреси.', 'Names and posts; the e-mail column showed no addresses.'),
    'sugs-korcagin': c('missing', 'На страницата за вработени е прикажан само директорот.', 'The staff page shows only the director.'),
    'sugs-josip-broz-tito': c('unchecked', 'Сајтот одговара со грешка на robots.txt (500), па ништо не е прочитано.', 'The site answers robots.txt with an error (500), so nothing was read.'),
    'sugs-mihajlo-pupin': c('partly', 'Имиња, предмети или работни места и е-пошта; без телефони.', 'Names, subjects or posts and e-mail; no telephones.'),
    'sugs-boro-petrusevski': c('missing', 'Страницата за наставен кадар е во изградба.', 'The page for teaching staff is under construction.'),
    'sugs-orce-nikolov': c('partly', 'Имиња, предмети или работни места и е-пошта; без телефони.', 'Names, subjects or posts and e-mail; no telephones.'),
    'sugs-koco-racin': c('unchecked', 'Наместо сајтот стои известување на давателот дека е суспендиран; ништо не е прочитано.', 'A notice from the host that the site is suspended stands in its place; nothing was read.'),
    'sugs-pance-arsovski': c('partly', 'Вработените се по активи и групи; без е-пошта или телефон.', 'Staff are shown by subject groups; no e-mail or telephone.'),
    'sugs-georgi-dimitrov': c('partly', 'Имиња и работни места; без е-пошта или телефон.', 'Names and posts; no e-mail or telephone.'),
    'sugs-vasil-antevski': c('partly', 'Имиња, предмети или работни места и е-пошта; без телефони.', 'Names, subjects or posts and e-mail; no telephones.'),
    'sugs-vlado-tasevski': c('partly', 'Имиња и работни места; без е-пошта или телефон.', 'Names and posts; no e-mail or telephone.'),
    'sugs-dimitar-vlahov': c('unchecked', 'Списокот е објавен како слики; не се прочитани.', 'The list is published as pictures; they were not read.'),
    'sugs-braka-miladinovci': c('missing', 'Список не е пронајден на прочитаните страници.', 'No list was found on the pages read.'),
    'sugs-zdravko-cvetkovski': c('partly', 'Имиња и звања; без е-пошта или телефон.', 'Names and titles; no e-mail or telephone.'),
    'sugs-arseni-jovkov': c('missing', 'Страницата за кадар не содржи список.', 'The staff page holds no list.'),
    'sugs-lazar-tanev': c('missing', 'Врската за список на вработени води кон страница што не постои.', 'The link for the staff list leads to a page that does not exist.'),
    'sugs-8-septemvri': c('unchecked', 'Градот не наведува веб-страница и не пронајдовме; ништо не е прочитано.', 'The City gives no website and we found none; nothing was read.'),
    'sugs-cvetan-dimov': c('missing', 'Организациската структура го прикажува само директорот.', 'The organisational structure shows only the director.'),
    'sugs-karagjozov': c('partly', 'Имиња, предмети или работни места и е-пошта; без телефони.', 'Names, subjects or posts and e-mail; no telephones.'),
    'sugs-zef-ljush-marku': c('partly', 'Имиња и работни места; без е-пошта или телефон.', 'Names and posts; no e-mail or telephone.'),
    'sugs-saraj': c('partly', 'Имиња и работни места; без е-пошта или телефон.', 'Names and posts; no e-mail or telephone.'),
    'sugs-shaip-jusuf': c('partly', 'Имиња и работни места; без е-пошта или телефон.', 'Names and posts; no e-mail or telephone.') } },
  { id: 'officer', basis: Z10, short: { mk: 'Лице за информации', en: 'Information officer' }, what: { mk: 'Контакт на службеното лице за посредување со информации', en: 'Contact of the official who handles requests for information' }, cells: {
    'sugs-nikola-karev': c('partly', 'Пишува дека за информации се контактира преку образецот за контакт; лице не е именувано.', 'The page says to ask for information through the contact form; no person is named.'),
    'sugs-korcagin': c('missing', 'Именувано лице не е пронајдено на прочитаните страници.', 'No named officer was found on the pages read.'),
    'sugs-josip-broz-tito': c('unchecked', 'Сајтот одговара со грешка на robots.txt (500), па ништо не е прочитано.', 'The site answers robots.txt with an error (500), so nothing was read.'),
    'sugs-mihajlo-pupin': c('missing', 'Страницата има наслов за службеното лице, без податоци под него.', 'The page has a heading for the officer with nothing under it.'),
    'sugs-boro-petrusevski': c('missing', 'Насловот за службеното лице нема податоци ни врска.', 'The heading for the officer has no data and no link.'),
    'sugs-orce-nikolov': c('present', 'На страницата за контакт се наведени службени лица со службена е-пошта.', 'The contact page names officers with official e-mail addresses.'),
    'sugs-koco-racin': c('unchecked', 'Наместо сајтот стои известување на давателот дека е суспендиран; ништо не е прочитано.', 'A notice from the host that the site is suspended stands in its place; nothing was read.'),
    'sugs-pance-arsovski': c('missing', 'Именувано лице не е пронајдено на прочитаните страници.', 'No named officer was found on the pages read.'),
    'sugs-georgi-dimitrov': c('missing', 'Именувано лице не е пронајдено на прочитаните страници.', 'No named officer was found on the pages read.'),
    'sugs-vasil-antevski': c('present', 'Именувано лице, со телефон или е-пошта.', 'A named person, with a telephone or e-mail.'),
    'sugs-vlado-tasevski': c('missing', 'Именувано лице не е пронајдено на прочитаните страници.', 'No named officer was found on the pages read.'),
    'sugs-dimitar-vlahov': c('present', 'Именувано лице, со телефон или е-пошта.', 'A named person, with a telephone or e-mail.'),
    'sugs-braka-miladinovci': c('missing', 'Именувано лице не е пронајдено на прочитаните страници.', 'No named officer was found on the pages read.'),
    'sugs-zdravko-cvetkovski': c('missing', 'Има годишен извештај за пристапот до информации, но не и контакт на службено лице.', 'There is an annual report on access to information, but no officer’s contact.'),
    'sugs-arseni-jovkov': c('partly', 'Наведени се само општата адреса, телефон и е-пошта на училиштето; лице не е именувано.', 'Only the school’s general address, telephone and e-mail are given; no person is named.'),
    'sugs-lazar-tanev': c('missing', 'Насловот води кон општата страница за контакт, каде лице не е именувано.', 'The heading leads to the general contact page, which names no officer.'),
    'sugs-8-septemvri': c('unchecked', 'Градот не наведува веб-страница и не пронајдовме; ништо не е прочитано.', 'The City gives no website and we found none; nothing was read.'),
    'sugs-cvetan-dimov': c('missing', 'Именувано лице не е пронајдено на прочитаните страници.', 'No named officer was found on the pages read.'),
    'sugs-karagjozov': c('missing', 'Насловот води кон општата страница за контакт, каде лице не е именувано.', 'The heading leads to the general contact page, which names no officer.'),
    'sugs-zef-ljush-marku': c('missing', 'Именувано лице не е пронајдено на прочитаните страници.', 'No named officer was found on the pages read.'),
    'sugs-saraj': c('missing', 'Именувано лице не е пронајдено на прочитаните страници.', 'No named officer was found on the pages read.'),
    'sugs-shaip-jusuf': c('missing', 'Именувано лице не е пронајдено на прочитаните страници.', 'No named officer was found on the pages read.') } },
  { id: 'list', basis: Z9, short: { mk: 'Листа на информации', en: 'List of information' }, what: { mk: 'Листа на информации со кои располага, редовно ажурирана', en: 'A list of the information it holds, kept up to date' }, cells: {
    'sugs-nikola-karev': c('missing', 'Листа не е пронајдена на прочитаните страници.', 'No list was found on the pages read.'),
    'sugs-korcagin': c('missing', 'Листа не е пронајдена на прочитаните страници.', 'No list was found on the pages read.'),
    'sugs-josip-broz-tito': c('unchecked', 'Сајтот одговара со грешка на robots.txt (500), па ништо не е прочитано.', 'The site answers robots.txt with an error (500), so nothing was read.'),
    'sugs-mihajlo-pupin': c('missing', 'Листа не е пронајдена на прочитаните страници.', 'No list was found on the pages read.'),
    'sugs-boro-petrusevski': c('missing', 'Листа не е пронајдена на прочитаните страници.', 'No list was found on the pages read.'),
    'sugs-orce-nikolov': c('missing', 'Листа не е пронајдена на прочитаните страници.', 'No list was found on the pages read.'),
    'sugs-koco-racin': c('unchecked', 'Наместо сајтот стои известување на давателот дека е суспендиран; ништо не е прочитано.', 'A notice from the host that the site is suspended stands in its place; nothing was read.'),
    'sugs-pance-arsovski': c('missing', 'Листа не е пронајдена на прочитаните страници.', 'No list was found on the pages read.'),
    'sugs-georgi-dimitrov': c('missing', 'Листа не е пронајдена на прочитаните страници.', 'No list was found on the pages read.'),
    'sugs-vasil-antevski': c('partly', 'Под насловот „листа на информации“ се наведени документи на училиштето; датум на листата нема.', 'School documents stand under a heading for the list of information; the list is not dated.'),
    'sugs-vlado-tasevski': c('missing', 'Листа не е пронајдена на прочитаните страници.', 'No list was found on the pages read.'),
    'sugs-dimitar-vlahov': c('missing', 'Листа не е пронајдена на прочитаните страници.', 'No list was found on the pages read.'),
    'sugs-braka-miladinovci': c('missing', 'Листа не е пронајдена на прочитаните страници.', 'No list was found on the pages read.'),
    'sugs-zdravko-cvetkovski': c('missing', 'Листа не е пронајдена на прочитаните страници.', 'No list was found on the pages read.'),
    'sugs-arseni-jovkov': c('missing', 'Листа не е пронајдена на прочитаните страници.', 'No list was found on the pages read.'),
    'sugs-lazar-tanev': c('missing', 'Листа не е пронајдена на прочитаните страници.', 'No list was found on the pages read.'),
    'sugs-8-septemvri': c('unchecked', 'Градот не наведува веб-страница и не пронајдовме; ништо не е прочитано.', 'The City gives no website and we found none; nothing was read.'),
    'sugs-cvetan-dimov': c('missing', 'Листа не е пронајдена на прочитаните страници.', 'No list was found on the pages read.'),
    'sugs-karagjozov': c('missing', 'Листа не е пронајдена на прочитаните страници.', 'No list was found on the pages read.'),
    'sugs-zef-ljush-marku': c('missing', 'Листа не е пронајдена на прочитаните страници.', 'No list was found on the pages read.'),
    'sugs-saraj': c('missing', 'Листа не е пронајдена на прочитаните страници.', 'No list was found on the pages read.'),
    'sugs-shaip-jusuf': c('missing', 'Листа не е пронајдена на прочитаните страници.', 'No list was found on the pages read.') } },
  { id: 'whistle', basis: ZU, short: { mk: 'Укажувачи', en: 'Whistleblowing' }, what: { mk: 'Контакт на лицето за заштитено внатрешно пријавување (или на раководното лице, ако нема овластено лице)', en: 'Contact of the person for protected internal reporting (or of the head, if none is authorised)' }, cells: {
    'sugs-nikola-karev': c('missing', 'Насловот води кон општата страница за контакт, каде лице не е наведено.', 'The heading leads to the general contact page, which names no authorised person.'),
    'sugs-korcagin': c('missing', 'Контакт не е пронајден на прочитаните страници.', 'No contact was found on the pages read.'),
    'sugs-josip-broz-tito': c('unchecked', 'Сајтот одговара со грешка на robots.txt (500), па ништо не е прочитано.', 'The site answers robots.txt with an error (500), so nothing was read.'),
    'sugs-mihajlo-pupin': c('missing', 'Контакт не е пронајден на прочитаните страници.', 'No contact was found on the pages read.'),
    'sugs-boro-petrusevski': c('missing', 'Контакт не е пронајден на прочитаните страници.', 'No contact was found on the pages read.'),
    'sugs-orce-nikolov': c('missing', 'Контакт не е пронајден на прочитаните страници.', 'No contact was found on the pages read.'),
    'sugs-koco-racin': c('unchecked', 'Наместо сајтот стои известување на давателот дека е суспендиран; ништо не е прочитано.', 'A notice from the host that the site is suspended stands in its place; nothing was read.'),
    'sugs-pance-arsovski': c('missing', 'Контакт не е пронајден на прочитаните страници.', 'No contact was found on the pages read.'),
    'sugs-georgi-dimitrov': c('missing', 'Контакт не е пронајден на прочитаните страници.', 'No contact was found on the pages read.'),
    'sugs-vasil-antevski': c('present', 'Именувано лице, со телефон или е-пошта.', 'A named person, with a telephone or e-mail.'),
    'sugs-vlado-tasevski': c('missing', 'Контакт не е пронајден на прочитаните страници.', 'No contact was found on the pages read.'),
    'sugs-dimitar-vlahov': c('present', 'Именувано лице, со телефон или е-пошта.', 'A named person, with a telephone or e-mail.'),
    'sugs-braka-miladinovci': c('missing', 'Контакт не е пронајден на прочитаните страници.', 'No contact was found on the pages read.'),
    'sugs-zdravko-cvetkovski': c('missing', 'Контакт не е пронајден на прочитаните страници.', 'No contact was found on the pages read.'),
    'sugs-arseni-jovkov': c('partly', 'Наведени се само општата адреса, телефон и е-пошта на училиштето; овластено лице не е именувано.', 'Only the school’s general address, telephone and e-mail are given; no authorised person is named.'),
    'sugs-lazar-tanev': c('missing', 'Насловот води кон општата страница за контакт, каде лице не е наведено.', 'The heading leads to the general contact page, which names no authorised person.'),
    'sugs-8-septemvri': c('unchecked', 'Градот не наведува веб-страница и не пронајдовме; ништо не е прочитано.', 'The City gives no website and we found none; nothing was read.'),
    'sugs-cvetan-dimov': c('missing', 'Контакт не е пронајден на прочитаните страници.', 'No contact was found on the pages read.'),
    'sugs-karagjozov': c('missing', 'Насловот води кон општата страница за контакт, каде лице не е наведено.', 'The heading leads to the general contact page, which names no authorised person.'),
    'sugs-zef-ljush-marku': c('missing', 'Контакт не е пронајден на прочитаните страници.', 'No contact was found on the pages read.'),
    'sugs-saraj': c('missing', 'Контакт не е пронајден на прочитаните страници.', 'No contact was found on the pages read.'),
    'sugs-shaip-jusuf': c('missing', 'Контакт не е пронајден на прочитаните страници.', 'No contact was found on the pages read.') } },
  { id: 'programme', basis: Z10, short: { mk: 'Годишна програма', en: 'Annual programme' }, what: { mk: 'Годишна програма (план) за работа, за тековната учебна година', en: 'The annual work programme for the current school year' }, cells: {
    'sugs-nikola-karev': c('present', 'Годишна програма за 2026/2027 е објавена.', 'An annual programme for 2026/2027 is published.'),
    'sugs-korcagin': c('missing', 'Годишна програма не е пронајдена на прочитаните страници.', 'No annual programme was found on the pages read.'),
    'sugs-josip-broz-tito': c('unchecked', 'Сајтот одговара со грешка на robots.txt (500), па ништо не е прочитано.', 'The site answers robots.txt with an error (500), so nothing was read.'),
    'sugs-mihajlo-pupin': c('partly', 'Најновата пронајдена годишна програма е за 2025/2026.', 'The newest annual programme found is for 2025/2026.'),
    'sugs-boro-petrusevski': c('present', 'Годишна програма за 2026/2027 е објавена.', 'An annual programme for 2026/2027 is published.'),
    'sugs-orce-nikolov': c('present', 'Годишна програма за 2026/2027 е објавена.', 'An annual programme for 2026/2027 is published.'),
    'sugs-koco-racin': c('unchecked', 'Наместо сајтот стои известување на давателот дека е суспендиран; ништо не е прочитано.', 'A notice from the host that the site is suspended stands in its place; nothing was read.'),
    'sugs-pance-arsovski': c('missing', 'Годишна програма не е пронајдена на прочитаните страници.', 'No annual programme was found on the pages read.'),
    'sugs-georgi-dimitrov': c('missing', 'Годишна програма не е пронајдена на прочитаните страници.', 'No annual programme was found on the pages read.'),
    'sugs-vasil-antevski': c('partly', 'Најновата пронајдена годишна програма е за 2022/2023.', 'The newest annual programme found is for 2022/2023.'),
    'sugs-vlado-tasevski': c('missing', 'Годишна програма не е пронајдена на прочитаните страници.', 'No annual programme was found on the pages read.'),
    'sugs-dimitar-vlahov': c('present', 'Годишна програма за 2026/2027 е објавена.', 'An annual programme for 2026/2027 is published.'),
    'sugs-braka-miladinovci': c('present', 'Годишна програма за 2026/2027 е објавена.', 'An annual programme for 2026/2027 is published.'),
    'sugs-zdravko-cvetkovski': c('present', 'Годишна програма за 2026/2027 е објавена.', 'An annual programme for 2026/2027 is published.'),
    'sugs-arseni-jovkov': c('present', 'Годишна програма за 2026/2027 е објавена.', 'An annual programme for 2026/2027 is published.'),
    'sugs-lazar-tanev': c('partly', 'Најновата пронајдена годишна програма е за 2025/2026.', 'The newest annual programme found is for 2025/2026.'),
    'sugs-8-septemvri': c('unchecked', 'Градот не наведува веб-страница и не пронајдовме; ништо не е прочитано.', 'The City gives no website and we found none; nothing was read.'),
    'sugs-cvetan-dimov': c('partly', 'Најновата пронајдена годишна програма е за 2023/2024.', 'The newest annual programme found is for 2023/2024.'),
    'sugs-karagjozov': c('present', 'Годишна програма за 2026/2027 е објавена.', 'An annual programme for 2026/2027 is published.'),
    'sugs-zef-ljush-marku': c('missing', 'Годишна програма не е пронајдена на прочитаните страници.', 'No annual programme was found on the pages read.'),
    'sugs-saraj': c('partly', 'Најновата пронајдена годишна програма е за 2021/2022.', 'The newest annual programme found is for 2021/2022.'),
    'sugs-shaip-jusuf': c('partly', 'Има врска „годишна програма“; датотеката не е отворена и годината не е утврдена.', 'There is a link to an annual programme; the file was not opened and its year was not established.') } },
  { id: 'accounts', basis: Z10, short: { mk: 'Буџет и сметка', en: 'Budget and account' }, what: { mk: 'Годишен буџет (финансиски план) и завршна сметка', en: 'Annual budget (financial plan) and final account' }, cells: {
    'sugs-nikola-karev': c('partly', 'Завршна сметка за 2025; финансиски план не е пронајден.', 'A final account for 2025; no financial plan was found.'),
    'sugs-korcagin': c('missing', 'Буџет или завршна сметка не се пронајдени на прочитаните страници.', 'No budget or final account was found on the pages read.'),
    'sugs-josip-broz-tito': c('unchecked', 'Сајтот одговара со грешка на robots.txt (500), па ништо не е прочитано.', 'The site answers robots.txt with an error (500), so nothing was read.'),
    'sugs-mihajlo-pupin': c('partly', 'Под насловот за буџет и завршна сметка стојат датотеки за 2025; не се отворени.', 'Files for 2025 are under the heading for budget and final account; they were not opened.'),
    'sugs-boro-petrusevski': c('partly', 'Датотеки под насловот за буџет и завршна сметка; не се отворени и годините не се утврдени.', 'Files are under the heading for budget and final account; they were not opened and their years were not established.'),
    'sugs-orce-nikolov': c('partly', 'Завршна сметка за 2025; финансиски план не е пронајден.', 'A final account for 2025; no financial plan was found.'),
    'sugs-koco-racin': c('unchecked', 'Наместо сајтот стои известување на давателот дека е суспендиран; ништо не е прочитано.', 'A notice from the host that the site is suspended stands in its place; nothing was read.'),
    'sugs-pance-arsovski': c('partly', 'Завршна сметка за 2025; финансиски план не е пронајден.', 'A final account for 2025; no financial plan was found.'),
    'sugs-georgi-dimitrov': c('partly', 'Завршна сметка за 2023; финансиски план не е пронајден.', 'A final account for 2023; no financial plan was found.'),
    'sugs-vasil-antevski': c('partly', 'Завршна сметка за 2022; финансиски план не е пронајден.', 'A final account for 2022; no financial plan was found.'),
    'sugs-vlado-tasevski': c('partly', 'Страница „завршни сметки“ со датотеки поставени во 2025; не се отворени. Финансиски план не е пронајден.', 'A page of final accounts with files uploaded in 2025; they were not opened. No financial plan was found.'),
    'sugs-dimitar-vlahov': c('partly', 'Завршна сметка за 2025; финансиски план не е пронајден.', 'A final account for 2025; no financial plan was found.'),
    'sugs-braka-miladinovci': c('partly', 'Завршна сметка за 2025; финансиски план не е пронајден.', 'A final account for 2025; no financial plan was found.'),
    'sugs-zdravko-cvetkovski': c('partly', 'Завршна сметка за 2025; финансиски план не е пронајден.', 'A final account for 2025; no financial plan was found.'),
    'sugs-arseni-jovkov': c('partly', 'Завршна сметка за 2025; финансиски план не е пронајден.', 'A final account for 2025; no financial plan was found.'),
    'sugs-lazar-tanev': c('partly', 'Завршна сметка за 2025; финансиски план не е пронајден.', 'A final account for 2025; no financial plan was found.'),
    'sugs-8-septemvri': c('unchecked', 'Градот не наведува веб-страница и не пронајдовме; ништо не е прочитано.', 'The City gives no website and we found none; nothing was read.'),
    'sugs-cvetan-dimov': c('missing', 'Буџет или завршна сметка не се пронајдени на прочитаните страници.', 'No budget or final account was found on the pages read.'),
    'sugs-karagjozov': c('partly', 'Завршна сметка за 2022; финансиски план не е пронајден.', 'A final account for 2022; no financial plan was found.'),
    'sugs-zef-ljush-marku': c('partly', 'Завршна сметка за 2024; финансиски план не е пронајден.', 'A final account for 2024; no financial plan was found.'),
    'sugs-saraj': c('partly', 'Завршна сметка за 2025; финансиски план не е пронајден.', 'A final account for 2025; no financial plan was found.'),
    'sugs-shaip-jusuf': c('partly', 'Завршна сметка за 2025; финансиски план не е пронајден.', 'A final account for 2025; no financial plan was found.') } },
]
