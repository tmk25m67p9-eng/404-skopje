import type { T } from './i18n'
import { MULTI, TOWN } from './town'
import { weightOf } from './priority'
import { register } from './record'
import { standingAndFixed } from './fixed'

/**
 * The findings read as a few problems, the same few for every place. A story is a set of checks (data/matrix.json): a place's
 * findings fall in a story through the check each one answers (its cards.json), so two places are grouped by the same rule and
 * nothing is hand-sorted per place. A story only reads findings that are already in the register: it removes, renumbers and rewords none.
 *
 * What is written here holds for any place (no town's facts: Never put a town's facts in a shared page). A place may add its own
 * figures in its storyFacts. Without them the story shows this text and the headlines of its own findings.
 * The Macedonian is a draft until a person has read it.
 */
type StoryDef = {
  id: string
  /** Shown with the housekeeping, not among the main problems. */
  minor?: boolean
  headline: T
  /** One short sentence, for lists and the home page. */
  gist: T
  /** Why this matters, in general. */
  lead: T
  who: T
  fix: T
  /** Something a resident can do in under ten seconds to see it for themselves; the home page cards say it. Not every story has one. */
  test?: T
  /** A name from the icon map (src/ui/nl.tsx), for the home page cards. */
  icon?: string
  /** The checks whose findings belong to the story. */
  checks: string[]
}

/** What one place adds to a story: its own figures. `lever`: what shows it can be done here, with the findings that say so. */
export type StoryFacts = {
  headline?: T
  /** The one line under the heading on the home page, in the place’s own facts. Without it the shared line is used. */
  gist?: T
  why: T; lever?: { text: T; findings: number[] }
  /** The home page card: one number or word, and what it counts. Without it the card says the headline of the place's first finding. */
  hook?: { big: T; line: T }
}

/** Fail, partly and open findings are the problems; a passing one in a story's checks shows what can be done. */
const PROBLEM = new Set(['fail', 'partly', 'open'])

