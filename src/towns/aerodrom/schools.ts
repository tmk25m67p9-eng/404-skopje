import type { SchoolDuty, SchoolStatus, T } from '../../town/types'

/**
 * What the law says a school must publish, held against what the MUNICIPALITY's own pages say about its eight primary schools (read 18 Dec 2026).
 * The schools' own websites were NOT read in piece 5a: so only two things are filled in (the website address the municipality lists, and the kind of
 * e-mail address it gives); every other duty is “unchecked”. “Unchecked” does not mean missing. No names are copied.
 * Written by an unattended run, NOT reviewed. The laws and articles are those read for Karpoš on 29 and 30 Nov 2026.
 */
export type SchoolId = 'oou-ljuben-lape' | 'oou-aleksandar-makedonski' | 'oou-blaze-koneski' | 'oou-bracja-miladinovci' | 'oou-gjorgjija-pulevski' | 'oou-goce-delcev' | 'oou-dimitar-makedonski' | 'oou-lazo-angelovski'
type Cell = SchoolDuty['cells'][string]

const Z10: T = { mk: 'Законот за слободен пристап до информации од јавен карактер, чл. 10(1)', en: 'Law on Free Access to Public Information, Art. 10(1)' }
const Z9: T = { mk: 'Законот за слободен пристап до информации од јавен карактер, чл. 9', en: 'Law on Free Access to Public Information, Art. 9' }
const O33: T = { mk: 'Законот за основното образование, чл. 33(1)', en: 'Law on Primary Education, Art. 33(1)' }
const O130: T = { mk: 'Законот за основното образование, чл. 130(1)', en: 'Law on Primary Education, Art. 130(1)' }

const c = (s: SchoolStatus, mk: string, en: string): Cell => ({ s, note: { mk, en } })
const IDS: SchoolId[] = ['oou-ljuben-lape', 'oou-aleksandar-makedonski', 'oou-blaze-koneski', 'oou-bracja-miladinovci', 'oou-gjorgjija-pulevski', 'oou-goce-delcev', 'oou-dimitar-makedonski', 'oou-lazo-angelovski']
const NOT_READ = c('unchecked', 'Сајтот на училиштето не е читан во оваа фаза.', 'The school’s own site was not read in this phase.')
const all = (f: (id: SchoolId) => Cell): Record<SchoolId, Cell> => Object.fromEntries(IDS.map((id) => [id, f(id)])) as Record<SchoolId, Cell>

export const SCHOOL_DUTIES: (SchoolDuty & { cells: Record<SchoolId, Cell> })[] = [
  { id: 'site', basis: Z10, short: { mk: 'Веб-страница', en: 'Website' }, what: { mk: 'Основни податоци за контакт, вклучително веб-страница', en: 'Basic contact data, including a website' },
    cells: all((id) => id === 'oou-aleksandar-makedonski'
      ? c('missing', 'Страницата на општината за ова училиште не наведува веб-страница.', 'The municipality’s page for this school gives no website.')
      : c('present', 'Страницата на општината наведува веб-страница; адресата не е отворена.', 'The municipality’s page gives a website; the address was not opened.')) },
  { id: 'email', basis: Z10, short: { mk: 'Службена е-пошта', en: 'Official e-mail' }, what: { mk: 'Службена е-пошта како контакт', en: 'An official e-mail as the contact' },
    cells: all((id) => id === 'oou-gjorgjija-pulevski'
      ? c('partly', 'Страницата на општината дава сандаче на yahoo.com како е-пошта.', 'The municipality’s page gives a yahoo.com mailbox as the e-mail.')
      : c('unchecked', 'Видот на е-поштата не е проверен.', 'The kind of e-mail address was not checked.')) },
  { id: 'officer', basis: Z10, short: { mk: 'Службено лице за информации', en: 'Information officer' }, what: { mk: 'Контакт на службеното лице за информации', en: 'Contact of the information officer' }, cells: all(() => NOT_READ) },
  { id: 'list', basis: Z9, short: { mk: 'Листа на информации', en: 'List of information' }, what: { mk: 'Листа на информации со кои располага', en: 'A list of the information it holds' }, cells: all(() => NOT_READ) },
  { id: 'program', basis: O33, short: { mk: 'Годишна програма', en: 'Annual programme' }, what: { mk: 'Годишна програма за работа на училиштето', en: 'The school’s annual work programme' }, cells: all(() => NOT_READ) },
  { id: 'accounts', basis: O130, short: { mk: 'Финансиски план и завршна сметка', en: 'Financial plan and final account' }, what: { mk: 'Финансиски план и завршна сметка', en: 'Financial plan and final account' }, cells: all(() => NOT_READ) },
]
