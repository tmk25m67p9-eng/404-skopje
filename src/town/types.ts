import type { T } from '../i18n'

export type { T }

export type StationSlug = 'popravi' | 'hartija' | 'budzet' | 'sovet' | 'prashaj' | 'vesti' | 'izvestaj'

/** A verifiable fact about today. `big` may be plain text (a number) or translated text. Every fact should carry a source. */
export type Fact = { big: string | T; label: T; source?: T; href?: string; garble?: boolean }

type Grade = { what: T; site: string; href: string; grade: 'fail' | 'warn' }

export type BudgetArea = { code: string; total: number; name: T; plain: T; items?: { code: string; total: number; name: T }[] }

export type Topic = 'money' | 'planning' | 'kids' | 'transport' | 'culture' | 'other'
/** The council's newest session, summarised only from what the municipality's own news post states. */
type LatestSessionData = {
  n: number; held: string; postDate: string; url: string; title: T; agendaItems: number; points: { plain: T; you?: T }[]
  /** What was not found for this session, and the same as a status table. Shown only where written. */
  missing?: T[]
  status?: { k: T; v: T; tone: 'success' | 'danger' | 'warning' }[]
  /** The words of the link to the searchable decisions. */
  decisionsLink?: T
}

export type Decision = { n: number; topic: Topic; plain: T; title: string; you?: T }

/** The council tool's own words for a place (src/towns/<town>/council.ts). Every part has a plain fallback, so a new place works without it. */
export type CouncilTool = {
  /** What the list is made from, after “Source:”. */
  from: T
  /** Only an agenda is published: what was decided is not known. */
  agendaOnly?: true
  /** Why no votes are shown; left out where they are. */
  noVotes?: T
  /** Three to five items to vote on, each as a neutral question that does not say how it ended. */
  ask: { n: number; q: T }[]
  /** Items that say the same about several bodies, folded into one row. */
  alike?: { ns: number[]; name: T }[]
  /** A better topic than the one in decisions.ts, by item number. */
  topic?: Record<number, Topic>
  /** Items recorded as not adopted although more voted for than against, by item number: what the minutes and the law say about it. */
  whyNot?: Record<number, {
    /** Members the minutes record as present right before this vote, and the page that says so. */
    present: number; page: number
    /** Said when the votes were enough by the general rule, and it was still not adopted. */
    still?: T
    /** Where `still` can be read. */
    stillAt?: { label: T; href: string }
    /** What was said before the vote, by role and without names. */
    said: { t: T; page: number }[]
  }>
  /** The rule for how many votes are needed, as read. */
  rule?: { label: T; href: string }
}

export type Notice = { when: T; title: T; why: T; topic: string; href: string; urgent?: boolean }

import type { TopicId, ProblemId } from '../taxonomy'

/** The area a list of places belongs to (site.json), used where no single place is open. */
export type Area = {
  name: T
  scope: T
  notPartOf: T
  choose: T /** a person has not read most of the findings: the site says so (src/components/ReadBy.tsx). Take it out only when it is no longer true */
  mostlyUnread?: boolean /** said once on the home page, after the first “N municipalities”, where the list also holds something that is not one */
  counted?: T /** the headline of the list's home page, where the shared one does not fit */
  title?: T /** public/og-<share>.png is the picture shown when the list's address is shared (scripts/og-image.mjs) */
  share?: string /** the e-mail address for corrections, for every place that has none of its own */
  corrections?: string
  /** the full address of the site; with it each place also gets a plain page of its own (scripts/place-pages.mjs) */
  address?: string
  /** the address of the public code (src/code.tsx); only once it answers */
  code?: string
}
/** What the home page of the list says about all places together (scripts/area-facts.mjs). Written out here, not read from the
 *  data file: a copy of the project starts with that file empty, and must still build. `list` is the list it was counted for. */
