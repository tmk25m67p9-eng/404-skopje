import type { SchoolDuty, SchoolStatus, T } from '../../town/types'

/**
 * What the law says a school must publish, held against the PAGES ABOUT THE ELEVEN PRIMARY SCHOOLS on the municipality's own site (gazibaba.gov.mk, read 18 Dec 2026).
 * The schools' own websites were NOT opened in this reading, so most cells say "unchecked": a line with no link on the municipality's page does not mean the
 * school does not publish the document on its own site. Only four duties were looked at, and only from those pages. The laws are named as in Karpoš's table
 * (Art. 10(1) of the free-access law, Art. 49(11) and 130(1) of the Law on Primary Education); NOT reviewed by a person.
 */
export type SchoolId = 'oou-vera-jocic' | 'oou-negos' | 'oou-stiv-naumov' | 'oou-krum-tosev' | 'oou-kiril-metodij' | 'oou-dane-krapcev' | 'oou-naum-naumovski' | 'oou-krste-misirkov' | 'oou-gligor-prlicev' | 'oou-25-maj' | 'oou-naum-ohridski'
type Cell = SchoolDuty['cells'][string]

const Z10: T = { mk: 'Законот за слободен пристап до информации од јавен карактер, чл. 10(1)', en: 'Law on Free Access to Public Information, Art. 10(1)' }
const O49: T = { mk: 'Законот за основното образование, чл. 49(11)', en: 'Law on Primary Education, Art. 49(11)' }
const O130: T = { mk: 'Законот за основното образование, чл. 130(1)', en: 'Law on Primary Education, Art. 130(1)' }

const c = (s: SchoolStatus, mk: string, en: string): Cell => ({ s, note: { mk, en } })
const NOLINK = (what: [string, string]) => c('unchecked', `На страницата на општината за училиштето пишува „${what[0]} достапна на следниот линк:“, но без линк; сајтот на училиштето не е отворен.`, `On the municipality’s page about the school the line “${what[1]} available at the following link:” has no link after it; the school’s own site was not opened.`)

