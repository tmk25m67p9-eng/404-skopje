/**
 * Karpoš. First written by `npm run new-town karpos` from an automatic reading of https://karpos.gov.mk on 29 Nov 2026
 * (kit/audits/karpos*.json), then checked by hand the same day and edited. It is hand work now: do NOT run new-town with --force,
 * which would overwrite this file. The findings were reviewed on 29 Nov 2026.
 *
 * The findings are in findings.ts; register.ts and severity.ts hold what is said about each; duties.ts what the law says must be public.
 *
 * budget.ts (summed by script from the Excel tables), decisions.ts (from the 18th session's minutes) and reporting.ts feed three tools,
 * and schools.ts the schools table. All of these, and findings 35 on, were added on 29 Nov 2026 and are NOT yet reviewed.
 * Still to fill in (each unlocks a tool; add its slug to `ready` when done):
 *   paperTrail  one real service traced from its form, step by step
 *   notices     real notices from the municipality's site; optional rumour
 *   visitor     visitor texts
 */
import type { Town } from '../../town/types'
import CARD from './card.json'
import CONTRACTS_JSON from './contracts.json'
import AMENDMENTS from './amendments.json'
import AMENDMENT_FINDINGS from './amendment-findings.json'
import { addAmendmentFindings } from '../../town/amendmentFindings'
import { PLAIN_EN } from './contracts-plain'
import { CONTRACTS } from './contracts'
import { FINDINGS, SCH, U } from './findings'
import { AREAS, CERTAINTY, CLASSIFICATION, HEADLINES, WEIGHT } from './register'
import { SEVERITY } from './severity'
import CARDS from './cards.json'
import { checksOf } from '../../storyChecks'
import { DUTIES, DUTY_TOPIC } from './duties'
import { HOME } from './home'
import { AGENCIES } from './agencies'
import { AREAS as BUDGET_AREAS, BUDGET_PDF, BUDGET_TOTAL, INCOME } from './budget'
import { DECISIONS, MINUTES_18 } from './decisions'
import { COUNCIL_TOOL } from './council'
import { SCHOOL_DUTIES } from './schools'
import { INSTITUTIONS } from './institutions'
import { LEGIBILITY } from './legibility'
import { REPORTING } from './reporting'
import { DOCUMENTS, DOC_TOPIC } from './documents'
import { STORY_FACTS } from './storyFacts'
import { LIMITS, FIXES, CONTEXT } from './notes'
import { ASKS } from './asks'
import { CHANGES } from './changes'
import { RECHECK } from './recheck'
import { LINKS } from './links'
import { SESSIONS } from './sessions'

const day = (what: [string, string]) => ({ mk: `${what[0]}, 29.11.2026`, en: `${what[1]}, 29 Nov 2026` })