export type AreaFacts = {
  list: string[]; checked: number; places: number; findings: number; substantial: number
  contracts: { n: number; mkd: number; ended: { n: number; mkd: number } }
  /** how many of the findings have a saved picture of the cited page, only a technical record, or nothing */
  evidence?: { total: number; picture: number; record: number; none: number }
  /** what a visitor can try on the home page, each with the finding it stands on */
  tries: Record<string, { slug: string; n: number } | undefined>
  /** the accessibility law over all places, by duty (src/accessDuties.ts): where problems were found, and where none was in what was tested */
  access?: Record<string, { found: { slug: string; findings: { n: number; title: T }[] }[]; none: string[] } | undefined>
  patterns: { id: string; count: number }[]
  map: { width: number; height: number; outline: string; shapes: { slug: string; d: string; x: number; y: number }[] } | null
}
/** The information officer's address and the general one; both are copied, so that a letter arrives also when the officer has changed. `old`: read in an old document, not on a page of today. */
type FoiContact = { officer?: string; general?: string; source: string | T; seen?: string; old?: true }
/** One line of a published budget, and how many results a search for its words gives in the published file (the first card in Examples.tsx of the place listed first). */
export type BudgetLine = { file: string; /** the year the budget is for */ year: number; item: string; itemEn: string; amount: number; results: number; lead: T; source: T }
/** The three templates for the top of a front page. */
export type HeroKind = 'tiles' | 'photo' | 'plain'

/** Where the reading rules were set aside for a town (reading.json, see kit/lib/polite.mjs). */
type ReadingExceptions = { certificateNotChecked?: string[]; captionsDespiteRobots?: boolean; decided: string }
/** src/towns/<slug>/photo.json; the files are public/towns/<slug>/photos/<id>-960.jpg and -1600.jpg. Delete photo.json to take it off the site. */
export type TownPhoto = { id: string; artist: string; license: string; page: string; caption: T }
/** One entry of the list: what is known without opening the place. `load` is missing while it has not been checked. */
export type Place = {
  slug: string
  name: T
  fullName: T
  site: string
  checked?: string
  reading?: ReadingExceptions
  load?: () => Promise<Town>
  photo?: TownPhoto /** an unpublished draft's marks for the accessibility law block */
  draftLaw?: TownLaw
}

/** What the law says must be public, held against what is on a site. See src/towns/karpos/duties.ts. */
export type DutyStatus = 'present' | 'partly' | 'missing' | 'unchecked' | 'na'
export type Duty = {
  id: string
  group: 'zspi10' | 'psd' | 'other'
  basis: T
  what: T
  status: DutyStatus
  note: T
  evidence?: { label: T; href: string }[] /** key in callouts.letters, where this obligation has its own letter */
  letter?: string
}

/** A scanned document made readable (kit/ocr.py). */
type DocPoint = { text: T; page?: number; checked?: boolean }
export type DocInfo = { slug: string; title?: T; publish: boolean; hold?: T; kind: T; summary?: DocPoint[] }

/** What the law says each school must publish, one cell per school (keyed by its institution id). */
export type SchoolStatus = 'present' | 'partly' | 'missing' | 'unchecked' | 'na'
export type SchoolDuty = { id: string; basis: T; what: T; /** a short heading, used where the duties are listed one under another */ short?: T; cells: Record<string, { s: SchoolStatus; note: T }> }

/** The municipality's own list of what it will publish, and what was found of it (promises.json). */
export type Promises = {
  source: string
  url: string
  checked: string
  method: string
  searched: T
  commitments: { n: number; area: string; commitment: string; status: string; note: string; ref?: string }[]
}

/** Documents that do not open, cannot be read or are late (callouts.json). */
export type CalloutRow = { title: string; page: string; pageUrl: string; url: string; pages?: number; mb?: number; reason?: string }
/** A request letter shared by every page that offers it. */
export type Letter = { text: T; button: T }
export type Callouts = {
  /** not published, and no publication deadline was found: not late */
  undated?: { id: string; topic: string; what: T; basis: T; page: string; note: T; letter?: string }[]
  /** published only after another step that has not been found yet */
  pending?: { id: string; periodEnd: string; page: string; text: T; dataNote: string }[]
  letters?: Record<string, Letter>
  contactUrl: string; foiUrl: string; checked: string; broken: CalloutRow[]; unreadable: CalloutRow[]
  late: { id: string; topic: string; what: T; basis: T; due: string; days: number; page: string; note: T }[]
  /** Session notices measured against the Statute's seven days. Left out where that was not measured. */
  notices?: { count: number; basis: T; note: T; page: string; letter?: string }
  /** When the text of only some of the linked PDFs was read: how many were read (the “cannot be read” list covers those only). */
  unreadableOf?: number
  /** Linked files that were not opened (the check stopped before the list ended). */
  notOpened?: number
  /** Empty where the files linked on the site were not all counted; the page then gives no figures. */
  opened: { linked?: number; opened?: number; notFound?: number; timedOut?: number; refused?: number }
}

