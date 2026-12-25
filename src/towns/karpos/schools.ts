import type { SchoolDuty, SchoolStatus, T } from '../../town/types'

/**
 * What the law says a school must publish, held against the websites of Karpoš's ten municipal primary schools (read 29 Nov 2026:
 * up to 45 pages of each site, menus first, and 68 current files they link to; files on Google Drive were not opened). Added in the full-depth reading, NOT yet reviewed.
 * Articles 33(1), 49(11), 129, 130(1) and 159 of the Law on Primary Education were re-read on 29 Nov 2026 in the consolidated
 * text of May 2025 (amendments to 74/2025); later amendments (250/25, 111/26) were not checked. "Absent" means not found on the school's own
 * pages that were read; it does not mean it exists nowhere. No names of people are copied.
 */
export type SchoolId = 'oou-pisevski' | 'oou-bratstvo' | 'oou-trena' | 'oou-tasevski' | 'oou-cernodrinski' | 'oou-dimov' | 'oou-komenski' | 'oou-trpovski' | 'oou-arsov' | 'oou-htkarpos'
type Cell = SchoolDuty['cells'][string]

const Z9: T = { mk: 'Законот за слободен пристап до информации од јавен карактер, чл. 9', en: 'Law on Free Access to Public Information, Art. 9' }
const Z10: T = { mk: 'Законот за слободен пристап до информации од јавен карактер, чл. 10(1)', en: 'Law on Free Access to Public Information, Art. 10(1)' }
const ZU: T = { mk: 'Законот за заштита на укажувачи, чл. 4', en: 'Law on the Protection of Whistleblowers, Art. 4' }
const O49: T = { mk: 'Законот за основното образование, чл. 49(11)', en: 'Law on Primary Education, Art. 49(11)' }
const O33: T = { mk: 'Законот за основното образование, чл. 33(1)', en: 'Law on Primary Education, Art. 33(1)' }
const O130: T = { mk: 'Законот за основното образование, чл. 130(1)', en: 'Law on Primary Education, Art. 130(1)' }
const O159: T = { mk: 'Законот за основното образование, чл. 159', en: 'Law on Primary Education, Art. 159' }

const c = (s: SchoolStatus, mk: string, en: string): Cell => ({ s, note: { mk, en } })