const STORY_DEFS: StoryDef[] = [
  {
    id: 'foreign',
    icon: 'question-circle',
    headline: { mk: "Туѓа содржина на сајтот на општината", en: "Someone else’s content on the municipality’s website" },
    gist: { mk: "Текст, линкови, објави или код што не се на општината.", en: "Text, links, posts or code that are not the municipality’s." },
    lead: { mk: "На сајтот има содржина што очигледно не е на општината: дел е скриена од посетителот, дел ги рекламира туѓи сајтови. Кој ја ставил и зошто не е утврдено.", en: "The site carries content that is plainly not the municipality’s: some of it is hidden from a visitor, some promotes other websites. Who put it there, and why, has not been established." },
    who: { mk: "Секој што го отвора сајтот.", en: "Anyone who opens the site." },
    fix: { mk: "Да се отстрани туѓата содржина и кодот, да се сменат лозинките и да се ажурира системот на сајтот.", en: "Remove the content and code from elsewhere, change the passwords and update the site’s system." },
    checks: ['BAS-09'],
  },
  {
    id: 'nowhere',
    icon: 'link-slash',
    headline: { mk: 'Линкови што не водат никаде', en: 'Links that lead nowhere' },
    gist: { mk: 'Кратенки и линкови што водат на „Страницата не е пронајдена“.', en: 'Shortcuts and links that open “Page not found”.' },
    lead: { mk: 'Кратенки, ставки од менито и линкови до датотеки водат на „Страницата не е пронајдена“, па луѓето не стигнуваат до она што го бараат.', en: 'Shortcuts, menu items and links to files that open “Page not found” turn people away from what they came for.' },
    who: { mk: 'Секој што доаѓа на насловната, особено оној што не знае каде да бара.', en: 'Everyone who arrives on the home page, especially people who do not know where to look.' },
    fix: { mk: 'Кратенките и линковите да водат на вистинските страници, а оние што не работат да се поправат или да се отстранат.', en: 'Point the shortcuts and links at the real pages, and fix or remove the dead ones.' },
    test: { mk: 'Кликнете на која било кратенка под банерот на насловната.', en: 'Click any shortcut under the banner on the home page.' },
    checks: ['BAS-01', 'BAS-02', 'BAS-04'],
  },
  {
    id: 'documents',
    icon: 'file-text',
    headline: { mk: 'Документите што одлучуваат не може да се најдат или да се читаат', en: 'The documents that decide things can’t be found or read' },
    gist: { mk: 'Буџети и гласници што не може да се пребараат или да се читаат.', en: 'Budgets and gazettes that can’t be searched or read.' },
    lead: { mk: 'Буџети, завршни сметки, гласници и извештаи недостасуваат, објавени се како слики или се во формат што не се пребарува: не може да најдете збор или износ, да копирате во табела или да го прочитате со читач на екран.', en: 'Budgets, final accounts, gazettes and reports that are missing, scanned as pictures or in a format that cannot be searched: you cannot search a word or an amount, copy it into a spreadsheet, or have it read by a screen reader.' },
    who: { mk: 'Секој што сака да знае каде одат парите и што е одлучено: жители, новинари, сметководители, слепите и слабовидните.', en: 'Anyone who wants to know where the money goes and what was decided: residents, journalists, accountants, blind and low-vision residents.' },
    fix: { mk: 'Секој документ да се објави и како текст, на страницата каде што луѓето го бараат.', en: 'Publish a text version of every document, on the page where it is expected.' },
    test: { mk: 'Отворете го буџетот или гласникот и обидете се да означите збор или притиснете Ctrl+F.', en: 'Open the budget or a gazette and try to select a word, or press Ctrl+F.' },
    checks: ['DOC-01', 'DOC-02', 'DOC-03', 'DOC-04', 'DOC-05', 'DOC-06', 'MON-01', 'MON-02', 'MON-14', 'MON-15', 'OPD-02'],
  },
  {
    id: 'services',
    icon: 'folder-check',
    headline: { mk: 'Услуги што не може да ги добиете преку интернет и пријави за кои не знаете што се случува', en: 'Services you can’t use online, and reports no one follows' },
    gist: { mk: 'Барањата бараат печатен формулар и посета на шалтер.', en: 'Requests need a printed form and a visit to the counter.' },
    lead: { mk: 'Кога за секое барање треба печатен формулар и одење на шалтер, а пријавата не добива јавен број, рок или статус, жителот не може да знае дали некој воопшто ја видел.', en: 'When a request needs a printed form and a visit to the counter, and a report gets no public number, deadline or status, a resident cannot tell whether anyone saw it.' },
    who: MULTI
      ? { mk: 'Луѓето што работат во работно време, постарите, луѓето со попреченост и сите што не можат да одат на шалтер.', en: 'People who work office hours, older people, people with disabilities, and anyone who cannot go to a counter.' }
      : { mk: 'Вработените што не можат да излезат во работно време, постарите, жителите на селата, лицата со попреченост и сите што се надвор од општината.', en: 'People who work office hours, older people, people in the villages, people with disabilities, and anyone outside the municipality.' },
    fix: { mk: 'Формулари што се пополнуваат преку интернет, список на услуги со постапки и такси, јавен статус за секоја пријава и објавени одговори.', en: 'Forms that can be filled in online, a list of services with procedures and fees, a public status for every report, and published answers.' },
    test: { mk: 'Поднесете барање без да печатите формулар и без да одите на шалтер.', en: 'Make a request without printing a form or going to the counter.' },
    checks: ['SRV-01', 'SRV-02', 'SRV-03', 'SRV-04', 'SRV-05', 'ACT-05'],
  },
  {
    id: 'say',
    icon: 'bank-fill',
    headline: { mk: 'Малку можности да го кажете своето мислење', en: 'Little chance to have a say' },
    gist: { mk: 'Малку време за расправи, без записник и резиме од седниците.', en: 'Little notice for hearings, no minutes or summaries of sessions.' },
    lead: { mk: 'Расправи најавени во последен момент, седници без дневен ред, резиме или транскрипт и одлуки што засегаат многу луѓе, скриени меѓу други вести: така жителите остануваат надвор од одлучувањето.', en: 'Hearings announced with little notice, sessions with no agenda, summary or transcript, and decisions that affect many people buried among other news leave residents out of decisions.' },
    who: { mk: 'Жителите што работат, глувите и наглувите и сите што сакаат да учествуваат во одлучувањето.', en: 'Residents who work, deaf and hard-of-hearing residents, and anyone who wants a say in decisions.' },
    fix: { mk: 'Расправите да се најавуваат порано и да се одржуваат кога луѓето можат да дојдат; секоја седница да има дневен ред и кратко писмено резиме; важните одлуки да имаат посебен наслов.', en: 'Announce hearings with more notice and at a time people can attend; publish an agenda and a short written summary of every session; put important decisions under their own headline.' },
    test: { mk: 'Побарајте го записникот или резимето од последната седница на советот.', en: 'Look for the minutes or a summary of the last council session.' },
    checks: ['DEC-02', 'DEC-03', 'DEC-04', 'DEC-05', 'DEC-06', 'DEC-07', 'DEC-10'],
  },
  {
    id: 'contact',
    icon: 'mail-open',
    headline: { mk: 'Нема јасно лице или адреса до која може да се обратите', en: 'No clear person or address to turn to' },
    gist: { mk: 'Нема службена адреса или лице до кое може да се обратите.', en: 'No official address or person to turn to.' },
    lead: { mk: 'Избрани претставници и институции со приватна е-пошта, службеник без име и страница за пријавување неправилности што упатува само на самата институција: жителите остануваат без службен канал.', en: 'Elected representatives and bodies on private mail, an officer with no name, and a page for reporting wrongdoing that points only inside the institution leave residents without an official route.' },
    who: { mk: 'Секој што сака да му пише на советник или на општината и да остане службена трага.', en: 'Anyone who wants to write to a councillor or the municipality, and anyone who needs an official record.' },
    fix: { mk: 'Службени адреси, службено лице со име, работен телефон и е-пошта и наведено независно тело за пријавување неправилности.', en: 'Official addresses, a named officer with a working telephone and e-mail, and an independent body named for reporting wrongdoing.' },
    test: { mk: 'Побарајте службена е-пошта на еден советник.', en: 'Look for an official e-mail address for one councillor.' },
    checks: ['ACT-01', 'ACT-02', 'ACT-03', 'ACT-04', 'ACT-06', 'RTK-03', 'RTK-04'],
  },
  {
    id: 'screenreader',
    icon: 'eye-slash-fill',
    headline: { mk: 'Тешко или невозможно со читач на екран', en: 'Hard or impossible with a screen reader' },
    gist: { mk: 'Слики без опис за читачите на екран.', en: 'Pictures with no description for screen readers.' },
    lead: { mk: 'Сликите немаат опис, јазикот на страниците не е означен, а проверките за пристапност не поминуваат. Затоа слепиот или слабовидниот жител слуша само „слика“.', en: 'Pictures with no description, pages with no language mark and failing accessibility rules mean a blind or low-vision resident hears only “image”.' },
    who: { mk: 'Слепите и слабовидните жители и сите што користат читач на екран.', en: 'Blind and partially sighted residents, and anyone who uses a screen reader.' },
    fix: { mk: 'Да се додадат описи на сликите, да се означи јазикот и да се поправи тоа што паѓа на проверките, почнувајќи од насловните страници.', en: 'Descriptions for the images, a language mark, and a fix for the failing rules, starting with the home pages.' },
    test: { mk: 'Вклучете читач на екран на насловната и слушајте што вели за сликите.', en: 'Turn on a screen reader on the home page and listen to what it says about the pictures.' },
    checks: ['ACC-01', 'ACC-02', 'ACC-03', 'ACC-05', 'ACC-07'],
  },
  {
    id: 'emergency',
    minor: true, // our own standard, rated Small: not among the main problems on a home page
    icon: 'bell',
    headline: { mk: 'Нема предупредување за итни случаи на насловната', en: 'No emergency information on the home page' },
    gist: { mk: 'Нема број 112 ниту предупредување таму каде што луѓето гледаат прво.', en: 'No number 112 or warning where people look first.' },
    lead: { mk: 'Бројот 112 и актуелните предупредувања немаат постојано место, па жителот нема каде на сајтот да види што е важно во моментот.', en: 'Without the number 112 and the current warnings in a fixed place, a resident has nowhere on the site to see what matters now.' },
    who: { mk: 'Секој што треба да знае што е важно сега: при невреме, пожар или предупредување за вода.', en: 'Anyone who needs to know what matters now: in a storm, a fire or a water warning.' },
    fix: { mk: 'Стално место на насловната со бројот 112 и актуелните предупредувања.', en: 'A fixed place on the home page with the number 112 and the current warnings.' },
    test: { mk: 'Отворете ја насловната и побарајте го бројот 112 или актуелно предупредување.', en: 'Open the home page and look for the number 112 or a current warning.' },
    checks: ['SAF-01'],
  },
  {
    id: 'template',
    icon: 'laptop',
    minor: true,
    headline: { mk: 'Остатоци од шаблон', en: 'Template leftovers' },
    gist: { mk: 'Пробни страници и текст од шаблон сè уште се објавени.', en: 'Demo pages and placeholder text are still online.' },
    lead: { mk: 'Сè уште се објавени пробни страници, текст од шаблон и празни или двојни страници.', en: 'Demonstration pages, placeholder text and empty or duplicate pages are still online.' },
    who: { mk: 'Секој што бара контакт или информација.', en: 'Anyone looking for a contact or some information.' },
    fix: { mk: 'Текстовите од шаблонот да се заменат, а пробните страници да се отстранат.', en: 'Replace the placeholder text and remove the demo pages.' },
    test: { mk: 'Отворете ја страницата за контакт и прочитајте ја адресата.', en: 'Open the contact page and read the address.' },
    checks: ['BAS-05'],
  },
]