/** One duty's row in the accessibility law block (src/components/AccessLaw.tsx). */
export type LawRow = { found?: number[]; /** a problem with no finding number: not written yet (data/law-reading.json), or a draft's marks */ problem?: boolean; none?: boolean; note?: T }
type TownLaw = { rows: Record<string, LawRow>; earlierMethod?: boolean; left?: Record<string, string> }

/**
 * A link on the municipality's own site (or a school's, a company's) that our texts call by its name. `say` holds the phrases as the texts
 * write them, in both languages; the last name in quotation marks becomes the link. With no address to give, `none` says why.
 */
export type NamedLink = { say: string[]; url: string } | { say: string[]; none: string }

export type Town = {
  slug: string
  name: T
  /** The official name, for sentences such as "not part of …": "Општина Карпош", "Град Скопје". Names are never built from parts. */
  fullName: T
  /** The City of Skopje is not a municipality: shared sentences then say "the City" (src/town/words.ts). Set in card.json. */
  kind?: 'city'
  /** Sentences on shared pages that are true only of this town. A page leaves the sentence out, or says something general, without one. */
  notes?: PageNotes
  /** Address of the municipality's own site. */
  site: string
  /** When the "Today" facts were last checked against the live sites (ISO date). */
  checked: string
  /**
   * Stations with enough real data to show on the published site. Others still render in `npm run dev`
   * with a banner listing what's missing, the way drafts work.
   */
  ready: StationSlug[]
  /** Prototype apps switched off for now: not listed anywhere, and their own address says so. Remove a name to bring it back. */
  hiddenApps?: StationSlug[]
  /** "Today" facts per station. */
  today: Partial<Record<StationSlug, Fact[]>>
  /** Replace a station's default title or question, e.g. "Border town" only fits towns on a border. */
  stationText?: Partial<Record<StationSlug, { title?: T; question?: T }>>
  /** The "report a problem" tool: map, outline, who handles what, made-up samples. Without it the tool isn't listed. */
  reporting?: Reporting
  home?: HomeContent
  /** Check 2: the real service traced on paper. */
  paperTrail?: { service: T; steps: { what: T; kind: 'form' | 'measure' }[] }
  /** Check 3. */
  headlines?: Record<number, T>
  asks?: Record<number, T>
  budget?: {
    year: number; pdf: string; total: number; areas: BudgetArea[]; income: { total: number; name: T }[]; namedProjects: string[]
    /** where the figures were copied from, and in what form it was published */
    sourceNote?: T
    amendment?: T
    /** the finding the amendment note links to */
    amendmentFinding?: number
    /** the document is a proposal, not the adopted budget: the headings say so */
    proposed?: boolean
    proposals?: { id: string; name: T; cost: number }[]
  }
  /** Check 4. */
  council?: {
    tool?: CouncilTool
    sessionsPage?: string; decisions: Decision[]; routineCount?: number; hiddenPaymentsCount?: number; latest?: LatestSessionData
    /** label: the name of the source, where it is not a gazette issue (e.g. the session's minutes) */
    gazette: { n: string; url: string; session: string; label?: T }
  }
  /** Check 5: public bodies people can ask, and example questions. */
  /** `agency`: the institution id (agencies) whose findings preselect this body in the letter tool. */
  foi?: { bodies: (T & { agency?: string })[]; starters: T[]; /** where a request to the municipality itself is sent, as its own site gives it */ contact?: FoiContact }
  /** Check 6: real notices from the council's site, and an optional made-up rumour built on one of them. */
  notices?: Notice[]
  rumour?: { who: T; text: T; reach: number; tone: 'rumour' | 'fact' }[]
  /** Check 7. */
  reportCard?: { grades: Grade[] }
  /** One topic and one kind of problem per finding number; the topic of each duty and document (src/taxonomy.ts). */
  classification?: Record<number, [TopicId, ProblemId]>
  /** Findings by number whose institutions are set by hand instead of read from their wording (agency ids). */
  institutions?: Record<number, string[]>
  /** Texts next to a finding (src/towns/<town>/notes.ts), by finding number. */
  limits?: Record<number, T>
  fixes?: Record<number, T>
  context?: Record<number, { text: T; source: number | string }>
  /** Whether each finding still holds, from the latest second look. */
  recheck?: Recheck
  /** Links our texts call by name (src/towns/<town>/links.ts). */
  links?: NamedLink[]
  /** What changed since publication (src/towns/<town>/changes.ts). */
  changes?: Changes
  /** Cited address to its copy in the Internet Archive (scripts/archive-sources.mjs). */
  archive?: Record<string, string>
  dutyTopic?: Record<string, TopicId>
  docTopic?: Record<string, TopicId>
  /** Certainty score (0 to 100) per finding number, from the certainty register. */
  certainty?: Record<number, number>
  /** The findings page (#/naodi): everything that doesn't work, with sources. */
  findings?: Findings
  /** Public procurement record on who builds and runs the websites. */
  contracts?: Contracts
  /** Every contract the body concluded, as published by the procurement portal (kit/contracts.mjs). */
  contractsAll?: ContractsAll
  /** The legibility scorecard (#/dokumenti/citlivost). */
  legibility?: { checked: string; items: LegibilityItem[] }
  /** Importance of each finding by number: 1 substantial, 2 important, 3 small. Optional. */
  priority?: Record<number, 1 | 2 | 3>
  /** What the law says must be public, against what is on the site (src/towns/<town>/duties.ts). */
  duties?: Duty[]
  /** Scanned documents made readable (kit/ocr.py). */
  documents?: DocInfo[]
  /** What each school must publish (#/ucilishta); the schools are the institutions in the group "schools". */
  schools?: SchoolDuty[]
  /** These three come from callouts.json, promises.json and usability.json in the town folder, added by scripts/site.mjs. */
  callouts?: Callouts
  promises?: Promises
  usability?: unknown
  /** The accessibility law block's rows: law.json in the town's folder. */
  law?: TownLaw
  /** A scanned budget made readable, shown as an example of how it should be. */
  readableBudget?: { doc: string; title: T; text: T }
  /** The finding (by number) under which each example is shown. */
  exampleFindings?: { budget?: number; sessions?: number }
  /** The photograph on the home page. Read from photo.json by scripts/site.mjs, not written in town.ts. */
  photo?: TownPhoto
  /** Shows the link to the saved copy of the town's transparency programme (sources/ in its public folder). */
  programmeCopy?: boolean
  /** The top of the home page (src/components/Hero.tsx). Without it: tiles. What is missing is fallen back from. */
  hero?: HeroKind
  /** The municipality's own statute, so that references to it link to its text (src/laws.tsx). */
  statute?: { url: string; name: T; note: T }
  /** Cited pages that show people or personal data: kit/evidence.mjs keeps only their fingerprint, no screenshot. */
  noScreenshot?: string[]
  /** The council's sessions with their dates and recordings (src/towns/<slug>/sessions.ts). */
  sessions?: CouncilSessions
  /** The one session transcript shown as a worked example (its video id). Its text is the checked copy, transcripts/<id>.checked.json,
   *  with private names removed; the other sessions are listed with their video only. Without this line no transcript file is published. */
  checkedTranscript?: string
  /** The e-mail address for corrections to this town’s findings; else the area's (site.json). With neither, the site says it has no contact. */
  corrections?: string
  /** The findings are updated once a week; the site says so. */
  weekly?: boolean
  /** The bodies a resident deals with, for the home page grid and the institution pages. */
  agencies?: import('../agencies').Agency[]
  /** The national institutions (police, courts, prosecutor) are shown only when this is true. Off until they have been properly audited; their data stays in agencies.ts. */
  showStateBodies?: boolean
  /** Why each substantial (priority 1) finding is serious: headline, why it matters, who it hits. Required for every priority-1 finding (npm run check:severity). */
  severity?: Record<number, { headline: T; why: T; who: T; see?: { label: T; href: string }[] }>
  /** Each finding's check and result (from cards.json): the findings are grouped into the shared stories (src/stories.ts) by the check they answer. */
  checks?: Record<number, { check: string; outcome: string }>
  /** This place's own figures for the shared stories. */
  storyFacts?: Record<string, import('../stories').StoryFacts>
}