export const SCHOOL_DUTIES: (SchoolDuty & { cells: Record<SchoolId, Cell> })[] = [
  { id: 'contact', basis: Z10, short: { mk: 'Контакт', en: 'Contact' }, what: { mk: 'Основни податоци за контакт: назив, адреса, телефон, е-пошта, веб-страница', en: 'Basic contact data: name, address, telephone, e-mail, website' }, cells: {
    'oou-pisevski': c('partly', 'Телефон на сајтот; на „Контакт“ има карта што не се вчитува правилно и формулар, без адреса и е-пошта.', 'A telephone is on the site; the contact page has a map that does not load properly and a form, with no address or e-mail.'),
    'oou-bratstvo': c('partly', 'Телефон и сандаче на yahoo.com; адреса не е пронајдена на прочитаните страници.', 'A telephone and a yahoo.com mailbox; no street address was found on the pages read.'),
    'oou-trena': c('partly', 'Адреса, телефон и сандаче на gmail.com.', 'Address, telephone and a gmail.com mailbox.'),
    'oou-tasevski': c('present', 'Адреса, телефон и две е-пошти (schools.mk и yahoo.com).', 'Address, telephone and two e-mail addresses (schools.mk and yahoo.com).'),
    'oou-cernodrinski': c('partly', 'Адреса, телефон и сандаче на yahoo.com.', 'Address, telephone and a yahoo.com mailbox.'),
    'oou-dimov': c('partly', 'Адреса и телефон; е-пошта не е пронајдена на прочитаните страници.', 'Address and telephone; no e-mail address was found on the pages read.'),
    'oou-komenski': c('partly', 'Адреса и телефон на „Контакт“, без е-пошта таму; е-пошта има на страницата со повици.', 'Address and telephone on the contact page, with no e-mail there; addresses appear on the calls page.'),
    'oou-trpovski': c('partly', 'Адреса и телефон; на „Контакт“ нема е-пошта на училиштето (има на „Лична карта“).', 'Address and telephone; the contact page has no e-mail of the school itself (the profile page has one).'),
    'oou-arsov': c('present', 'Телефон и е-пошта на schools.mk; адресата е на другите страници.', 'Telephone and a schools.mk e-mail; the address is on other pages.'),
    'oou-htkarpos': c('partly', 'Адреса и телефон; на „Контакт“ нема е-пошта.', 'Address and telephone; no e-mail on the contact page.') } },
  { id: 'staff', basis: Z10, short: { mk: 'Список на вработени', en: 'Staff list' }, what: { mk: 'Список на вработени со позиција, службена е-пошта и телефон', en: 'A list of staff with position, official e-mail and telephone' }, cells: {
    'oou-pisevski': c('missing', 'Страницата „Наставен кадар“ нема список.', 'The “Teaching staff” page has no list.'),
    'oou-bratstvo': c('missing', 'Страницата „Вработени“ е празна.', 'The “Staff” page is empty.'),
    'oou-trena': c('partly', 'Раководно лице и линк до список; датотеката не е отворена.', 'The head and a link to a list; the file was not opened.'),
    'oou-tasevski': c('partly', 'Имиња и функции; без е-пошта или телефон.', 'Names and roles; no e-mail or telephone.'),
    'oou-cernodrinski': c('partly', 'Имиња и функции; без е-пошта или телефон.', 'Names and roles; no e-mail or telephone.'),
    'oou-dimov': c('partly', 'Табели со имиња и паралелки; без е-пошта или телефон.', 'Tables of names and classes; no e-mail or telephone.'),
    'oou-komenski': c('partly', 'Имиња и функции; без е-пошта или телефон.', 'Names and roles; no e-mail or telephone.'),
    'oou-trpovski': c('present', 'Линкови до список на вработени и до е-пошти; датотеките не се отворени.', 'Links to a staff list and to e-mail addresses; the files were not opened.'),
    'oou-arsov': c('partly', 'Страницата „Наставен кадар“ нуди датотека, а „Административен кадар“ прикажува само адреса; во датотеката со податоци за вработените нема е-пошта ни телефон.', '“Teaching staff” offers a file, and “Administrative staff” shows only the address; the file of staff data has no e-mail or telephone.'),
    'oou-htkarpos': c('partly', 'Имиња и функции; без е-пошта или телефон.', 'Names and roles; no e-mail or telephone.') } },
  { id: 'officer', basis: Z10, short: { mk: 'Лице за информации', en: 'Information officer' }, what: { mk: 'Контакт на службеното лице за посредување со информации', en: 'Contact of the information officer' }, cells: {
    'oou-pisevski': c('missing', 'Не е пронајдено.', 'Not found.'),
    'oou-bratstvo': c('missing', 'Не е пронајдено.', 'Not found.'),
    'oou-trena': c('present', 'Наведено лице со телефон и е-пошта (сандаче на yahoo.com).', 'A person is named with telephone and e-mail (a yahoo.com mailbox).'),
    'oou-tasevski': c('missing', 'Не е пронајдено.', 'Not found.'),
    'oou-cernodrinski': c('present', 'Наведено лице со телефон и е-пошта (сандаче на gmail.com).', 'A person is named with telephone and e-mail (a gmail.com mailbox).'),
    'oou-dimov': c('missing', 'Не е пронајдено.', 'Not found.'),
    'oou-komenski': c('missing', 'Не е пронајдено.', 'Not found.'),
    'oou-trpovski': c('partly', 'Наведено е само име, без телефон или е-пошта на тоа лице.', 'Only a name is given, with no telephone or e-mail for that person.'),
    'oou-arsov': c('present', 'Наведено лице со телефон и е-пошта.', 'A person is named with telephone and e-mail.'),
    'oou-htkarpos': c('missing', 'Не е пронајдено.', 'Not found.') } },
  { id: 'list', basis: Z9, short: { mk: 'Листа на информации', en: 'List of information' }, what: { mk: 'Листа на информации со кои располага, редовно ажурирана', en: 'A list of the information it holds, kept up to date' }, cells: {
    'oou-pisevski': c('missing', 'Не е пронајдено.', 'Not found.'),
    'oou-bratstvo': c('missing', 'Не е пронајдено.', 'Not found.'),
    'oou-trena': c('partly', 'Има страница со список на информации и линкови; не пишува кога е ажурирана.', 'There is a page with a list of information and links; it does not say when it was updated.'),
    'oou-tasevski': c('missing', 'Не е пронајдено.', 'Not found.'),
    'oou-cernodrinski': c('partly', 'Има страница со список на информации и линкови; не пишува кога е ажурирана.', 'There is a page with a list of information and links; it does not say when it was updated.'),
    'oou-dimov': c('missing', 'Не е пронајдено.', 'Not found.'),
    'oou-komenski': c('missing', 'Не е пронајдено.', 'Not found.'),
    'oou-trpovski': c('partly', 'Има страница со список на информации и линкови; не пишува кога е ажурирана.', 'There is a page with a list of information and links; it does not say when it was updated.'),
    'oou-arsov': c('missing', 'Не е пронајдено.', 'Not found.'),
    'oou-htkarpos': c('missing', 'Не е пронајдено.', 'Not found.') } },
  { id: 'whistle', basis: ZU, short: { mk: 'Заштитено пријавување', en: 'Protected reporting' }, what: { mk: 'Контакт на лицето за заштитено внатрешно пријавување (или на раководното лице, ако нема овластено лице)', en: 'Contact of the person for protected internal reporting (or the head, where there is none appointed)' }, cells: {
    'oou-pisevski': c('missing', 'Не е пронајдено.', 'Not found.'),
    'oou-bratstvo': c('missing', 'Не е пронајдено.', 'Not found.'),
    'oou-trena': c('present', 'Наведено лице со телефон и е-пошта (сандаче на gmail.com).', 'A person is named with telephone and e-mail (a gmail.com mailbox).'),
    'oou-tasevski': c('missing', 'Не е пронајдено.', 'Not found.'),
    'oou-cernodrinski': c('missing', 'Страницата прикажува образец: „Име Презиме“, 070 000 000, primer@gmail.com.', 'The page shows a template: “Name Surname”, 070 000 000, primer@gmail.com (“primer” means “example”).'),
    'oou-dimov': c('missing', 'Не е пронајдено.', 'Not found.'),
    'oou-komenski': c('missing', 'Не е пронајдено.', 'Not found.'),
    'oou-trpovski': c('missing', 'Линкот за ова води до страница без таков контакт.', 'The link for this leads to a page without such a contact.'),
    'oou-arsov': c('missing', 'Не е пронајдено.', 'Not found.'),
    'oou-htkarpos': c('missing', 'Не е пронајдено.', 'Not found.') } },
  { id: 'programme', basis: Z10, short: { mk: 'Годишна програма', en: 'Annual programme' }, what: { mk: 'Годишна програма (план) за работа, за тековната учебна година', en: 'The annual work programme (plan) for the current school year' }, cells: {
    'oou-pisevski': c('present', 'Годишна програма 2026/2027.', 'Annual programme 2026/27.'),
    'oou-bratstvo': c('partly', 'Најновата пронајдена е за 2025/2026.', 'The newest found is for 2025/26.'),
    'oou-trena': c('present', 'Годишна програма 2026/2027.', 'Annual programme 2026/27.'),
    'oou-tasevski': c('partly', 'Најновата пронајдена е за 2025/2026 (вградена на страницата „Документи“).', 'The newest found is for 2025/26 (embedded on the “Documents” page).'),
    'oou-cernodrinski': c('present', 'Годишна програма 2026/2027 (на Google Drive).', 'Annual programme 2026/27 (on Google Drive).'),
    'oou-dimov': c('partly', 'Најновата пронајдена е за 2025/2026.', 'The newest found is for 2025/26.'),
    'oou-komenski': c('partly', 'Најновата пронајдена е за 2025/2026.', 'The newest found is for 2025/26.'),
    'oou-trpovski': c('present', 'Годишна програма 2026/2027.', 'Annual programme 2026/27.'),
    'oou-arsov': c('partly', 'Најновата пронајдена е за 2024/2025.', 'The newest found is for 2024/25.'),
    'oou-htkarpos': c('present', 'Годишна програма 2026/2027.', 'Annual programme 2026/27.') } },
  { id: 'parents', basis: O49, short: { mk: 'Програмата на интернет', en: 'Programme online' }, what: { mk: 'Годишната програма: да се објави на интернет-страницата на училиштето', en: 'The annual programme: published on the school’s website' }, cells: {
    'oou-pisevski': c('present', 'Годишна програма 2026/2027.', 'Annual programme 2026/27.'),
    'oou-bratstvo': c('partly', 'Најновата пронајдена е за 2025/2026.', 'The newest found is for 2025/26.'),
    'oou-trena': c('present', 'Годишна програма 2026/2027.', 'Annual programme 2026/27.'),
    'oou-tasevski': c('partly', 'Најновата пронајдена е за 2025/2026 (вградена на страницата „Документи“).', 'The newest found is for 2025/26 (embedded on the “Documents” page).'),
    'oou-cernodrinski': c('present', 'Годишна програма 2026/2027 (на Google Drive).', 'Annual programme 2026/27 (on Google Drive).'),
    'oou-dimov': c('partly', 'Најновата пронајдена е за 2025/2026.', 'The newest found is for 2025/26.'),
    'oou-komenski': c('partly', 'Најновата пронајдена е за 2025/2026.', 'The newest found is for 2025/26.'),
    'oou-trpovski': c('present', 'Годишна програма 2026/2027.', 'Annual programme 2026/27.'),
    'oou-arsov': c('partly', 'Најновата пронајдена е за 2024/2025.', 'The newest found is for 2024/25.'),
    'oou-htkarpos': c('present', 'Годишна програма 2026/2027.', 'Annual programme 2026/27.') } },
  { id: 'selfeval', basis: O130, short: { mk: 'Самоевалуација', en: 'Self-evaluation' }, what: { mk: 'Резултатите од самоевалуацијата: на интернет-страницата на училиштето и на општината', en: 'Self-evaluation results: on the school’s website and the municipality’s' }, cells: {
    'oou-pisevski': c('partly', 'Самоевалуација 2024–2026 е на страницата на училиштето; на страницата на општината не е најдена по име.', 'A 2024–2026 self-evaluation is on the school’s site; none was found by name on the municipality’s.'),
    'oou-bratstvo': c('partly', 'Самоевалуација 2023–2025 е на страницата на училиштето; на страницата на општината не е најдена по име.', 'A 2023–2025 self-evaluation is on the school’s site; none was found by name on the municipality’s.'),
    'oou-trena': c('partly', 'Самоевалуација 2024–2026 е на страницата на училиштето; на страницата на општината не е најдена по име.', 'A 2024–2026 self-evaluation is on the school’s site; none was found by name on the municipality’s.'),
    'oou-tasevski': c('partly', 'Самоевалуација 2024–2026 е на страницата на училиштето; на страницата на општината не е најдена по име.', 'A 2024–2026 self-evaluation is on the school’s site; none was found by name on the municipality’s.'),
    'oou-cernodrinski': c('partly', 'Самоевалуација 2024–2026 е на страницата на училиштето; на страницата на општината не е најдена по име.', 'A 2024–2026 self-evaluation is on the school’s site; none was found by name on the municipality’s.'),
    'oou-dimov': c('partly', 'Самоевалуација 2023–2025 е на страницата на училиштето; на страницата на општината не е најдена по име.', 'A 2023–2025 self-evaluation is on the school’s site; none was found by name on the municipality’s.'),
    'oou-komenski': c('partly', 'Самоевалуација 2022–2024 е на страницата на училиштето; на страницата на општината не е најдена по име.', 'A 2022–2024 self-evaluation is on the school’s site; none was found by name on the municipality’s.'),
    'oou-trpovski': c('partly', 'Самоевалуација 2023–2025 е на страницата на училиштето; на страницата на општината не е најдена по име.', 'A 2023–2025 self-evaluation is on the school’s site; none was found by name on the municipality’s.'),
    'oou-arsov': c('partly', 'Самоевалуација 2022–2024 е на страницата на училиштето; на страницата на општината не е најдена по име.', 'A 2022–2024 self-evaluation is on the school’s site; none was found by name on the municipality’s.'),
    'oou-htkarpos': c('partly', 'Самоевалуација 2023–2025 е на страницата на училиштето; на страницата на општината не е најдена по име.', 'A 2023–2025 self-evaluation is on the school’s site; none was found by name on the municipality’s.') } },
  { id: 'extra', basis: O33, short: { mk: 'Додатна настава', en: 'Extra classes' }, what: { mk: 'Месечен распоред за додатна и дополнителна настава, на огласна табла и на интернет-страницата', en: 'A monthly timetable for additional and supplementary classes, on the notice board and the website' }, cells: {
    'oou-pisevski': c('present', 'Распоред за 2026/2027.', 'A timetable for 2026/27.'),
    'oou-bratstvo': c('partly', 'Најновиот пронајден е за 2025/2026.', 'The newest found is for 2025/26.'),
    'oou-trena': c('present', 'План за 2026/27.', 'A plan for 2026/27.'),
    'oou-tasevski': c('partly', 'Најновиот пронајден е за 2025/2026.', 'The newest found is for 2025/26.'),
    'oou-cernodrinski': c('present', 'Распоред за 2026/2027.', 'A timetable for 2026/27.'),
    'oou-dimov': c('missing', 'Страницата „Додатна настава“ ја опишува наставата, без месечен распоред.', 'The “Additional classes” page describes the classes, with no monthly timetable.'),
    'oou-komenski': c('partly', 'Најновиот пронајден е за 2025/2026.', 'The newest found is for 2025/26.'),
    'oou-trpovski': c('partly', 'Има линк за распоред; датотеката и месецот не се проверени.', 'There is a link to a timetable; the file and the month were not checked.'),
    'oou-arsov': c('partly', 'Има страници за дополнителна и додатна настава; распоред за 2026/27 не е пронајден.', 'There are pages on these classes; no 2026/27 timetable was found.'),
    'oou-htkarpos': c('present', 'Распоред за 2026/27.', 'A timetable for 2026/27.') } },
  { id: 'accounts', basis: Z10, short: { mk: 'Буџет и сметка', en: 'Budget and accounts' }, what: { mk: 'Годишен буџет (финансиски план) и завршна сметка', en: 'The annual budget (financial plan) and the final account' }, cells: {
    'oou-pisevski': c('partly', 'Завршни сметки до 2025; финансиски план не е пронајден.', 'Final accounts up to 2025; no financial plan found.'),
    'oou-bratstvo': c('partly', 'Завршни сметки до 2025 (скенирани, без текст); финансиски план не е пронајден.', 'Final accounts up to 2025 (scans with no text); no financial plan found.'),
    'oou-trena': c('partly', 'Завршни сметки до 2025; финансиски план не е пронајден.', 'Final accounts up to 2025; no financial plan found.'),
    'oou-tasevski': c('partly', 'Завршни сметки до 2025; финансиски план не е пронајден.', 'Final accounts up to 2025; no financial plan found.'),
    'oou-cernodrinski': c('partly', 'Завршни сметки до 2025; финансиски план не е пронајден.', 'Final accounts up to 2025; no financial plan found.'),
    'oou-dimov': c('partly', 'Завршни сметки до 2025; финансиски план не е пронајден.', 'Final accounts up to 2025; no financial plan found.'),
    'oou-komenski': c('partly', 'Завршни сметки за 2025 (скенирани, без текст) и постари; финансиски план не е пронајден.', 'Final accounts for 2025 (scans with no text) and older ones; no financial plan found.'),
    'oou-trpovski': c('partly', 'Завршни сметки до 2025; финансиски план не е пронајден.', 'Final accounts up to 2025; no financial plan found.'),
    'oou-arsov': c('partly', 'Завршни сметки до 2024; на страницата пишува дека нема објавени годишни буџети.', 'Final accounts up to 2024; the page says no annual budgets are published.'),
    'oou-htkarpos': c('partly', 'Завршни сметки до 2025; предлог-план на расходите за 2027 (24.12.2026).', 'Final accounts up to 2025; a proposed spending plan for 2027 (24 Dec 2026).') } },
  { id: 'muni', basis: O159, short: { mk: 'Во службениот гласник', en: 'In the official gazette' }, what: { mk: 'Податоците од финансискиот план и завршната сметка на училиштата: општината ги објавува во своето службено гласило', en: 'Data from schools’ financial plans and final accounts: the municipality publishes them in its official gazette' }, cells: {
    'oou-pisevski': c('unchecked', 'Повеќето гласници од 2026 не се пребаруваат; во пребарливиот текст не се пронајдени податоци за училиштата.', 'Most 2026 gazettes cannot be searched; no school figures were found in the text that can be.'),
    'oou-bratstvo': c('unchecked', 'Повеќето гласници од 2026 не се пребаруваат; во пребарливиот текст не се пронајдени податоци за училиштата.', 'Most 2026 gazettes cannot be searched; no school figures were found in the text that can be.'),
    'oou-trena': c('unchecked', 'Повеќето гласници од 2026 не се пребаруваат; во пребарливиот текст не се пронајдени податоци за училиштата.', 'Most 2026 gazettes cannot be searched; no school figures were found in the text that can be.'),
    'oou-tasevski': c('unchecked', 'Повеќето гласници од 2026 не се пребаруваат; во пребарливиот текст не се пронајдени податоци за училиштата.', 'Most 2026 gazettes cannot be searched; no school figures were found in the text that can be.'),
    'oou-cernodrinski': c('unchecked', 'Повеќето гласници од 2026 не се пребаруваат; во пребарливиот текст не се пронајдени податоци за училиштата.', 'Most 2026 gazettes cannot be searched; no school figures were found in the text that can be.'),
    'oou-dimov': c('unchecked', 'Повеќето гласници од 2026 не се пребаруваат; во пребарливиот текст не се пронајдени податоци за училиштата.', 'Most 2026 gazettes cannot be searched; no school figures were found in the text that can be.'),
    'oou-komenski': c('unchecked', 'Повеќето гласници од 2026 не се пребаруваат; во пребарливиот текст не се пронајдени податоци за училиштата.', 'Most 2026 gazettes cannot be searched; no school figures were found in the text that can be.'),
    'oou-trpovski': c('unchecked', 'Повеќето гласници од 2026 не се пребаруваат; во пребарливиот текст не се пронајдени податоци за училиштата.', 'Most 2026 gazettes cannot be searched; no school figures were found in the text that can be.'),
    'oou-arsov': c('unchecked', 'Повеќето гласници од 2026 не се пребаруваат; во пребарливиот текст не се пронајдени податоци за училиштата.', 'Most 2026 gazettes cannot be searched; no school figures were found in the text that can be.'),
    'oou-htkarpos': c('unchecked', 'Повеќето гласници од 2026 не се пребаруваат; во пребарливиот текст не се пронајдени податоци за училиштата.', 'Most 2026 gazettes cannot be searched; no school figures were found in the text that can be.') } },
  { id: 'privacy', basis: { mk: 'Закон за заштита на личните податоци', en: 'Law on the Protection of Personal Data' }, short: { mk: 'Приватност', en: 'Privacy' }, what: { mk: 'Известување за приватност', en: 'A privacy notice' }, cells: {
    'oou-pisevski': c('unchecked', 'Законот не е прочитан; линк за приватност не е пронајден.', 'The law was not read; no privacy link was found.'),
    'oou-bratstvo': c('unchecked', 'Законот не е прочитан; линк за приватност не е пронајден.', 'The law was not read; no privacy link was found.'),
    'oou-trena': c('unchecked', 'Законот не е прочитан; на страницата има политика за приватност.', 'The law was not read; the site has a privacy policy.'),
    'oou-tasevski': c('unchecked', 'Законот не е прочитан; линк за приватност не е пронајден.', 'The law was not read; no privacy link was found.'),
    'oou-cernodrinski': c('unchecked', 'Законот не е прочитан; на страницата има политика за приватност.', 'The law was not read; the site has a privacy policy.'),
    'oou-dimov': c('unchecked', 'Законот не е прочитан; линк за приватност не е пронајден.', 'The law was not read; no privacy link was found.'),
    'oou-komenski': c('unchecked', 'Законот не е прочитан; линк за приватност не е пронајден.', 'The law was not read; no privacy link was found.'),
    'oou-trpovski': c('unchecked', 'Законот не е прочитан; на страницата има политика за приватност.', 'The law was not read; the site has a privacy policy.'),
    'oou-arsov': c('unchecked', 'Законот не е прочитан; линк за приватност не е пронајден.', 'The law was not read; no privacy link was found.'),
    'oou-htkarpos': c('unchecked', 'Законот не е прочитан; линк за приватност не е пронајден.', 'The law was not read; no privacy link was found.') } },
]
