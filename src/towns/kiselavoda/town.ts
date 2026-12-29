/**
 * Kisela Voda: started by `npm run new-town kiselavoda` from an audit of https://opstinakiselavoda.gov.mk on 2026-12-20 (raw audit: kit/audits/kiselavoda.json),
 * then filled by hand in the same session from the pages read that day (see findings.ts). Everything here is a draft, NOT approved by a person.
 * Filled on 21 Dec 2026 after permission for nine downloads: the budget by area, the readable budget, the council's decisions (15th session, gazette no. 10),
 * the legibility scorecard and the unreadable-file list. Not filled (docs/unattended/QUESTIONS-kiselavoda.md): promises with a date, the dead-link list,
 * the weekly-update flag (kept off, as for the other new places).
 */
import type { Town } from '../../town/types'
import CARD from './card.json'
import { FINDINGS, U } from './findings'
import { AREAS, CERTAINTY, CLASSIFICATION, HEADLINES, WEIGHT } from './register'
import { SEVERITY } from './severity'
import CARDS from './cards.json'
import { checksOf } from '../../storyChecks'
import { LIMITS, FIXES, CONTEXT } from './notes'
import { ASKS } from './asks'
import { RECHECK } from './recheck'
import { LINKS } from './links'
import { CHANGES } from './changes'
import { STORY_FACTS } from './storyFacts'
import { HOME } from './home'
import CONTRACTS_JSON from './contracts.json'
import AMENDMENTS from './amendments.json'
import AMENDMENT_FINDINGS from './amendment-findings.json'
import { addAmendmentFindings } from '../../town/amendmentFindings'
import { CONTRACTS } from './contracts'
import { PLAIN_EN } from './contracts-plain'
import { DUTIES, DUTY_TOPIC } from './duties'
import { DOCUMENTS, DOC_TOPIC } from './documents'
import { AGENCIES } from './agencies'
import { INSTITUTIONS } from './institutions'
import { SCHOOL_DUTIES } from './schools'
import { REPORTING } from './reporting'
import { LEGIBILITY } from './legibility'
import { DECISIONS, GAZETTE_PDF } from './decisions'
import { COUNCIL_TOOL } from './council'
import { AREAS as BUDGET_AREAS, BUDGET_PDF, BUDGET_TOTAL, INCOME } from './budget'
import { SESSIONS } from './sessions'