const town: Town = {
  ...CARD, // name, official name, website and the date of the last check
  slug: 'karpos',
  ready: ['popravi', 'hartija', 'budzet', 'sovet', 'prashaj', 'izvestaj'],
  hiddenApps: ['izvestaj'], // switched off: remove the name to bring that app back
  statute: {
    url: U.statutePage,
    name: { mk: 'Статут на Општина Карпош', en: 'Statute of the Municipality of Karpoš' },
    note: { mk: 'Страницата на општината. Документот (29 страници) нема текст што се пребарува.', en: 'The municipality’s page. The document (29 pages) has no searchable text.' },
  },
  storyFacts: STORY_FACTS,
  asks: ASKS,
  limits: LIMITS,
  fixes: FIXES,
  context: CONTEXT,
  recheck: RECHECK,
  links: LINKS,
  changes: CHANGES,
  reporting: REPORTING,
  findings: { ...FINDINGS, areas: AREAS },
  // looked at on 29 Nov 2026: these show people (photographs, appointed officials' names and telephones, a signed report).
  // The councillors' page is saved: it was decided that elected officials shown in their role may appear.
  // added 29 Nov 2026 with findings 35 on: the school pages below show people's names or photographs, so only a fingerprint is kept
  noScreenshot: [U.corruption, U.invitation, U.home, U.access, U.accessReport, U.openness, U.budgetNews, SCH.officerNone, SCH.staff, SCH.mailbox, SCH.kindergartenWords, SCH.a11y, SCH.lang, SCH.phone, SCH.http, SCH.oldProgramme, U.schoolsPage, U.prolet, U.quarterlyNews, SCH.scans],
  // traced on 6 Dec 2026 from the form file itself (the 2026 newborn request, 2 pages, a PDF to print)
  paperTrail: {
    service: { mk: 'паричен надоместок за новороденче', en: 'the one-off payment for a newborn baby' },
    steps: [
      { kind: 'form', what: { mk: 'Пронајдете го формуларот на страницата „Формулари“ на веб-страницата на општината: барање во PDF за печатење (две страници).', en: 'Find the form on the “Forms” page of the municipality’s website: a request as a PDF to print (two pages).' } },
      { kind: 'form', what: { mk: 'Испечатете го и пополнете го рачно: имиња на родителите, сродство, пол, датум и место на раѓање, адреса, населено место, телефон, датум и потпис.', en: 'Print it and fill it in by hand: the parents’ names, relationship, sex, date and place of birth, address, place, telephone, date and signature.' } },
      { kind: 'form', what: { mk: 'Фотокопирајте ги личните карти на двајцата родители.', en: 'Photocopy both parents’ ID cards.' } },
      { kind: 'form', what: { mk: 'Фотокопирајте ја картичката од трансакциската сметка на еден од родителите.', en: 'Photocopy the bank account card of one of the parents.' } },
      { kind: 'form', what: { mk: 'Извадете извод од матичната книга на родените за детето и направете копија.', en: 'Get the child’s birth certificate extract and photocopy it.' } },
      { kind: 'form', what: { mk: 'Обезбедете потврда за приходите на родителите (оригинал) или потврда од Агенцијата за вработување дека лицето е невработено; за самохран родител, документ што го потврдува тоа.', en: 'Get a certificate of the parents’ income (the original) or one from the Employment Agency that a parent is unemployed; for a single parent, a document that shows it.' } },
      { kind: 'measure', what: { mk: 'Формуларот не кажува каде и како се поднесува. Колку чекање?', en: 'The form does not say where or how to hand it in. How long is the wait?' } },
      { kind: 'measure', what: { mk: 'Чекајте решение. Колку дена? Како ве известуваат?', en: 'Wait for a decision. How many days? How do they tell you?' } },
    ],
  },
  institutions: INSTITUTIONS,
  legibility: LEGIBILITY,
  checkedTranscript: 'bbEpz8J-nwg', // part one of the 18th session, 28 Sep 2026: names removed by list and pattern, 6 Dec 2026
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
  documents: DOCUMENTS,
  exampleFindings: { budget: 2 },
  readableBudget: {
    doc: 'budzet-2026',
    title: { mk: 'Буџетот за 2026, прочитан', en: 'The 2026 budget, made readable' },
    text: { mk: 'Буџетот од 30 страници е запишан со латинични кодови и не се пребарува на кирилица. Овде е претворен во кирилица, со пребарување и резиме, а збировите се проверени.', en: 'The 30-page budget is stored in Latin codes and cannot be searched in Cyrillic. Here it is in Cyrillic, with search, a summary and totals that were checked.' },
  },
  docTopic: DOC_TOPIC,
  contracts: CONTRACTS,
  contractsAll: { ...CONTRACTS_JSON, plainEn: PLAIN_EN, amendments: AMENDMENTS },
  budget: {
    sourceNote: { mk: 'Бројките се собрани со програма од двете Excel-табели за третата измена на буџетот на страницата „Буџет“ (приходи и расходи, сите извори). Двете даваат 2.213.758.018 денари, колку што пишува во Службен гласник 19/2026. Групирањето по области и имињата на разбирлив јазик се наши.', en: 'The figures were added up by a program from the two Excel tables of the third budget revision on the Budget page (income and spending, all sources). Both come to 2,213,758,018 denars, the total printed in Official Gazette 19/2026. The grouping into areas and the plain names are ours.' },
    amendment: { mk: 'Ова е буџетот по третата измена, изгласана на 6.11.2026. Веста на општината за таа измена пишува дека вкупниот износ се намалува, а тој расте.', en: 'This is the budget after the third revision, voted on 6 Nov 2026. The municipality’s news post on that revision says the total goes down; it goes up.' },
    amendmentFinding: 34,
    year: 2026, pdf: BUDGET_PDF, total: BUDGET_TOTAL, areas: BUDGET_AREAS, income: INCOME, namedProjects: [],
  },
  council: {
    tool: COUNCIL_TOOL,
    sessionsPage: U.agendas,
    gazette: { n: '18. седница', url: MINUTES_18, session: '2026-09-28', label: { mk: 'Записник од 18. седница', en: 'Minutes of the 18th session' } },
    decisions: DECISIONS,
  },
  sessions: SESSIONS,
  notes: {
    documentsLead: { mk: 'Годишниот извештај е скениран и не се пребарува. Овде е прочитан со машина, со пребарување, секогаш до оригиналната страница. Машинското читање греши, особено кај броеви и имиња.', en: 'The annual report is a scan that cannot be searched. Here it is read by machine, with search, always beside the original page. Machine reading makes mistakes, above all in numbers and names.' },
    sessionsMeasured: { mk: 'Записниците од 17. и 18. седница се пребарливи PDF-документи. Дневните редови се објавени до 22. седница (21.12.2026), а информациите од седниците до 20. (6.11.2026). Една страница наведува 69 снимки од седници на YouTube, до 10.12.2026; четири се приватни. Проверено на 24.12.2026. За 27 снимки на 29.11.2026 имаше автоматски титлови; тие стојат само на компјутерот на кој се проверува и не се објавуваат.', en: 'The minutes of the 17th and 18th sessions are searchable PDFs. Agendas are published up to the 22nd session (21 Dec 2026), and session summaries up to the 20th (6 Nov 2026). One page lists 69 session recordings on YouTube, up to 10 Dec 2026; four are private. Checked 24 Dec 2026. On 29 Nov 2026 automatic captions were found for 27 recordings; they stay on the checking computer and are not published.' },
    schoolsNotRead: { mk: 'Членовите 33, 49, 129, 130 и 159 од Законот за основното образование се прочитани одново (пречистен текст од мај 2025, измени до 74/2025); подоцнежните измени (250/25, 111/26) не се проверени. Законот за заштита на личните податоци не е прочитан. Прочитани се до 45 страници од секој сајт и 68 тековни датотеки до кои водат; датотеките на Google Drive не се отворени, бидејќи неговите правила за автоматски програми не дозволуваат преземање. Градинките не се во оваа табела.', en: 'Articles 33, 49, 129, 130 and 159 of the Law on Primary Education were read again (consolidated text of May 2025, amendments to 74/2025); later amendments (250/25, 111/26) were not checked. The personal-data law was not read. Up to 45 pages of each site were read, and 68 current files they link to; files on Google Drive were not opened, because its rules for automated programs do not allow downloading them. Kindergartens are not in this table.' },
    schoolsChecked: { mk: 'Проверено во прелистувач, 29 ноември 2026.', en: 'Checked in a browser, 29 November 2026.' },
    contractsOnSite: { mk: 'Страницата „Јавни набавки“ на општината ги вградува списоците од порталот.', en: 'The municipality’s “Public procurement” page embeds the portal’s lists.' },
    dutiesChecked: { mk: 'Проверени се страниците на сајтот на 29.11.2026; текстот на PDF-документите не е пребаран за секоја обврска. Дел од обврските се проверени повторно на 20.12.2026.', en: 'The site’s pages were checked on 29 November 2026; the text of PDF documents was not searched for each duty. Some duties were checked on 20 Dec 2026.' },
    reportChannel: { mk: 'Каналот на општината (лице за заштитено пријавување), на нејзината страница „Пријави корупција“. Внимавајте: пријавата оди во самата институција.', en: 'The municipality’s channel (a person for protected reporting), on its “Report corruption” page. Note that the report goes to the institution itself.' },
  },
  today: {
    popravi: [
      { big: { mk: 'Линкот не одговори', en: 'The link did not answer' }, label: { mk: 'Линкот „Пријави проблем“ на страницата „Услуги“ не одговори, а адресата зад „Пријави.мк“ не се разреши.', en: 'The “Report a problem” link on the Services page did not answer, and the address behind “Prijavi.mk” did not resolve.' }, source: day(['Проверка на линковите, рано во недела', 'Link check, early on a Sunday']), href: U.services },
    ],
    budzet: [
      { big: '2.213.758.018', label: { mk: 'денари е буџетот за 2026 по третата измена.', en: 'denars is the 2026 budget after its third revision.' }, source: day(['Excel-табелите на страницата „Буџет“', 'The Excel tables on the Budget page']), href: U.budget },
    ],
    izvestaj: [
      { big: '26.824 / 27.760', label: { mk: 'слики во библиотеката на сајтот немаат опис (alt текст), меѓу прочитаните 30.073 од 45.464 датотеки.', en: 'images in the site’s media library have no description (alt text), among the 30,073 of 45,464 files read.' }, source: day(['Автоматско читање на karpos.gov.mk', 'Automatic reading of karpos.gov.mk']), href: U.home },
    ],
    sovet: [
      { big: '12 / 19', label: { mk: 'службени гласници од 2026 немаат ниту една страница што може да се пребара.', en: 'official gazettes of 2026 have not one page that can be searched.' }, source: day(['Преземените гласници', 'The downloaded gazettes']), href: U.gazettes },
    ],
    prashaj: [
      { big: { mk: '20 дена', en: '20 days' }, label: { mk: 'По закон, секоја институција мора да одговори на барање за информации од јавен карактер. Секој може да праша, без да објаснува зошто.', en: 'By law, every public body must answer a request for public information. Anyone can ask, without saying why.' }, source: { mk: 'Закон за слободен пристап до информации од јавен карактер', en: 'Law on Free Access to Public Information' } },
      { big: '73 / 73', label: { mk: 'барања за информации во 2025 се позитивно одговорени, според извештајот на општината.', en: 'requests for information in 2025 were answered positively, according to the municipality’s report.' }, source: day(['Годишен извештај за 2025 на општината', 'The municipality’s 2025 annual report']), href: U.accessReport },
    ],
    vesti: [
      { big: '56', label: { mk: 'објави на страницата на општината во последните 30 дена. Колку од нив стигнаа до тебе?', en: 'posts on the municipality’s site in the last 30 days. How many of them reached you?' }, source: day(['Автоматско читање на karpos.gov.mk', 'Automatic reading of karpos.gov.mk']), href: U.home },
    ],
  },
  foi: {
    contact: { officer: 'mile.stevkov@karpos.gov.mk', general: 'kontakt@karpos.gov.mk', source: 'https://karpos.gov.mk/%D1%81%D0%BB%D0%BE%D0%B1%D0%BE%D0%B4%D0%B5%D0%BD-%D0%BF%D1%80%D0%B8%D1%81%D1%82%D0%B0%D0%BF-%D0%B4%D0%BE-%D0%B8%D0%BD%D1%84%D0%BE%D1%80%D0%BC%D0%B0%D1%86%D0%B8%D0%B8-2/', seen: '2026-12-23' },
    // the schools and kindergartens the findings cover; a finding about exactly one of them preselects it
    bodies: [{ mk: 'Општина Карпош', en: 'Municipality of Karpoš' }, ...AGENCIES.filter((a) => a.id !== 'council').map((a) => ({ ...a.name, agency: a.id }))],
    starters: [
      { mk: 'Годишниот буџет за 2026 и завршната сметка за 2025 во Word или Excel, со кирилица во Уникод фонт.', en: 'The 2026 budget and the 2025 annual account as Word or Excel files, in Cyrillic with Unicode fonts.' },
      { mk: 'Колку пријави за дупки и улично осветлување примивте оваа година и колку се решени?', en: 'How many pothole and street-light reports did you receive this year, and how many were fixed?' },
    ],
  },
  reportCard: {
    grades: [
      { grade: 'fail', site: 'karpos.gov.mk', href: U.home, what: { mk: 'Банери на насловната водат до адреси што не одговараат или не постојат', en: 'Home page banners lead to addresses that do not answer or do not exist' } },
      { grade: 'fail', site: 'karpos.gov.mk', href: U.gazettes, what: { mk: 'Повеќето службени гласници од 2026 не се пребаруваат', en: 'Most 2026 official gazettes cannot be searched' } },
      { grade: 'warn', site: 'karpos.gov.mk', href: U.home, what: { mk: 'Фонтови од Google се вчитуваат пред посетителот да избере', en: 'Google fonts load before the visitor chooses' } },
      { grade: 'warn', site: 'karpos.gov.mk', href: U.empty, what: { mk: 'Празни страници', en: 'Empty pages' } },
    ],
  },
}

export default town
addAmendmentFindings(town, AMENDMENT_FINDINGS)