export type PlaceStory = { def: StoryDef; facts?: StoryFacts; problems: number[]; /** Fixed since: listed after the others, never counted. */ fixed: number[]; lever: number[] }

/** The stories this place has: those with at least one problem finding, in the order above. Empty when the place has no cards. */
export function placeStories(): PlaceStory[] {
  const checks = TOWN.checks
  if (!checks) return []
  const entries = Object.entries(checks).map(([n, c]) => ({ n: Number(n), ...c }))
  const reg = new Map(register().map((r) => [r.n, r]))
  const w = (n: number) => weightOf(n, reg.get(n)?.area, reg.get(n)?.item.kind)
  return STORY_DEFS.flatMap((def) => {
    const mine = entries.filter((e) => def.checks.includes(e.check))
    const cut = standingAndFixed(mine.filter((e) => PROBLEM.has(e.outcome)))
    const problems = cut.standing.map((e) => e.n).sort((a, b) => w(a) - w(b) || a - b), fixed = cut.fixed.map((e) => e.n)
    return problems.length ? [{ def, facts: TOWN.storyFacts?.[def.id], problems, fixed, lever: mine.filter((e) => e.outcome === 'pass').map((e) => e.n) }] : []
  })
}

const one = (x: number) => x % 10 === 1 && x % 100 !== 11
const problemsWord = (n: number) => ({ mk: `${n} ${one(n) ? 'проблем' : 'проблеми'}`, en: `${n} ${n === 1 ? 'problem' : 'problems'}` })