/** Facts about one town that a shared page states in its own words. Never put a town's facts in a shared page. */
type PageNotes = {
  /** The home page, "how it was checked": what was actually done, where it was more than opening pages and reading documents. */
  howChecked?: T
  /** The lead of the readable documents page. */
  documentsLead?: T
  /** Money and contracts by category: whether the contracts are listed on the town's own site. */
  contractsOnSite?: T
  /** The institutions page: when the marks on national bodies were read (ISO date). */
  stateChecked?: string
  /** The schools table: which laws were not read, and when the sites were checked. */
  schoolsNotRead?: T
  schoolsChecked?: T
  /** The page on what the law says must be public: what was searched and when, and what "not found" covers. */
  dutiesChecked?: T
  notFoundMeans?: T
  /** The council tool: how the sessions were measured. */
  sessionsMeasured?: T
  /** The method page: the town's own channel for reporting a crime, if it has one. */
  reportChannel?: T
}

export type ContractRow = { body: T; subject: T; supplier: string; reg: string; mkd: string; date: string }

/** What the public procurement record shows about who builds and runs the municipality's websites (docs/WEB-CONTRACTS.md). */
export type Contracts = {
  portal: { name: string; url: string; checked: string; period: T }
  /** The municipality's own published contracts. */
  own: { total: number; byYear: Record<string, number>; websiteContracts: number; digital: ContractRow[] }
  /** Other municipalities' published website contracts, for comparison; without any, the section is left out. */
  others: ContractRow[]
  limits: T[]
  /** What the body's own published plan sets aside (a plan is not a payment). */
  plan?: { name: T; adopted: string; url: string; lines: { item: T; mkd: string }[]; total: string; note: T }
}

