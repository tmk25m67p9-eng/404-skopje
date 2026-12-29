/**
 * Aerodrom. First written by `npm run new-town aerodrom` from an automatic reading of https://aerodrom.gov.mk on 18 Dec 2026
 * (kit/audits/aerodrom.json), then read and edited by an unattended run the same day (piece 5a). It is hand work now: do NOT run
 * new-town with --force, which would overwrite this file. NOTHING here is approved by a person: findings, cards, texts, the
 * tools and the legal duties table are drafts, and card.json keeps "reviewed": false.
 *
 * The findings are in findings.ts; register.ts and severity.ts hold what is said about each; duties.ts what the law says must be public.
 * Not done in piece 5a: the schools', kindergartens' and the public company's own sites, the municipality's boundary
 * outline, the amendment search on the procurement portal, the promises (no programme found).
 */
import type { Town } from '../../town/types'
import CARD from './card.json'
import CONTRACTS_JSON from './contracts.json'
import AMENDMENTS from './amendments.json'
import AMENDMENT_FINDINGS from './amendment-findings.json'
import { addAmendmentFindings } from '../../town/amendmentFindings'
import { CONTRACTS } from './contracts'
import { FINDINGS, U } from './findings'
import { AREAS, CERTAINTY, CLASSIFICATION, HEADLINES, WEIGHT } from './register'
import { SEVERITY } from './severity'
import CARDS from './cards.json'
import { checksOf } from '../../storyChecks'
import { DUTIES, DUTY_TOPIC } from './duties'
import { HOME } from './home'
import { AGENCIES } from './agencies'
import { SCHOOL_DUTIES } from './schools'
import { REPORTING } from './reporting'
import { INSTITUTIONS } from './institutions'
import { LEGIBILITY } from './legibility'
import { DOCUMENTS, DOC_TOPIC } from './documents'
import { AREAS as BUDGET_AREAS, BUDGET_PDF, BUDGET_TOTAL, INCOME } from './budget'
import { DECISIONS, GAZETTE_20_PAGE } from './decisions'
import { COUNCIL_TOOL } from './council'
import { STORY_FACTS } from './storyFacts'
import { LIMITS, FIXES, CONTEXT } from './notes'
import { ASKS } from './asks'
import { CHANGES } from './changes'
import { RECHECK } from './recheck'
import { PLAIN_EN } from './contracts-plain'
import { SESSIONS } from './sessions'

const day = (what: [string, string]) => ({ mk: `${what[0]}, 18.12.2026`, en: `${what[1]}, 18 Dec 2026` })

