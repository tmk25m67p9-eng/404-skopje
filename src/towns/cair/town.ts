/**
 * Čair: written by hand on 22 December 2026. `npm run new-town` could not run, as the site refuses automated requests (bot check);
 * it was read in an ordinary browser, where the check cleared by itself. Marked checked on 22 Dec 2026 without being read.
 * Second look, duties, documents, reporting tool and saved copies: the same day. The copies were taken in that browser (kit/evidence.mjs is refused).
 * No promises table: no dated transparency programme of the municipality was found.
 */
import type { Town } from '../../town/types'
import CARD from './card.json'
import CONTRACTS_JSON from './contracts.json'
import AMENDMENTS from './amendments.json'
import AMENDMENT_FINDINGS from './amendment-findings.json'
import { addAmendmentFindings } from '../../town/amendmentFindings'
import { AGENCIES } from './agencies'
import { SCHOOL_DUTIES } from './schools'
import { DECISIONS, GAZETTE_14 } from './decisions'
import { COUNCIL_TOOL } from './council'
import { AREAS as BUDGET_AREAS, BUDGET_PDF, BUDGET_TOTAL, INCOME } from './budget'
import { FINDINGS } from './findings'
import { CERTAINTY, CLASSIFICATION, HEADLINES, WEIGHT } from './register'
import { SEVERITY } from './severity'
import CARDS from './cards.json'
import { checksOf } from '../../storyChecks'
import { LIMITS, FIXES, CONTEXT } from './notes'
import { ASKS } from './asks'
import { RECHECK } from './recheck'
import { LINKS } from './links'
import { CHANGES } from './changes'
import { INSTITUTIONS } from './institutions'
import { CONTRACTS } from './contracts'
import { DUTIES, DUTY_TOPIC } from './duties'
import { DOCUMENTS, DOC_TOPIC } from './documents'
import { LEGIBILITY } from './legibility'
import { REPORTING } from './reporting'
import { HOME } from './home'
import { STORY_FACTS } from './storyFacts'
import { SESSIONS } from './sessions'

