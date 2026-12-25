import type { SchoolDuty, SchoolStatus, T } from '../../town/types'

/**
 * What the law says a school must publish, held against what the municipality's own pages say about its eight primary schools. In piece 6a the schools'
 * own websites were NOT read and the municipality's school pages were not yet opened for their website and e-mail, so every duty is “unchecked”.
 * “Unchecked” does not mean missing. No names are copied. Written by an unattended run, NOT reviewed. The laws and articles are those
 * read for Karpoš on 29 and 30 Nov 2026.
 */
export type SchoolId = 'oou-zivko-brajkovski' | 'oou-petar-zdravkovski-penko' | 'oou-goce-delcev' | 'oou-sv-kliment-ohridski' | 'oou-vizbegovo' | 'oou-liman-kaba' | 'oou-aco-sopov' | 'oou-panajot-ginovski'
type Cell = SchoolDuty['cells'][string]

const Z10: T = { mk: 'Законот за слободен пристап до информации од јавен карактер, чл. 10(1)', en: 'Law on Free Access to Public Information, Art. 10(1)' }
const Z9: T = { mk: 'Законот за слободен пристап до информации од јавен карактер, чл. 9', en: 'Law on Free Access to Public Information, Art. 9' }
const O33: T = { mk: 'Законот за основното образование, чл. 33(1)', en: 'Law on Primary Education, Art. 33(1)' }
const O130: T = { mk: 'Законот за основното образование, чл. 130(1)', en: 'Law on Primary Education, Art. 130(1)' }

const c = (s: SchoolStatus, mk: string, en: string): Cell => ({ s, note: { mk, en } })
const IDS: SchoolId[] = ['oou-zivko-brajkovski', 'oou-petar-zdravkovski-penko', 'oou-goce-delcev', 'oou-sv-kliment-ohridski', 'oou-vizbegovo', 'oou-liman-kaba', 'oou-aco-sopov', 'oou-panajot-ginovski']
const NOT_READ = c('unchecked', 'Сајтот на училиштето не е читан во оваа фаза.', 'The school’s own site was not read in this phase.')
const all = (f: (id: SchoolId) => Cell): Record<SchoolId, Cell> => Object.fromEntries(IDS.map((id) => [id, f(id)])) as Record<SchoolId, Cell>

export const SCHOOL_DUTIES: (SchoolDuty & { cells: Record<SchoolId, Cell> })[] = [
  { id: 'site', basis: Z10, short: { mk: 'Веб-страница', en: 'Website' }, what: { mk: 'Основни податоци за контакт, вклучително веб-страница', en: 'Basic contact data, including a website' },
    cells: all(() => c('missing', 'Страницата на општината за ова училиште не наведува веб-страница.', 'The municipality’s page for this school gives no website.')) },
  { id: 'email', basis: Z10, short: { mk: 'Службена е-пошта', en: 'Official e-mail' }, what: { mk: 'Службена е-пошта како контакт', en: 'An official e-mail as the contact' },
    cells: all((id) => id === 'oou-panajot-ginovski'
      ? c('present', 'Страницата на општината дава адреса на schools.mk.', 'The municipality’s page gives a schools.mk address.')
      : ['oou-petar-zdravkovski-penko', 'oou-zivko-brajkovski', 'oou-liman-kaba'].includes(id)
        ? c('partly', 'Страницата на општината дава адреса на schools.mk и бесплатна приватна пошта.', 'The municipality’s page gives a schools.mk address and a free private mailbox.')
        : c('partly', 'Страницата на општината дава сандаче на бесплатна приватна пошта (yahoo.com, gmail.com).', 'The municipality’s page gives a free private mailbox (yahoo.com, gmail.com).')) },
  { id: 'officer', basis: Z10, short: { mk: 'Службено лице за информации', en: 'Information officer' }, what: { mk: 'Контакт на службеното лице за информации', en: 'Contact of the information officer' }, cells: all(() => NOT_READ) },
  { id: 'list', basis: Z9, short: { mk: 'Листа на информации', en: 'List of information' }, what: { mk: 'Листа на информации со кои располага', en: 'A list of the information it holds' }, cells: all(() => NOT_READ) },
  { id: 'program', basis: O33, short: { mk: 'Годишна програма', en: 'Annual programme' }, what: { mk: 'Годишна програма за работа на училиштето', en: 'The school’s annual work programme' }, cells: all(() => NOT_READ) },
  { id: 'accounts', basis: O130, short: { mk: 'Финансиски план и завршна сметка', en: 'Financial plan and final account' }, what: { mk: 'Финансиски план и завршна сметка', en: 'Financial plan and final account' }, cells: all(() => NOT_READ) },
]