export type LegResult = 'pass' | 'fail' | 'partial' | 'not-assessed' | 'na'

/** One kind of public information, held against the five legibility tests (docs/BENCHMARK.md, T1 to T5). Never guess: unmeasured tests are 'not-assessed'. */
type LegibilityItem = {
  id: string
  name: T
  format: T
  /** What was measured, in one or two plain sentences, with the numbers. */
  facts: T
  url: string
  /** Register number of the related finding, if any. */
  finding?: number
  t1: LegResult; t2: LegResult; t3: LegResult; t4: LegResult; t5: LegResult
}

type ContractLine = { n: string | null; date: string; subject: string; supplier: string; reg: string; estimated: number | null; value: number | null; category: string; /** The portal marks it as terminated. */ terminated?: boolean }
type ContractsAll = { body: string; source: string; fetched: string; /** When the portal was asked which contracts are terminated. */ terminatedChecked?: string; note: string; /** What was updated after the list was fetched. */ changed?: T; contracts: ContractLine[]; plainEn?: Record<string, string>; amendments?: Amendments }
/** The portal's notices of a changed contract whose value changed (values in denars, as the portal shows them). No supplier names. */
export type Amendments = { fetched: string; source: string; notices: number; rows: { id: string; n: string; subject: string; published: string | null; before: number; after: number; /** Why this row is not a finding. */ note?: T; /** No percentage is shown: the amendment only corrects an amount, is itself the mistake, or is explained in the note. */ noPercent?: string }[] }

type FindingKind = 'mistake' | 'gap' | 'record'

/** One sourced problem. `kind` says how strong a claim it is (see BRAND/KINDS); `station` links it to the check that answers it. */
/** The home page's town-particular words. Without them the page uses a general sentence and the first substantial findings. */
export type HomeContent = { problem: T; examples: { n: number; icon: string; title: T; why: T }[] }