const town: Town = {
  ...CARD,
  slug: 'cair',
  asks: ASKS,
  limits: LIMITS,
  fixes: FIXES,
  context: CONTEXT,
  recheck: RECHECK,
  links: LINKS,
  changes: CHANGES,
  storyFacts: STORY_FACTS,
  institutions: INSTITUTIONS,
  contracts: CONTRACTS,
  agencies: AGENCIES,
  schools: SCHOOL_DUTIES,
  duties: DUTIES,
  dutyTopic: DUTY_TOPIC,
  documents: DOCUMENTS,
  docTopic: DOC_TOPIC,
  legibility: LEGIBILITY,
  reporting: REPORTING,
  budget: {
    sourceNote: { mk: 'Буџетот е скенирана слика. Бројките се прочитани од страниците 1, 3 и 15 на македонската датотека и проверени со собирање.', en: 'The budget is a scanned picture. The figures were read from pages 1, 3 and 15 of the Macedonian file and checked by adding up.' },
    amendment: { mk: 'Ова е буџетот усвоен на 25 декември 2025; евентуалните измени не се внесени.', en: 'This is the budget adopted on 25 December 2025; later revisions, if any, are not entered.' },
    amendmentFinding: 22,
    year: 2026, pdf: BUDGET_PDF, total: BUDGET_TOTAL, areas: BUDGET_AREAS, income: INCOME, namedProjects: [],
  },
  statute: {
    url: 'https://cair.gov.mk/%D1%81%D1%82%D0%B0%D1%82%D1%83%D1%82-%D0%BD%D0%B0-%D0%BE%D0%BF%D1%88%D1%82%D0%B8%D0%BD%D0%B0-%D1%87%D0%B0%D0%B8%D1%80/?lang=mk',
    name: { mk: 'Статут на Општина Чаир', en: 'Statute of the Municipality of Čair' },
    note: { mk: 'Објавен како текст на сајтот; читани се членовите 14 и 74–78 на 22.12.2026.', en: 'Published as text on the site; Articles 14 and 74–78 were read on 22 Dec 2026.' },
  },
  sessions: SESSIONS,
  notes: {
    howChecked: { mk: 'Сајтот одбива автоматски барања, па е читан преку обичен прелистувач: страниците, списоците на објави и податоците што ги дава самиот сајт. Договорите и нивните измени се од националниот портал. Преземени се буџетот, завршната сметка, кварталните извештаи и еден гласник. Копиите од страниците се направени во истиот прелистувач, без слики. Од сајтовите на училиштата и градинките се читани менијата и страниците со документи и контакти.', en: 'The site refuses automated requests, so it was read through an ordinary browser: its pages, its lists of entries and the data the site itself gives out. Contracts and their amendments are from the national portal. The budget, the final account, the quarterly reports and one gazette were downloaded. The saved copies of pages were made in the same browser, without pictures. On the schools’ and kindergartens’ own sites the menus and the documents and contact pages were read.' },
    dutiesChecked: { mk: 'Пребарани се сите страници, вести, објави и имиња на датотеки на сајтот на 22.12.2026; текстот на датотеките не е пребаран.', en: 'Every page, news post, entry and file name on the site was searched on 22 Dec 2026; the text of the files was not.' },
    sessionsMeasured: { mk: 'Записници, дневни редови и снимки од седниците не најдовме на сајтот (22.12.2026). Социјалните мрежи не се проверени.', en: 'We found no minutes, agendas or recordings of sessions on the site (22 Dec 2026). Social networks were not checked.' },
    schoolsNotRead: { mk: 'Сајтовите на „Тефејјуз“ и „Конгреси и Манастирит“ не се отворија. Датотеките на другите сајтови не се отворени.', en: 'The sites of “Tefejjuz” and “Kongresi i Manastirit” did not open. The files on the other sites were not opened.' },
    schoolsChecked: { mk: 'Менијата и страниците со документи и контакти, 22.12.2026.', en: 'Menus and the documents and contact pages, 22 Dec 2026.' },
  },
  home: HOME,
  findings: FINDINGS,
  priority: WEIGHT,
  severity: SEVERITY,
  checks: checksOf(CARDS),
  headlines: HEADLINES,
  classification: CLASSIFICATION,
  certainty: CERTAINTY,
  council: {
    tool: COUNCIL_TOOL,
    sessionsPage: 'https://cair.gov.mk/cat_doc/publikime-ne-fleten-zyrtare/?lang=mk',
    gazette: { n: '19-та седница', url: GAZETTE_14, session: '2026-11-26', label: { mk: 'Службен гласник бр. 14 од 2.12.2026', en: 'Official gazette no. 14 of 2 Dec 2026' } },
    decisions: DECISIONS,
  },
  contractsAll: { ...CONTRACTS_JSON, amendments: AMENDMENTS },
  ready: ['popravi', 'budzet', 'sovet', 'prashaj'],
  // The council page names people and the school's page may show pupils: only a text fingerprint is kept, no saved copy.
  noScreenshot: ['https://imrielezi.edu.mk/', 'https://cair.gov.mk/%D1%81%D0%BE%D0%B2%D0%B5%D1%82-%D0%BD%D0%B0-%D0%BE%D0%BF%D1%88%D1%82%D0%B8%D0%BD%D0%B0-%D1%87%D0%B0%D0%B8%D1%80/?lang=mk'],
  today: {
    prashaj: [
      { big: { mk: '20 дена', en: '20 days' }, label: { mk: 'По закон, секоја институција мора да одговори на барање за информации од јавен карактер. Секој може да праша, без да објаснува зошто.', en: 'By law, every public body must answer a request for public information. Anyone can ask, without saying why.' }, source: { mk: 'Закон за слободен пристап до информации од јавен карактер', en: 'Law on Free Access to Public Information' } },
    ],
  },
  foi: {
    contact: { general: 'info@cair.gov.mk', source: { mk: 'годишниот извештај на општината за 2022 година', en: 'the municipality’s annual report for 2022' }, old: true },
    bodies: [{ mk: 'Општина Чаир', en: 'Municipality of Čair' }],
    starters: [
      { mk: 'Сите броеви на службениот гласник за 2024 година.', en: 'All issues of the official gazette for 2024.' },
      { mk: 'Завршната сметка за 2024 година.', en: 'The final account for 2024.' },
    ],
  },
}

addAmendmentFindings(town, AMENDMENT_FINDINGS as Parameters<typeof addAmendmentFindings>[1], { mk: 'Додаден на 22 декември 2026 од порталот; прочитан еднаш.', en: 'Added on 22 December 2026 from the portal; read once.' })

export default town