const town: Town = {
  ...CARD, // name, official name, website and the date of the last check
  slug: 'aerodrom',
  ready: ['popravi', 'hartija', 'budzet', 'sovet', 'prashaj', 'izvestaj'],
  hiddenApps: ['izvestaj'], // switched off: remove the name to bring that app back
  storyFacts: STORY_FACTS,
  asks: ASKS,
  limits: LIMITS,
  fixes: FIXES,
  context: CONTEXT,
  recheck: RECHECK,
  changes: CHANGES,
  findings: { ...FINDINGS, areas: AREAS },
  // Pages that show people (children, teachers, councillors’ and officials’ names, telephones): only a text fingerprint is kept, no saved copy.
  noScreenshot: [U.home, U.contacts, U.infoList, U.council, U.minutes, U.portal, U.sessionNotice, U.history],
  priority: WEIGHT,
  severity: SEVERITY,
  checks: checksOf(CARDS),
  headlines: HEADLINES,
  classification: CLASSIFICATION,
  certainty: CERTAINTY,
  duties: DUTIES,
  dutyTopic: DUTY_TOPIC,
  home: HOME,
  agencies: AGENCIES,
  schools: SCHOOL_DUTIES,
  reporting: REPORTING,
  institutions: INSTITUTIONS,
  legibility: LEGIBILITY,
  documents: DOCUMENTS,
  docTopic: DOC_TOPIC,
  budget: {
    sourceNote: { mk: 'Бројките се прочитани од текстот на биланс на приходи и биланс на расходи на усвоениот буџет за 2026 (од 26.12.2025), објавени како PDF. Текстот е со латинични кодови од стар фонт (наод 6); сумите се собираат точно до збирот од 2.107.393.000 денари.', en: 'The figures are read from the text of the revenue and expenditure balances of the adopted 2026 budget (of 26 Dec 2025), published as PDFs. The text is stored as Latin codes from an old font (finding 6); the groups add up exactly to the total of 2,107,393,000 denars.' },
    amendment: { mk: 'Ова е усвоениот буџет. Првата измена (јули 2026) и предлогот за втората (ноември 2026) се на страницата „Буџет“, но не се внесени тука.', en: 'This is the adopted budget. The first revision (July 2026) and the proposal for the second (November 2026) are on the “Budget” page but are not entered here.' },
    amendmentFinding: 6,
    year: 2026, pdf: BUDGET_PDF, total: BUDGET_TOTAL, areas: BUDGET_AREAS, income: INCOME, namedProjects: [],
  },
  council: {
    tool: COUNCIL_TOOL,
    sessionsPage: U.sessionNotice,
    gazette: { n: '20/2026', url: GAZETTE_20_PAGE, session: '2026-11-26' },
    decisions: DECISIONS,
  },
  statute: {
    url: 'https://aerodrom.gov.mk/wp-content/uploads/2026/06/%D0%A1%D0%A2%D0%90%D0%A2%D0%A3%D0%A2-%D0%BD%D0%B0-%D0%9E%D0%BF%D1%88%D1%82%D0%B8%D0%BD%D0%B0-%D0%90%D0%B5%D1%80%D0%BE%D0%B4%D1%80%D0%BE%D0%BC.docx',
    name: { mk: 'Статут на Општина Аеродром', en: 'Statute of the Municipality of Aerodrom' },
    note: { mk: 'Word-датотека од страницата „Акти на Советот“; пречистен текст објавен во 20/2012 со вметнати измени 21/14, 23/14, 04/19 и 01/21. На сајтот има и постара верзија (наод 7). Читано 28.12.2026.', en: 'Word file from the “Council acts” page; the consolidated text published in 20/2012 with amendments 21/14, 23/14, 04/19 and 01/21 inserted. The site holds an older version too (finding 7). Read 28 Dec 2026.' },
  },
  contracts: CONTRACTS,
  contractsAll: { ...CONTRACTS_JSON, plainEn: PLAIN_EN, amendments: AMENDMENTS },
  sessions: SESSIONS,
  notes: {
    contractsOnSite: { mk: 'Договорите се наведени преку линк до националниот портал на „Јавни набавки“ и „Е-набавки“ од листата на информации.', en: 'Contracts are shown through a link to the national portal from the list of information.' },
    dutiesChecked: { mk: 'Проверени се страниците на сајтот на 18.12.2026; текстот на датотеките не е пребаран за секоја обврска. Дел од обврските се проверени повторно на 20.12.2026.', en: 'The site’s pages were checked on 18 Dec 2026; the text of the files was not searched for every duty. Some duties were checked again on 20 Dec 2026.' },
    howChecked: { mk: 'Прочитани се 74 страници и 15 известувања за седници преку податоците на сајтот, списоци што се вчитуваат со клик, 24 јавни документи (само бројани страници), 208 договори од националниот портал и пет страници во прелистувач.', en: 'Read: 74 pages and 15 session notices through the site’s data, lists that load on a click, 24 public documents (pages counted only), 208 contracts from the national portal and five pages in a browser.' },
    schoolsNotRead: { mk: 'Сајтовите на училиштата и градинките не се читани; од страниците на општината се земени само веб-страницата и видот на е-поштата.', en: 'The schools’ and kindergartens’ sites were not read; only the website and the kind of e-mail were taken from the municipality’s pages.' },
    schoolsChecked: { mk: 'Проверено на страниците на општината, 18 декември 2026.', en: 'Checked on the municipality’s pages, 18 December 2026.' },
    sessionsMeasured: { mk: 'Бројот на покани е од веста за секоја седница на сајтот; за 1. до 4., 7. и 8. седница не најдовме вести. Записници има за 18 седници како Word-датотеки.', en: 'The count of invitations is from the news post for each session on the site; no news was found for the 1st to 4th, 7th and 8th sessions. Minutes exist for 18 sessions as Word files.' },
  },
  today: {
    popravi: [
      { big: { mk: 'Без следење', en: 'No follow-up' }, label: { mk: 'Страницата „Контактирајте нѐ“ нуди формулар за прашања; не најдовме јавна листа на пријавени проблеми и нивниот исход.', en: 'The “Contact us” page offers a question form; we found no public list of reported problems and what became of them.' }, source: day(['Страницата „Контактирајте нѐ“', 'The “Contact us” page']), href: U.contactForm },
    ],
    budzet: [
      { big: '2.107.393.000', label: { mk: 'денари е усвоениот буџет за 2026.', en: 'denars is the adopted 2026 budget.' }, source: day(['Биланс на расходи, PDF', 'Expenditure balance, PDF']), href: BUDGET_PDF },
      { big: '0 / 62', label: { mk: 'страници од табелите на буџетот за 2026 и првата измена се пребаруваат на кирилица.', en: 'pages of the 2026 budget tables and first revision can be searched in Cyrillic.' }, source: day(['Документите од сајтот, бројани', 'The site’s documents, counted']), href: U.budget },
    ],
    sovet: [
      { big: '10 / 13', label: { mk: 'покани за редовни седници се објавени помалку од 7 дена порано.', en: 'invitations to ordinary sessions appeared less than 7 days ahead.' }, source: day(['Веста за секоја седница', 'The news post of each session']), href: U.sessionNotice },
      { big: '26.11.2026', label: { mk: 'е датумот на службениот гласник бр. 20, со одлуките од 18. седница истиот ден.', en: 'is the date of official gazette no. 20, with the acts of the 18th session the same day.' }, source: day(['Службен гласник', 'Official gazette']), href: GAZETTE_20_PAGE },
    ],
    izvestaj: [
      { big: '5 / 5', label: { mk: 'тестирани страници имаат сериозни или критични грешки во автоматската проверка на пристапност.', en: 'tested pages have serious or critical failures in the automatic accessibility check.' }, source: day(['Автоматска проверка (axe-core)', 'Automatic check (axe-core)']), href: U.home },
    ],
    prashaj: [
      { big: { mk: '20 дена', en: '20 days' }, label: { mk: 'По закон, секоја институција мора да одговори на барање за информации од јавен карактер. Секој може да праша, без да објаснува зошто.', en: 'By law, every public body must answer a request for public information. Anyone can ask, without saying why.' }, source: { mk: 'Закон за слободен пристап до информации од јавен карактер', en: 'Law on Free Access to Public Information' }, href: U.infoList },
      { big: '35 / 90', label: { mk: 'линкови на листата на информации не отвораат ништо.', en: 'links on the list of information open nothing.' }, source: day(['Листа на информации', 'List of information']), href: U.infoList },
    ],
  },
  paperTrail: {
    service: { mk: 'барање за одобрение за градење', en: 'a request for a building permit' },
    steps: [
      { kind: 'form', what: { mk: 'Отворете ја страницата „Урбанизам“: под „Електронски барања“ е листа со барања, меѓу нив „Барање за Одобрување за градење“ и „Барање за реконструкција“.', en: 'Open the “Urbanism” page: under “Electronic requests” is a list of requests, among them “Request for a building permit” and “Request for reconstruction”.' } },
      { kind: 'form', what: { mk: 'Истата страница води до информацискиот систем за е-одобрение за градење (gradezna-dozvola.mk), кој бара најава. Формуларот и најавата не се отворени.', en: 'The same page links to the information system for e-building permits (gradezna-dozvola.mk), which asks for a log-in. The form and the log-in were not opened.' } },
      { kind: 'form', what: { mk: 'Страницата не наведува рок, такса, нужни документи или правна заштита за барањето.', en: 'The page gives no time limit, fee, documents needed or legal remedy for the request.' } },
      { kind: 'measure', what: { mk: 'Отворете го барањето: кои документи бара? Може ли да се пополни на екран или се печати?', en: 'Open the request: which documents does it ask for? Can it be filled in on screen, or is it printed?' } },
      { kind: 'measure', what: { mk: 'Колку дена навистина поминуваат до одобрението?', en: 'How many days really pass before the permit?' } },
    ],
  },
  foi: {
    contact: { officer: 'plamenka.bojcheva@aerodrom.gov.mk', general: 'aerodrom@aerodrom.gov.mk', source: 'https://aerodrom.gov.mk/%d0%b8%d0%bd%d1%84%d0%be%d1%80%d0%bc%d0%b0%d1%86%d0%b8%d0%b8-%d0%be%d0%b4-%d1%98%d0%b0%d0%b2%d0%b5%d0%bd-%d0%ba%d0%b0%d1%80%d0%b0%d0%ba%d1%82%d0%b5%d1%80/', seen: '2026-12-23' },
    bodies: [{ mk: 'Општина Аеродром', en: 'Municipality of Aerodrom' }, ...AGENCIES.filter((a) => a.id !== 'council').map((a) => ({ ...a.name, agency: a.id }))],
    starters: [
      { mk: 'Буџетот за 2026 и неговите измени во електронска форма со текст во кирилица што може да се пребарува (Word или Excel).', en: 'The 2026 budget and its revisions in an electronic form with searchable Cyrillic text (Word or Excel).' },
      { mk: 'Образците К1–К3 за третиот квартал од 2026.', en: 'The K1–K3 forms for the third quarter of 2026.' },
      { mk: 'Планот за јавни набавки за 2025 и 2026.', en: 'The public procurement plan for 2025 and 2026.' },
      { mk: 'Колку пријави за дупки и улично осветлување примивте оваа година и колку се решени?', en: 'How many pothole and street-light reports did you receive this year, and how many were fixed?' },
    ],
  },
  reportCard: {
    grades: [
      { grade: 'fail', site: 'aerodrom.gov.mk', href: U.home, what: { mk: 'Сите пет тестирани страници имаат сериозни грешки во автоматската проверка на пристапност (премал контраст, линкови без име).', en: 'All five tested pages have serious failures in the automatic accessibility check (too little contrast, links without a name).' } },
      { grade: 'warn', site: 'aerodrom.gov.mk', href: U.contacts, what: { mk: 'Две одделенија на општината даваат адреса на yahoo.com како контакт.', en: 'Two units of the municipality give a yahoo.com address as the contact.' } },
      { grade: 'warn', site: 'aerodrom.gov.mk', href: U.history, what: { mk: '11 зборови на 14 страници мешаат латински и кирилични букви, па пребарувањето не ги наоѓа.', en: '11 words on 14 pages mix Latin and Cyrillic letters, so search misses them.' } },
    ],
  },
}

export default town
addAmendmentFindings(town, AMENDMENT_FINDINGS)