export type Reporting = {
  center: [number, number]
  /** The town's outline. Without it no outline is drawn and any spot can be marked. */
  boundary?: import('geojson').FeatureCollection<import('geojson').MultiPolygon>
  bodies: Record<string, { name: T; href: string; handles: T }>
  urgent: T
  categories: { id: string; body: string; label: T }[]
  /** `age` is in days before today, so the examples never look stale. */
  samples: {
    lat: number; lng: number; categoryId: string; status: 'sent' | 'progress' | 'fixed'; age: number; title: string; description: string
    replies?: { age: number; kind?: 'progress' | 'fixed' | 'citizen-fixed' | 'citizen-not-fixed'; text?: string; fromInstitution?: boolean }[]
  }[]
}

export type Finding = { /** The finding's permanent number. Never reuse or change one. */
  id?: number; what: T; source: T; href?: string; station?: StationSlug; kind?: FindingKind;
  /** This finding is now part of another one. It keeps its place, so no other number moves; it is not listed, and its address leads to the other. */
  mergedInto?: number }

export type Findings = {
  /** What was checked and when, in one sentence. */
  scope: T
  key: { big: string | T; title: T; body: T; href?: string; source?: T; kind?: FindingKind }[]
  keyPhysical: { big: string | T; title: T; body: T; href?: string; source?: T; kind?: FindingKind }[]
  groups: { id: string; title: T; items: Finding[] }[]
  /** Numbers of findings that proved false and were taken out. They are never used again. */
  withdrawn?: number[]
  /** Numbers skipped by mistake and never given to a finding. */
  unused?: number[]
  /** Things to check on foot. Not claims. */
  walk: T[]
  leftOut: T[]
  ideas: { title: T; body: T }[]
  /** Yardstick area (A to N, see src/yardstick.ts) for each finding, by its number in the register. Findings without one are outside the yardstick. */
  areas?: Record<number, string>
  /** How far the yardstick has been run for each area. */
  coverage?: Record<string, 'tested' | 'partial' | 'not-yet'>
}

/** A second look at every finding (src/towns/<town>/recheck.ts). */
export type Recheck = { date: string; results: Record<number, { state: 'same' | 'changed' | 'fixed' | 'partly' | 'online' | 'not'; note?: T }> }

export type ChangeStatus = 'fixed' | 'partly' | 'worse' | 'disputed' | 'confirmed' | 'corrected'
export type Changes = {
  launched?: string
  findings: ({ finding: number; date: string; /** What happened, in one or two sentences. */ text?: T } & (
    | { status: Exclude<ChangeStatus, 'disputed'>; evidence: string }
    /** Someone says the finding is wrong and it is not settled. It ends with a later entry: `confirmed` (it holds), another status, or `wrong` below. */
    | { status: 'disputed'; by: 'municipality' | 'outside'; text: T; evidence?: string }
  ))[]
  method: {
    date: string; text: T; findings?: number[]
    /** Our own mistake: a finding that was wrong and is corrected (it stays) or withdrawn (it leaves the site), and who pointed it out. */
    wrong?: { findings: number[]; as: 'corrected' | 'withdrawn'; by: 'us' | 'municipality' | 'outside' }
  }[]
}

/** What a session's date rests on. "invitation" and "agenda" say when it was called for, not that it was held. */
export type SessionSource = 'minutes' | 'title' | 'overview' | 'gazette' | 'post' | 'invitation' | 'agenda'
export type SessionVideo = { id: string; /** Length in seconds, where it was seen. */ s?: number; part?: T; /** Private on YouTube: listed, not linked. */ private?: boolean }
export type CouncilSession = { n?: number; /** For a session without a number. */ name?: T; extra?: boolean; date?: string; from?: SessionSource; /** The page or file about this session. */ href?: string; videos?: SessionVideo[]; note?: T }
export type CouncilSessions = {
  checked: string
  /** Whether recordings were found: for the sentence that says so. */
  recordings: 'many' | 'one' | 'none'
  /** Where recordings were looked for, and what was not looked at. */
  looked: T
  /** What the dates rest on and what is missing. */
  about: T
  /** By council term, newest first; sessions newest first. */
  terms: { name: T; sessions: CouncilSession[] }[]
}