/** Every count on the site is one of these: a finding is every record; a problem is a finding that is not only information.
 *  A fixed finding is in neither. */
export function totals() {
  const reg = standingAndFixed(register()).standing
  const problems = reg.filter((r) => r.problem !== 'on-record').length
  return { all: reg.length, problems, info: reg.length - problems }
}

/** The one sentence that says how the numbers add up, used wherever a total is shown. */
export function totalLine(): { mk: string; en: string } {
  const { all, problems, info } = totals()
  const f = { mk: `${all} ${one(all) ? 'наод' : 'наоди'}`, en: `${all} ${all === 1 ? 'finding' : 'findings'}` }
  const p = problemsWord(problems)
  if (!info) return { mk: `${f.mk}, сите проблеми.`, en: `${f.en}, all of them problems.` }
  return {
    mk: `${f.mk}: ${p.mk} и ${info} ${one(info) ? 'информативен (факт што не е проблем)' : 'информативни (факти што не се проблем)'}.`,
    en: `${f.en}: ${p.en} and ${info} for information (${info === 1 ? 'a fact that is' : 'facts that are'} not a problem).`,
  }
}

/** The main problems and what they are made of, then every problem. The one counting sentence of the home page and the findings page. */
export function groupedLine(): { mk: string; en: string } {
  const main = placeStories().filter((s) => !s.def.minor)
  const n = new Set(main.flatMap((s) => s.problems)).size
  const p = totals().problems, m = main.length
  return {
    mk: `${m} ${one(m) ? 'главен проблем' : 'главни проблеми'}, ${one(m) ? 'составен' : 'составени'} од ${n} ${one(n) ? 'наод' : 'наоди'}. Вкупно ${problemsWord(p).mk}, секој со извор и датум.`,
    en: `${m} main ${m === 1 ? 'problem' : 'problems'}, made of ${n} ${n === 1 ? 'finding' : 'findings'}. ${problemsWord(p).en} in all, each with a source and a date.`,
  }
}
