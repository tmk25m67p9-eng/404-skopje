/**
 * Centar. First written by `npm run new-town centar` from an automatic reading of https://www.centar.gov.mk on 1 Dec 2026
 * (kit/audits/centar*.json), then checked by hand the same day and edited. It is hand work now: do NOT run new-town with --force,
 * which would overwrite this file. Findings 1 to 38 were approved on 1 Dec 2026; findings 39 to 85, the schools table,
 * the three tools, the legal duties table, the home page, the shared questions and the card texts are NOT reviewed, and card.json
 * keeps "reviewed": false.
 *
 * The findings are in findings.ts; register.ts and severity.ts hold what is said about each; duties.ts what the law says must be public.
 * Second stage, 1 Dec 2026: school, kindergarten and company websites read (no files of theirs opened); council recordings listed;
 * budget.ts (from the scanned 13 November revision), decisions.ts (15th session, from the gazette) and reporting.ts feed three tools.
 * Later the same day 43 files (the 2024 quarterly reports among them) and captions were downloaded, kept outside the project.
 * Still to read: the organisations' other files and what the recordings' captions say.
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
import { DECISIONS, GAZETTE_13_PAGE } from './decisions'
import { COUNCIL_TOOL } from './council'
import { STORY_FACTS } from './storyFacts'
import { LIMITS, FIXES, CONTEXT } from './notes'
import { ASKS } from './asks'
import { CHANGES } from './changes'
import { RECHECK } from './recheck'
import { LINKS } from './links'
import { PLAIN_EN } from './contracts-plain'
import { SESSIONS } from './sessions'

const day = (what: [string, string]) => ({ mk: `${what[0]}, 1.12.2026`, en: `${what[1]}, 1 Dec 2026` })

const town: Town = {
  ...CARD, // name, official name, website and the date of the last check
  slug: 'centar',
  ready: ['popravi', 'hartija', 'budzet', 'sovet', 'prashaj', 'izvestaj'],
  hiddenApps: ['izvestaj'], // switched off: remove the name to bring that app back
  storyFacts: STORY_FACTS,
  asks: ASKS,
  limits: LIMITS,
  fixes: FIXES,
  context: CONTEXT,
  recheck: RECHECK,
  links: LINKS,
  changes: CHANGES,
  findings: { ...FINDINGS, areas: AREAS },
  // These show people (photographs, children, appointed officials' names and telephones): only a text fingerprint is kept. The national
  // portal's page is left out too: it lists every body's contracts, not only the municipality's. So is the video channel (people in its pictures). The councillors' page is kept: it was decided on 29 Nov 2026 that elected officials shown in their role may appear.
  noScreenshot: [U.channel, U.home, U.contact, U.infoList, U.report, U.service, U.enContact, U.notice10, U.agendas, U.portal,
    // second stage: pages with people's names, faces or children
    U.newsSecond, U.mayor, U.kgPage, U.schoolList, U.cleaning, U.miladinovInfo, U.goce, U.pestaloci, U.jadro, U.pocHome, U.pocContact, U.oktFiles],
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
  exampleFindings: { budget: 1 },
  readableBudget: {
    doc: 'budzet-2026',
    title: { mk: 'Буџетот за 2026, прочитан', en: 'The 2026 budget, made readable' },
    text: { mk: 'Скенираниот буџет од 78 страници е прочитан со машина: со пребарување, поглавја и резиме. Збировите од член 1 се проверени.', en: 'The 78-page scan read by machine: search, chapters and a summary. The totals in Article 1 were checked.' },
  },
  docTopic: DOC_TOPIC,
  budget: {
    sourceNote: { mk: 'Бројките се прочитани од сликите на страниците на измената на буџетот донесена на 13.11.2026, објавена како скенирана слика во Службен гласник 13/2026. Ставките се собираат точно до збировите во табелата, вкупно 1.674.375.140 денари (расходи и отплата на кредити). Групирањето по области и имињата на разбирлив јазик се наши.', en: 'The figures were read from the page pictures of the budget revision adopted on 13 Nov 2026, published as a scan in Official Gazette 13/2026. The lines add up exactly to the table’s totals, 1,674,375,140 denars in all (spending and loan repayment). The grouping into areas and the plain names are ours.' },
    amendment: { mk: 'Ова е буџетот по измената од 13.11.2026, што ги намалува расходите од 1.883.715.140 на 1.631.875.140 денари. Страницата „Буџет“ на општината не ја нуди.', en: 'This is the budget after the revision of 13 Nov 2026, which cuts spending from 1,883,715,140 to 1,631,875,140 denars. The municipality’s Budget page does not offer it.' },
    amendmentFinding: 1,
    year: 2026, pdf: BUDGET_PDF, total: BUDGET_TOTAL, areas: BUDGET_AREAS, income: INCOME, namedProjects: ['JDA', 'JDD', 'JDH', 'JDM', 'EAA', 'FAA', 'LAA'],
  },
  council: {
    tool: COUNCIL_TOOL,
    sessionsPage: U.agendas,
    gazette: { n: '13/2026', url: GAZETTE_13_PAGE, session: '2026-11-13' },
    decisions: DECISIONS,
  },
  statute: {
    url: 'https://www.centar.gov.mk/sites/default/files/alfa/doc/statut-opstina-centar.pdf',
    name: { mk: 'Статут на Општина Центар', en: 'Statute of the Municipality of Centar' },
    note: { mk: 'Пречистен текст од јули 2021, објавен на сајтот на општината; читан 1.12.2026.', en: 'Consolidated text of July 2021, published on the municipality’s site; read 1 Dec 2026.' },
  },
  contracts: CONTRACTS,
  contractsAll: { ...CONTRACTS_JSON, plainEn: PLAIN_EN, amendments: AMENDMENTS },
  sessions: SESSIONS,
  notes: {
    contractsOnSite: { mk: 'Страниците „Јавни набавки“ на општината ги прикажуваат списоците од порталот.', en: 'The municipality’s “Public procurement” pages show the portal’s lists.' },
    dutiesChecked: { mk: 'Проверени се страниците на сајтот на 1.12.2026; текстот на PDF-документите не е пребаран за секоја обврска. Дел од обврските се проверени повторно на 20.12.2026.', en: 'The site’s pages were checked on 1 Dec 2026; the text of the PDF documents was not searched for every duty. Some duties were checked again on 20 Dec 2026.' },
    howChecked: { mk: 'Отворени се страниците од менито и сајтовите на училиштата, градинките и друштвата, проверени се линковите, прочитани се 29 документи на општината, 43 дополнителни датотеки и договорите од националниот портал.', en: 'The pages in the menu and the school, kindergarten and company sites were opened, links were checked, and 29 documents of the municipality, 43 further files and the contracts on the national portal were read.' },
    schoolsNotRead: { mk: 'Членовите се оние прочитани за Карпош (29 и 30.11.2026) и не се читани одново. Само дел од датотеките на училиштата се прочитани.', en: 'The articles are those read for Karpoš (29 and 30 Nov 2026) and were not read again. Only some school files were read.' },
    schoolsChecked: { mk: 'Проверено на 1 декември 2026, а за ООУ „Св. Кирил и Методиј“ на 22 декември 2026.', en: 'Checked on 1 December 2026, and for the Sv. Kiril i Metodij school on 22 December 2026.' },
    sessionsMeasured: { mk: 'Записници од седниците не најдовме. Сите 15 седници од декември 2025 до ноември 2026 се пренесувани и снимени на каналот на општината, во 19 снимки; 18-те што ги проверивме имаат само автоматски титлови. Одлуките се објавуваат во службениот гласник.', en: 'No minutes of the sessions were found. All 15 sessions from December 2025 to November 2026 were streamed and recorded on the municipality’s channel, in 19 recordings; the 18 we checked have only automatic captions. The decisions are published in the official gazette.' },
  },
  today: {
    popravi: [
      { big: { mk: 'Без следење', en: 'No follow-up' }, label: { mk: 'Пријавите што се праќаат преку формуларот на општината и нивниот исход не се прикажуваат.', en: 'Reports sent through the municipality’s form, and what became of them, are not shown.' }, source: day(['Страницата за предлози и проблеми', 'The page for suggestions and problems']), href: U.report },
    ],
    budzet: [
      { big: '1.674.375.140', label: { mk: 'денари е буџетот за 2026 по измената од 13 ноември.', en: 'denars is the 2026 budget after the revision of 13 November.' }, source: day(['Службен гласник 13/2026', 'Official Gazette 13/2026']), href: GAZETTE_13_PAGE },
      { big: '0 / 320', label: { mk: 'страници од пет буџетски документи (2024 до 2026) имаат текст што се пребарува.', en: 'pages of five budget documents (2024 to 2026) have searchable text.' }, source: day(['Документите од сајтот на општината', 'The documents from the municipality’s site']), href: U.budget },
    ],
    sovet: [
      { big: '180 / 892', label: { mk: 'страници во гласниците за 2026 се скенирани: се пребарува само заглавието.', en: 'pages in the 2026 gazettes are scans: only the header can be searched.' }, source: { mk: 'Гласниците од сајтот на општината, 28.12.2026', en: 'The gazettes from the municipality’s site, 28 Dec 2026' }, href: U.gazettes },
      { big: '9 / 14', label: { mk: 'покани за седници се објавени помалку од 7 дена пред седницата.', en: 'session invitations appeared less than 7 days ahead.' }, source: day(['Страницата „Дневен ред“', 'The agenda page']), href: U.agendas },
    ],
    izvestaj: [
      { big: '7 / 1.118', label: { mk: 'линкови кон датотеки и страници на сајтот не се отвораат.', en: 'links to files and pages on the site do not open.' }, source: day(['Проверка на линковите', 'Link check']), href: U.infoList },
    ],
    prashaj: [
      { big: { mk: '20 дена', en: '20 days' }, label: { mk: 'По закон, секоја институција мора да одговори на барање за информации од јавен карактер. Секој може да праша, без да објаснува зошто.', en: 'By law, every public body must answer a request for public information. Anyone can ask, without saying why.' }, source: { mk: 'Закон за слободен пристап до информации од јавен карактер', en: 'Law on Free Access to Public Information' } },
    ],
  },
  paperTrail: {
    service: { mk: 'решение за комунална такса за користење на просторот пред деловна просторија', en: 'the decision on the municipal fee for using the space in front of business premises' },
    steps: [
      { kind: 'form', what: { mk: 'Пронајдете ја услугата во „Регистар на услуги“ на веб-страницата на општината. Страницата ја именува услугата, ја дава таксата од 15 денари на м² на ден и административната такса од 600 денари.', en: 'Find the service in the “Register of services” on the municipality’s website. The page names the service and gives the fee of 15 denars per m² per day and the administrative fee of 600 denars.' } },
      { kind: 'form', what: { mk: 'Страницата не ги набројува потребните документи: пишува дека се наведени во формуларот. Под „Забелешка“ се наведени три барања и две е-форми.', en: 'The page does not list the documents needed: it says they are named in the form. Under “Note” it lists three requests and two e-forms.' } },
      { kind: 'form', what: { mk: 'Барањето се поднесува во архивата на општината, барака бр. 6; решението се врачува лично во секторот за урбанизам.', en: 'The request is handed in at the municipality’s archive, booth no. 6; the decision is collected in person at the urban planning sector.' } },
      { kind: 'form', what: { mk: 'Според страницата: решението се изготвува во рок од 7 дена, треба да се подигне во рок од 3 дена и да се уплати во рок од 10 дена од приемот. Рок за жалба: 30 дена.', en: 'According to the page: the decision is drawn up within 7 days, has to be collected within 3 days and paid within 10 days of receipt. Time to appeal: 30 days.' } },
      { kind: 'measure', what: { mk: 'Отворете го формуларот: кои документи бара? Може ли да се пополни на екран или се печати?', en: 'Open the form: which documents does it ask for? Can it be filled in on screen, or is it printed?' } },
      { kind: 'measure', what: { mk: 'Колку чекање на шалтерот и колку дена навистина поминуваат до решението?', en: 'How long is the wait at the counter, and how many days really pass before the decision?' } },
    ],
  },
  foi: {
    contact: { officer: 'deniza.naumoska@centar.gov.mk', general: 'kontakt@centar.gov.mk', source: 'https://www.centar.gov.mk/informacii/sloboden-pristap-informacii/informacii-javen-karakter', seen: '2026-12-23' },
    // the schools, kindergartens and companies the findings cover; a finding about exactly one of them preselects it
    bodies: [{ mk: 'Општина Центар', en: 'Municipality of Centar' }, ...AGENCIES.filter((a) => a.id !== 'council').map((a) => ({ ...a.name, agency: a.id }))],
    starters: [
      { mk: 'Буџетот за 2026 и завршната сметка за 2025 во формат што може да се пребарува (Excel или Word).', en: 'The 2026 budget and the 2025 final account in a searchable format (Excel or Word).' },
      { mk: 'Записниците од седниците на Советот одржани во 2026.', en: 'The minutes of the Council sessions held in 2026.' },
      { mk: 'Колку пријави за дупки и улично осветлување примивте оваа година и колку се решени?', en: 'How many pothole and street-light reports did you receive this year, and how many were fixed?' },
    ],
  },
  reportCard: {
    grades: [
      { grade: 'fail', site: 'centar.gov.mk', href: U.corruption, what: { mk: '„Пријави корупција“ е празна страница', en: '“Report corruption” is an empty page' } },
      { grade: 'fail', site: 'centar.gov.mk', href: U.budget, what: { mk: 'Буџетите се скенирани што не се пребаруваат', en: 'The budgets are scans that cannot be searched' } },
      { grade: 'fail', site: 'centar.gov.mk', href: U.infoList, what: { mk: 'Линкови кон стратегии и закони не се отвораат', en: 'Links to strategies and laws do not open' } },
      { grade: 'warn', site: 'centar.gov.mk', href: U.sub, what: { mk: 'Внатрешните страници се пошироки од телефонот', en: 'Inner pages are wider than a phone screen' } },
      { grade: 'warn', site: 'centar.gov.mk', href: U.fees, what: { mk: 'Празни страници и текст од образец', en: 'Empty pages and placeholder text' } },
    ],
  },
}

export default town
addAmendmentFindings(town, AMENDMENT_FINDINGS)