export const SCHOOL_DUTIES: (SchoolDuty & { cells: Record<SchoolId, Cell> })[] = [
  { id: "programme", basis: Z10, short: { mk: "Годишна програма", en: "Annual programme" }, what: { mk: "Годишна програма (план) за работа", en: "The annual programme (plan) of work" }, cells: {
    "oou-vera-jocic": NOLINK(['Годишна програма','Annual programme']),
    "oou-negos": NOLINK(['Годишна програма','Annual programme']),
    "oou-stiv-naumov": NOLINK(['Годишна програма','Annual programme']),
    "oou-krum-tosev": NOLINK(['Годишна програма','Annual programme']),
    "oou-kiril-metodij": NOLINK(['Годишна програма','Annual programme']),
    "oou-dane-krapcev": NOLINK(['Годишна програма','Annual programme']),
    "oou-naum-naumovski": NOLINK(['Годишна програма','Annual programme']),
    "oou-krste-misirkov": NOLINK(['Годишна програма','Annual programme']),
    "oou-gligor-prlicev": NOLINK(['Годишна програма','Annual programme']),
    "oou-25-maj": NOLINK(['Годишна програма','Annual programme']),
    "oou-naum-ohridski": NOLINK(['Годишна програма','Annual programme']) } },
  { id: "parents", basis: O49, short: { mk: "Програмата на интернет", en: "Programme online" }, what: { mk: "Годишната програма да се објави на интернет-страницата на училиштето", en: "The annual programme to be published on the school’s website" }, cells: {
    "oou-vera-jocic": NOLINK(['Годишна програма','Annual programme']),
    "oou-negos": NOLINK(['Годишна програма','Annual programme']),
    "oou-stiv-naumov": NOLINK(['Годишна програма','Annual programme']),
    "oou-krum-tosev": NOLINK(['Годишна програма','Annual programme']),
    "oou-kiril-metodij": NOLINK(['Годишна програма','Annual programme']),
    "oou-dane-krapcev": NOLINK(['Годишна програма','Annual programme']),
    "oou-naum-naumovski": NOLINK(['Годишна програма','Annual programme']),
    "oou-krste-misirkov": NOLINK(['Годишна програма','Annual programme']),
    "oou-gligor-prlicev": NOLINK(['Годишна програма','Annual programme']),
    "oou-25-maj": NOLINK(['Годишна програма','Annual programme']),
    "oou-naum-ohridski": NOLINK(['Годишна програма','Annual programme']) } },
  { id: "selfeval", basis: O130, short: { mk: "Самоевалуација", en: "Self-evaluation" }, what: { mk: "Резултатите од самоевалуацијата на интернет-страницата", en: "The results of the self-evaluation on the website" }, cells: {
    "oou-vera-jocic": c('unchecked', 'На страницата на општината пишува „Самоевалуација достапна на:“ без линк; сајтот на училиштето не е отворен.', 'The municipality’s page says “Self-evaluation available at:” with no link; the school’s own site was not opened.'),
    "oou-negos": c('present', 'Страницата на општината нуди извештај од самоевалуација и уште два поврзани документа (одлука и развојна програма); датотеките не се отворени.', 'The municipality’s page offers a self-evaluation report and two related documents (a decision and a development programme); the files were not opened.'),
    "oou-stiv-naumov": c('present', 'Страницата на општината нуди 3 датотеки со самоевалуација; датотеките не се отворени.', 'The municipality’s page offers 3 self-evaluation files; the files were not opened.'),
    "oou-krum-tosev": c('present', 'Страницата на општината нуди 3 датотеки со самоевалуација; датотеките не се отворени.', 'The municipality’s page offers 3 self-evaluation files; the files were not opened.'),
    "oou-kiril-metodij": c('present', 'Страницата на општината нуди 1 датотека со самоевалуација; датотеките не се отворени.', 'The municipality’s page offers 1 self-evaluation file; the files were not opened.'),
    "oou-dane-krapcev": c('unchecked', 'На страницата на општината пишува „Самоевалуација достапна на:“ без линк; сајтот на училиштето не е отворен.', 'The municipality’s page says “Self-evaluation available at:” with no link; the school’s own site was not opened.'),
    "oou-naum-naumovski": c('present', 'Страницата на општината нуди 1 датотека со самоевалуација; датотеките не се отворени.', 'The municipality’s page offers 1 self-evaluation file; the files were not opened.'),
    "oou-krste-misirkov": c('present', 'Страницата на општината нуди 1 датотека со самоевалуација; датотеките не се отворени.', 'The municipality’s page offers 1 self-evaluation file; the files were not opened.'),
    "oou-gligor-prlicev": c('present', 'Страницата на општината нуди 1 датотека со самоевалуација; датотеките не се отворени.', 'The municipality’s page offers 1 self-evaluation file; the files were not opened.'),
    "oou-25-maj": c('unchecked', 'На страницата на општината пишува „Самоевалуација достапна на:“ без линк; сајтот на училиштето не е отворен.', 'The municipality’s page says “Self-evaluation available at:” with no link; the school’s own site was not opened.'),
    "oou-naum-ohridski": c('present', 'Страницата на општината нуди 2 датотеки со самоевалуација; датотеките не се отворени.', 'The municipality’s page offers 2 self-evaluation files; the files were not opened.') } },
  { id: "accounts", basis: Z10, short: { mk: "Буџет и сметки", en: "Budget and accounts" }, what: { mk: "Годишен буџет (финансиски план) и завршна сметка", en: "The annual budget (financial plan) and final account" }, cells: {
    "oou-vera-jocic": NOLINK(['Годишен финансов извештај и завршна сметка','Annual financial report and final account']),
    "oou-negos": NOLINK(['Годишен финансов извештај и завршна сметка','Annual financial report and final account']),
    "oou-stiv-naumov": NOLINK(['Годишен финансов извештај и завршна сметка','Annual financial report and final account']),
    "oou-krum-tosev": NOLINK(['Годишен финансов извештај и завршна сметка','Annual financial report and final account']),
    "oou-kiril-metodij": NOLINK(['Годишен финансов извештај и завршна сметка','Annual financial report and final account']),
    "oou-dane-krapcev": NOLINK(['Годишен финансов извештај и завршна сметка','Annual financial report and final account']),
    "oou-naum-naumovski": NOLINK(['Годишен финансов извештај и завршна сметка','Annual financial report and final account']),
    "oou-krste-misirkov": NOLINK(['Годишен финансов извештај и завршна сметка','Annual financial report and final account']),
    "oou-gligor-prlicev": NOLINK(['Годишен финансов извештај и завршна сметка','Annual financial report and final account']),
    "oou-25-maj": NOLINK(['Годишен финансов извештај и завршна сметка','Annual financial report and final account']),
    "oou-naum-ohridski": NOLINK(['Годишен финансов извештај и завршна сметка','Annual financial report and final account']) } },
]