const town: Town = {
  ...CARD, // name, official name, website and the date of the last check
  slug: 'kiselavoda',
  findings: { ...FINDINGS, areas: AREAS },
  // pages that name officials or private contact details are saved without a picture (rules: Reading other websites)
  noScreenshot: [U.contact, U.foi, U.report, U.schools, U.portal],
  asks: ASKS,
  recheck: RECHECK,
  links: LINKS,
  changes: CHANGES,
  storyFacts: STORY_FACTS,
  legibility: LEGIBILITY,
  readableBudget: {
    doc: 'budzet-2026',
    title: { mk: 'Првичниот буџет за 2026, прочитан', en: 'The original 2026 budget, made readable' },
    text: { mk: 'Скенираниот буџет од 39 страници, усвоен на 30.12.2025, е прочитан со машина: со пребарување. Збировите од член 1 се проверени. Не е верзијата по ребалансите.', en: 'The 39-page scanned budget adopted on 30 Dec 2025, read by machine, with search. The totals in Article 1 were checked. It is not the version after the revisions.' },
  },
  council: {
    tool: COUNCIL_TOOL,
    gazette: { n: '10', url: GAZETTE_PDF, session: '2026-09-10', label: { mk: 'Службен гласник бр. 10 од 21.09.2026', en: 'Official gazette no. 10 of 21 Sep 2026' } },
    decisions: DECISIONS,
  },
  budget: {
    sourceNote: { mk: 'Бројките се од билансот на расходи (колоната „Ребаланс“) во изменувањето на буџетот од 15 седница (10.09.2026), објавено во Службен гласник бр. 10 од 2026. Цифрите се од текстот на датотеката и од машинско читање (OCR) и се проверени со собирање: ставките се собираат точно до групата, а седумте групи до 1.722.555.384 денари. Членот 1 ги прикажува расходите како 1.709.615.384, без отплатата на главница од 12.940.000.', en: 'The figures are from the spending balance (the “Rebalans” column) of the budget change of the 15th session (10 Sep 2026), printed in official gazette no. 10 of 2026. The digits come from the file’s text and from a machine reading (OCR) and were checked by adding up: the items add exactly to their group, and the seven groups to 1,722,555,384 denars. Article 1 shows spending as 1,709,615,384, without the 12,940,000 loan repayment.' },
    amendment: { mk: 'Ова е буџетот по ребалансот од 10.09.2026. Првично усвоен на 30.12.2025 (1.578.271.060) и изменет на 11 седница на 22.05.2026; бројките на тие две верзии не се внесени.', en: 'This is the budget after the revision of 10 Sep 2026. It was adopted on 30 Dec 2025 (1,578,271,060) and changed at the 11th session on 22 May 2026; the figures of those two versions are not entered.' },
    year: 2026, pdf: BUDGET_PDF, total: BUDGET_TOTAL, areas: BUDGET_AREAS, income: INCOME, namedProjects: [],
  },
  statute: {
    url: U.statute,
    name: { mk: 'Статут на Општина Кисела Вода', en: 'Statute of the Municipality of Kisela Voda' },
    note: { mk: 'Пречистен текст од декември 2019 (решение од 8.1.2020), објавен како текст на страница на сајтот на општината, со линкови до измените. Читан на 20.12.2026; не е споредуван со тековната состојба.', en: 'Consolidated text of December 2019 (decision of 8 Jan 2020), published as the text of a page on the municipality’s site, with links to the amendments. Read on 20 Dec 2026; not compared with the current state.' },
  },
  sessions: SESSIONS,
  notes: {
    contractsOnSite: { mk: 'Страницата „Јавни набавки“ на сајтот на општината има четири копчиња што водат до списоците на националниот портал; договорите се таму.', en: 'The “Public procurement” page on the municipality’s site has four buttons that lead to the national portal’s lists; the contracts are there.' },
    dutiesChecked: { mk: 'Проверени се менито и страниците на сајтот на 20.12.2026; девет датотеки се преземени на 21.12.2026 (буџет, ребаланс, завршна сметка, годишен извештај, гласници бр. 1 и 10, квартален извештај, акти од 2024); останатите не се преземени. Повеќето обврски без страница се означени „не е проверено“.', en: 'The menu and the pages of the site were checked on 20 Dec 2026; nine files were downloaded on 21 Dec 2026 (budget, revision, final account, annual report, gazettes 1 and 10, quarterly report, acts of 2024); the others were not. Most duties without a page of their own are marked “not checked”.' },
    howChecked: { mk: 'Прочитани се 21 страница на сајтот (по едно барање, со пауза), листите на објави преку јавниот интерфејс, заглавијата на 12 датотеки (без преземање), безбедната врска на двете адреси и договорите од националниот портал. Сајтот повремено одговараше „503“ (наод 3), па читањето е ограничено.', en: 'We read 21 pages of the site (one request at a time, with a pause), the lists of posts through the public interface, the headers of 12 files (no download), the secure connection of both addresses and the contracts from the national portal. The site sometimes answered “503” (finding 3), so the reading is limited.' },
    schoolsNotRead: { mk: 'Од училиштата и градинките е прочитана само насловната страница на секое. Сајтот на ООУ „Круме Кепески“ одговори со грешка 500, а адресата на ООУ „Кузман Шапкарев“ не се отвора.', en: 'Of the schools and kindergartens only the home page of each was read. The site of Krume Kepeski Primary School answered with error 500, and the address of Kuzman Šapkarev Primary School does not open.' },
    schoolsChecked: { mk: 'Насловните страници на училиштата и градинките се проверени на 20 декември 2026.', en: 'The home pages of the schools and kindergartens were checked on 20 December 2026.' },
    sessionsMeasured: { mk: 'Записници од седниците не најдовме. Страницата за дневни редови има шест ставки од мај 2024; повиците за седници од 2023–2024 се објави на сајтот.', en: 'We found no minutes of sessions. The agendas page has six items from May 2024; calls to sessions of 2023–2024 are posts on the site.' },
  },
  paperTrail: {
    service: { mk: 'барање за извод од план или уверение за катастарска парцела (формулар од страницата „Формулари“)', en: 'a request for an extract from the plan or a certificate for a cadastral parcel (a form on the “Forms” page)' },
    steps: [
      { kind: 'form', what: { mk: 'Страницата „Формулари“ нуди формулари како PDF датотеки, меѓу нив „Барање за извод од план“ и „Барање за уверение за КП“. Дел од линковите водат до старата адреса.', en: 'The “Forms” page offers forms as PDF files, among them “Request for an extract from the plan” and “Request for a certificate for a cadastral parcel”. Some of the links lead to the old address.' } },
      { kind: 'form', what: { mk: 'Менито има и „Е-извод од план“ (gis.kiselavoda.gov.mk) и „Е-сервиси“ (euslugi.opstinakiselavoda.gov.mk). Не се отворени: не е проверено дали барањето може да се поднесе на екран.', en: 'The menu also has “E-extract from the plan” (gis.kiselavoda.gov.mk) and “E-services” (euslugi.opstinakiselavoda.gov.mk). They were not opened: whether the request can be made on screen was not checked.' } },
      { kind: 'measure', what: { mk: 'Отворете го формуларот: кои документи бара? Може ли да се пополни на екран или се печати?', en: 'Open the form: which documents does it ask for? Can it be filled in on screen or is it printed?' } },
      { kind: 'measure', what: { mk: 'Колку чекање на шалтерот и колку дена навистина поминуваат до одговорот?', en: 'How long is the wait at the counter, and how many days pass before the answer?' } },
    ],
  },
  home: HOME,
  contracts: CONTRACTS,
  contractsAll: { ...CONTRACTS_JSON, plainEn: PLAIN_EN, amendments: AMENDMENTS },
  duties: DUTIES,
  dutyTopic: DUTY_TOPIC,
  documents: DOCUMENTS,
  agencies: AGENCIES,
  schools: SCHOOL_DUTIES,
  institutions: INSTITUTIONS,
  reporting: REPORTING,
  docTopic: DOC_TOPIC,
  limits: LIMITS,
  fixes: FIXES,
  context: CONTEXT,
  priority: WEIGHT,
  severity: SEVERITY,
  checks: checksOf(CARDS),
  headlines: HEADLINES,
  classification: CLASSIFICATION,
  certainty: CERTAINTY,
  ready: ['popravi', 'hartija', 'budzet', 'sovet', 'prashaj', 'izvestaj'],
  hiddenApps: ['izvestaj'], // switched off: remove the name to bring that app back
  today: {
    "izvestaj": [
      {
        "big": "752 / 752",
        "label": {
          "mk": "слики во библиотеката на сајтот немаат опис (alt текст), меѓу прочитаните 790 од 11.784 датотеки.",
          "en": "images in the site’s media library have no description (alt text), among the 790 of 11,784 files read."
        },
        "source": {
          "mk": "Преглед на opstinakiselavoda.gov.mk, 20.12.2026",
          "en": "Scan of opstinakiselavoda.gov.mk, 20 Dec 2026"
        },
        "href": "https://opstinakiselavoda.gov.mk"
      }
    ],
    "sovet": [
      {
        "big": "2024",
        "label": {
          "mk": "е годината на последните дневни редови („Решение за 34 до 39 седница“) на страницата за дневни редови; страницата за одлуки има една датотека за 2024.",
          "en": "is the year of the latest agendas (“Decision for the 34th to 39th session”) on the agendas page; the decisions page has one file for 2024."
        },
        "source": {
          "mk": "Страниците „Дневни редови“ и „Усвоени одлуки“, 20.12.2026",
          "en": "The “Agendas” and “Adopted decisions” pages, 20 Dec 2026"
        },
        "href": "https://opstinakiselavoda.gov.mk/dnevni-redovi/"
      },
      {
        "big": "PDF",
        "label": {
          "mk": "Одлуките на Советот излегуваат во „Службен гласник“: PDF на правен јазик.",
          "en": "Council decisions come out in the “Official Gazette”: a PDF in legal language."
        },
        "source": {
          "mk": "Најнов службен гласник на страницата",
          "en": "Latest official gazette on the site"
        },
        "href": "https://opstinakiselavoda.gov.mk/wp-content/uploads/2026/12/Sluzben-glasnik-na-Opstina-Kisela-Voda-br.-10-2026.pdf"
      }
    ],
    "prashaj": [
      {
        "big": {
          "mk": "20 дена",
          "en": "20 days"
        },
        "label": {
          "mk": "По закон, секоја институција мора да одговори на барање за информации од јавен карактер. Секој може да праша, без да објаснува зошто.",
          "en": "By law, every public body must answer a request for public information. Anyone can ask, without saying why."
        },
        "source": {
          "mk": "Закон за слободен пристап до информации од јавен карактер",
          "en": "Law on Free Access to Public Information"
        }
      },
      {
        "big": "4",
        "label": {
          "mk": "Страницата на општината наведува четири службени лица за посредување со информации од јавен карактер, со е-пошта и телефон, и образец за барање и за жалба.",
          "en": "The municipality’s page names four officers for information of a public character, with e-mail and telephone, and a request form and an appeal form."
        },
        "source": {
          "mk": "Страницата „Лица за посредување со информации“, 20.12.2026",
          "en": "The page “Persons mediating information”, 20 Dec 2026"
        },
        "href": "https://opstinakiselavoda.gov.mk/%d0%bb%d0%b8%d1%86%d0%b0-%d0%b7%d0%b0-%d0%bf%d0%be%d1%81%d1%80%d0%b5%d0%b4%d1%83%d0%b2%d0%b0%d1%9a%d0%b5-%d1%81%d0%be-%d0%b8%d0%bd%d1%84%d0%be%d1%80%d0%bc%d0%b0%d1%86%d0%b8%d0%b8-%d0%be%d0%b4-%d1%98/"
      }
    ],
    "vesti": [
      {
        "big": "30",
        "label": {
          "mk": "објави на страницата на општината во последните 30 дена. Колку од нив стигнаа до тебе?",
          "en": "posts on the council’s site in the last 30 days. How many of them reached you?"
        },
        "source": {
          "mk": "Преглед на opstinakiselavoda.gov.mk, 20.12.2026",
          "en": "Scan of opstinakiselavoda.gov.mk, 20 Dec 2026"
        },
        "href": "https://opstinakiselavoda.gov.mk"
      }
    ],
    "budzet": [
      {
        "big": "2026",
        "label": {
          "mk": "е годината на најновиот буџет на страницата „Буџети“ (од 16.2.2026), со ребаланс (датотека од 24.9.2026; измена од 22.5.2026) и подоцнежна измена од 10.9.2026 во гласникот. Страницата има буџети и од 2022 до 2025.",
          "en": "is the year of the newest budget on the “Budgets” page (dated 16 Feb 2026), with a revision (file dated 24 Sep 2026; change of 22 May 2026) and a later change of 10 Sep 2026 in the gazette. The page also has budgets from 2022 to 2025."
        },
        "source": {
          "mk": "Страницата „Буџети“, 20.12.2026",
          "en": "The “Budgets” page, 20 Dec 2026"
        },
        "href": "https://opstinakiselavoda.gov.mk/%d0%b1%d1%83%d1%9f%d0%b5%d1%82%d0%b8/"
      }
    ]
  },
  foi: {
    contact: { officer: 'nevenka.kusenikova@kiselavoda.gov.mk', general: 'contact@kiselavoda.gov.mk', source: 'https://opstinakiselavoda.gov.mk/%d0%bb%d0%b8%d1%86%d0%b0-%d0%b7%d0%b0-%d0%bf%d0%be%d1%81%d1%80%d0%b5%d0%b4%d1%83%d0%b2%d0%b0%d1%9a%d0%b5-%d1%81%d0%be-%d0%b8%d0%bd%d1%84%d0%be%d1%80%d0%bc%d0%b0%d1%86%d0%b8%d0%b8-%d0%be%d0%b4-%d1%98/', seen: '2026-12-23' },
    "bodies": [
      {
        "mk": "Општина Кисела Вода",
        "en": "Municipality of Kisela Voda"
      }
    ],
    "starters": [
      {
        "mk": "Список на сите договори за јавни набавки над 1 милион денари во последните 12 месеци.",
        "en": "A list of all procurement contracts over 1 million denars in the last 12 months."
      },
      {
        "mk": "Колку пријави за дупки и улично осветлување примивте оваа година и колку се решени?",
        "en": "How many pothole and street-light reports did you receive this year, and how many were fixed?"
      }
    ]
  },
  reportCard: {
    "grades": [
      {
        "grade": "fail",
        "site": "opstinakiselavoda.gov.mk",
        "href": "https://opstinakiselavoda.gov.mk",
        "what": {
          "mk": "Скриен блок со 29 линкови до 19 други сајтови во кодот на насловната (наод 1)",
          "en": "A hidden block of 29 links to 19 other sites in the home page’s code (finding 1)"
        }
      },
      {
        "grade": "warn",
        "site": "opstinakiselavoda.gov.mk",
        "href": "https://opstinakiselavoda.gov.mk",
        "what": {
          "mk": "Од 80 проверени линкови на насловната кон истиот сајт, 4 одговорија „503, услугата не е достапна“ во тој момент (наод 3)",
          "en": "Of 80 links to the same site checked on the home page, 4 answered “503, service unavailable” at that moment (finding 3)"
        }
      },
      {
        "grade": "warn",
        "site": "kiselavoda.gov.mk",
        "href": "https://www.kiselavoda.gov.mk/",
        "what": {
          "mk": "Старата адреса нема цел синџир на сертификатот (наод 2)",
          "en": "The old address does not send the full certificate chain (finding 2)"
        }
      }
    ]
  },
}

export default town
addAmendmentFindings(town, AMENDMENT_FINDINGS, { mk: 'Додаден на 21 декември 2026 од порталот; прочитан еднаш.', en: 'Added on 21 December 2026 from the portal; read once.' })
