import type { SchoolDuty, SchoolStatus, T } from '../../town/types'

/**
 * What the law says a school must publish, held against what the municipality's own pages say about its six primary schools and its kindergarten
 * (read 18 Dec 2026). Only two duties are filled so far: the contact data on the municipality's page and the school's own website address.
 * The schools' own websites were opened only as far as their home pages answered; the rest is "unchecked" until piece 9b. "Absent" would mean not found
 * on the pages read, not that it exists nowhere. No names of people are copied.
 */
export type SchoolId = 'oou-milosevski' | 'oou-krcovski' | 'oou-gpetrov' | 'oou-pindzur' | 'oou-berovski' | 'oou-acev' | 'jodg-rositsa'
type Cell = SchoolDuty['cells'][string]

const Z10: T = { mk: 'Законот за слободен пристап до информации од јавен карактер, чл. 10(1)', en: 'Law on Free Access to Public Information, Art. 10(1)' }
const Z9: T = { mk: 'Законот за слободен пристап до информации од јавен карактер, чл. 9', en: 'Law on Free Access to Public Information, Art. 9' }
const ZU: T = { mk: 'Законот за заштита на укажувачи, чл. 4', en: 'Law on the Protection of Whistleblowers, Art. 4' }
const O49: T = { mk: 'Законот за основното образование, чл. 49(11)', en: 'Law on Primary Education, Art. 49(11)' }

const c = (s: SchoolStatus, mk: string, en: string): Cell => ({ s, note: { mk, en } })
const U = c('unchecked', 'Не е проверено на сајтот на училиштето (следува).', 'Not checked on the school’s own site (to follow).')
const all = (cell: Cell): Record<SchoolId, Cell> => ({ 'oou-milosevski': cell, 'oou-krcovski': cell, 'oou-gpetrov': cell, 'oou-pindzur': cell, 'oou-berovski': cell, 'oou-acev': cell, 'jodg-rositsa': cell })

export const SCHOOL_DUTIES: (SchoolDuty & { cells: Record<SchoolId, Cell> })[] = [
  { id: 'contact', basis: Z10, short: { mk: 'Контакт', en: 'Contact' }, what: { mk: 'Основни податоци за контакт: назив, адреса, телефон, е-пошта', en: 'Basic contact data: name, address, telephone, e-mail' }, cells: {
    'oou-milosevski': c('present', 'Страницата на општината има адреса, два телефона и е-пошта на schools.mk.', 'The municipality’s page has an address, two telephones and an e-mail on schools.mk.'),
    'oou-krcovski': c('present', 'Страницата на општината има адреса, два телефона и е-пошта на schools.mk.', 'The municipality’s page has an address, two telephones and an e-mail on schools.mk.'),
    'oou-gpetrov': c('present', 'Страницата на општината има адреса, два телефона и е-пошта на schools.mk.', 'The municipality’s page has an address, two telephones and an e-mail on schools.mk.'),
    'oou-pindzur': c('present', 'Страницата на општината има адреса, телефон и е-пошта на schools.mk.', 'The municipality’s page has an address, a telephone and an e-mail on schools.mk.'),
    'oou-berovski': c('present', 'Страницата на општината има адреса, два телефона и е-пошта на schools.mk.', 'The municipality’s page has an address, two telephones and an e-mail on schools.mk.'),
    'oou-acev': c('present', 'Страницата на општината има адреса, два телефона и е-пошта на schools.mk.', 'The municipality’s page has an address, two telephones and an e-mail on schools.mk.'),
    'jodg-rositsa': c('partly', 'Адреса и телефон; е-поштата е на бесплатен приватен сервис (yahoo.com), не службена адреса (наод 24).', 'Address and telephone; the e-mail is on a free private service (yahoo.com), not an official address (finding 24).') } },
  { id: 'website', basis: Z10, short: { mk: 'Веб-страница', en: 'Website' }, what: { mk: 'Веб-страница што се отвора, на адресата што ја објавува општината', en: 'A website that opens, at the address the municipality publishes' }, cells: {
    'oou-milosevski': c('partly', 'Адресата со .мкд се отвора; на страницата на општината стои и адреса на blogspot напишана „httpss://“ (наод 19).', 'The .мкд address opens; the municipality’s page also gives a blogspot address written “httpss://” (finding 19).'),
    'oou-krcovski': c('present', 'Адресата се отвора.', 'The address opens.'),
    'oou-gpetrov': c('missing', 'Адресата со .мкд не се наоѓа во DNS од овој компјутер (наод 19).', 'The .мкд address is not found in DNS from this computer (finding 19).'),
    'oou-pindzur': c('missing', 'Адресата ooustrasopindzur.mk не се наоѓа во DNS од овој компјутер (наод 19).', 'The address ooustrasopindzur.mk is not found in DNS from this computer (finding 19).'),
    'oou-berovski': c('missing', 'Страницата на општината пишува „httpss://www.dpgb.edu.mk/“ без линк; адресата не се наоѓа во DNS од овој компјутер (наод 19).', 'The municipality’s page writes “httpss://www.dpgb.edu.mk/” with no link; the address is not found in DNS from this computer (finding 19).'),
    'oou-acev': c('present', 'Адресата се отвора.', 'The address opens.'),
    'jodg-rositsa': c('present', 'Адресата се отвора.', 'The address opens.') } },
  { id: 'officer', basis: Z10, short: { mk: 'Лице за информации', en: 'Information officer' }, what: { mk: 'Контакт на службеното лице за посредување со информации', en: 'Contact of the information officer' }, cells: all(U) },
  { id: 'list', basis: Z9, short: { mk: 'Листа на информации', en: 'List of information' }, what: { mk: 'Листа на информации од јавен карактер', en: 'A list of public information' }, cells: all(U) },
  { id: 'whistle', basis: ZU, short: { mk: 'Укажувачи', en: 'Whistleblowers' }, what: { mk: 'Контакт на лицето за заштитено внатрешно пријавување', en: 'Contact of the person for protected internal reporting' }, cells: all(U) },
  { id: 'programme', basis: O49, short: { mk: 'Годишна програма', en: 'Annual programme' }, what: { mk: 'Годишна програма за работа за тековната учебна година', en: 'The annual programme for this school year' }, cells: all(U) },
]
