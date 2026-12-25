#!/usr/bin/env node
/**
 * Creates src/towns/<slug>/town.ts for any municipality, filled from an automatic audit of its public site.
 *
 *   npm run new-town strumica
 *   npm run new-town strumica -- https://strumica.gov.mk     (if the registry has no address)
 *
 * Facts come with a source and the date they were checked. Parts that need a person (the budget, plain-language decisions, notices, the paper
 * trail) are drafts: `npm run dev:town` shows what is missing, and a built site hides them until you add them to `ready`.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { audit } from './audit.mjs'
import { nameOf } from './municipalities.mjs'
import { hasWordPress, probe } from './probe-domains.mjs'

const [slug, siteArg] = process.argv.slice(2).filter((a) => !a.startsWith('--'))
if (!slug) {
  console.error('Usage: npm run new-town <municipality>   e.g. npm run new-town strumica')
  console.error('With a name and address: npm run new-town strumica -- https://strumica.gov.mk --mk="Струмица" --en="Strumica"')
  process.exit(1)
}
const known = nameOf(slug, process.argv)
if (!known) console.warn(`No name given for "${slug}": add --mk="…" --en="…", or correct it later in src/towns/${slug}/card.json.`)

const regPath = new URL('./registry.json', import.meta.url)
const reg = existsSync(regPath) ? JSON.parse(readFileSync(regPath, 'utf8')) : {}
let entry = reg[slug]
// an address given on the command line is the one that is read, and the one asked whether it is WordPress
if (siteArg) entry = { ...entry, site: siteArg.replace(/\/$/, ''), wordpress: await hasWordPress(siteArg.replace(/\/$/, '')) }
if (!entry?.site || entry.wordpress === undefined) {
  console.log('Checking the municipality’s address …')
  entry = { ...entry, ...(await probe(slug)) }
}
if (!entry.site) {
  console.error(`Couldn't reach a site for "${slug}". Pass its address: npm run new-town ${slug} -- https://…`)
  process.exit(1)
}

const a = await audit(slug, entry.site, entry.wordpress)
// a town written from a site that did not answer would say nothing true
if (!a.home.status || a.home.status >= 400) {
  console.error(`\n${entry.site} did not answer (${a.home.status || 'no reply'}), so nothing was written. Check the address and try again.`)
  process.exit(1)
}
mkdirSync(new URL('./audits/', import.meta.url), { recursive: true })
writeFileSync(new URL(`./audits/${slug}.json`, import.meta.url), JSON.stringify(a, null, 1) + '\n')

// the sites the measuring tools open; the municipality's other sites are added by hand
const sitesFile = new URL(`./sites/${slug}.json`, import.meta.url)
mkdirSync(new URL('.', sitesFile), { recursive: true })
if (!existsSync(sitesFile)) writeFileSync(sitesFile, JSON.stringify([{ id: 'opstina', name: `Municipality (${new URL(a.site).host})`, url: new URL('/', a.site).href }], null, 1) + '\n')

// ---------- turn the audit into facts ----------
const host = new URL(a.site).host
const date = a.checked
const [y, m, d] = date.split('-')
const MONTHS_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const scan = { mk: `Преглед на ${host}, ${Number(d)}.${Number(m)}.${y}`, en: `Scan of ${host}, ${Number(d)} ${MONTHS_EN[Number(m) - 1]} ${y}` }
const mkNum = (n) => n.toLocaleString('de-DE')
const enNum = (n) => n.toLocaleString('en-GB')
const yearOf = (url) => Math.max(0, ...(decodeURIComponent(url).split('/').pop().match(/20\d\d/g) || []).map(Number)) || null

const today = { izvestaj: [], sovet: [], budzet: [], prashaj: [], vesti: [], hartija: [] }
const grades = []
const grade = (g, mk, en, href) => grades.push({ grade: g, site: host, href: href || a.site, what: { mk, en } })

// the audit stops at a fixed number of files and posts: a count from a part of the site says so
const part = a.totals?.media?.onSite > a.totals?.media?.read
if (a.counts?.images) {
  today.izvestaj.push({ big: `${mkNum(a.imagesWithoutAlt)} / ${mkNum(a.counts.images)}`, label: { mk: `слики во библиотеката на сајтот немаат опис (alt текст)${part ? `, меѓу прочитаните ${mkNum(a.totals.media.read)} од ${mkNum(a.totals.media.onSite)} датотеки` : ''}.`, en: `images in the site’s media library have no description (alt text)${part ? `, among the ${enNum(a.totals.media.read)} of ${enNum(a.totals.media.onSite)} files read` : ''}.` }, source: scan, href: a.site })
} else if (a.home.images) {
  today.izvestaj.push({ big: `${a.home.imagesWithoutAlt} / ${a.home.images}`, label: { mk: 'слики на насловната страница немаат опис (alt текст).', en: 'images on the home page have no description (alt text).' }, source: scan, href: a.site })
}
if (!a.home.lang || /^en/i.test(a.home.lang)) {
  today.izvestaj.push({ big: a.home.lang ? `lang="${a.home.lang}"` : { mk: 'Без јазик', en: 'No language' }, label: a.home.lang ? { mk: 'Страницата тврди дека е на англиски, иако е на македонски. Читачите на екран ја читаат со англиски глас.', en: 'The site says it’s in English, though it’s in Macedonian. Screen readers read it with an English voice.' } : { mk: 'Страницата не кажува на кој јазик е, па читачите на екран погодуваат.', en: 'The site doesn’t say what language it’s in, so screen readers guess.' }, source: scan, href: a.site })
}
if (a.home.brokenLinks?.length) grade('fail', `Од ${a.home.linksChecked} проверени линкови на насловната кон истиот сајт, неотворени: ${a.home.brokenLinks.length} (${a.home.brokenLinkTags} места на страницата)`, `Of ${a.home.linksChecked} links to the same site checked on the home page, ${a.home.brokenLinks.length} did not open (${a.home.brokenLinkTags} places on the page)`, a.site)
if (a.samplePage) grade('warn', 'Пробната страница на WordPress („Sample Page“) е сè уште објавена', 'WordPress’s demo “Sample Page” is still published', a.samplePage)
for (const p of a.templateText || []) grade('fail', `Шаблонски текст (на пр. „Lorem ipsum“) на страницата „${p.title || decodeURIComponent(new URL(p.link).pathname)}“`, `Template text (e.g. “Lorem ipsum”) on the page “${p.title || decodeURIComponent(new URL(p.link).pathname)}”`, p.link)
if (a.shopLeftovers?.length) grade('warn', `Остатоци од онлајн продавница (кошничка, плаќање): ${a.shopLeftovers.length} страници`, `Leftover web-shop pages (cart, checkout): ${a.shopLeftovers.length}`, a.shopLeftovers[0])
for (const p of (a.underConstruction || []).slice(0, 3)) grade('warn', `„Во изработка“: ${p.title}`, `“Under construction”: ${p.title}`, p.link)
if (a.homeVariants?.length) grade('warn', `Повеќе верзии на насловната страница се јавно достапни (${a.homeVariants.length + 1})`, `Several versions of the home page are public (${a.homeVariants.length + 1})`, a.homeVariants[0])
// A page with no text can still show pictures, files or a map, so "empty" is only a lead: these are listed in the town file for a person to
// open in a browser, and no claim is made from them.
const toCheck = (a.emptyPages || []).filter((p) => !/cart|checkout|shop|my-account|кошничка/i.test(p.link)).map((p) => p.link)
const mail = a.privateMail?.length ? a.privateMail : a.home.privateMail
if (mail?.length) grade('warn', `Во текстот на страниците има адреси на приватни сервиси за е-пошта (${mail.join(', ')})`, `The text of pages includes addresses on private mail services (${mail.join(', ')})`)
if (a.mixedScriptWords > 10) grade('warn', `${mkNum(a.mixedScriptWords)} зборови мешаат латиница и кирилица (на пр. латинско „o“ во „општина“), па пребарувањето не ги наоѓа`, `${enNum(a.mixedScriptWords)} words mix Latin and Cyrillic letters (e.g. a Latin “o” in “општина”), so search misses them`)
if (a.home.httpStaysInsecure) grade('warn', 'Страницата се отвора и преку небезбеден http://, без пренасочување', 'The site also opens over insecure http://, with no redirect')

if (a.sessions?.videoOnly) today.sovet.push({ big: { mk: 'Само видео', en: 'Video only' }, label: { mk: `${a.sessions.videoOnly} од ${a.sessions.posts} објави за седници на Советот се само видео, без дневен ред и резиме.`, en: `${a.sessions.videoOnly} of ${a.sessions.posts} council session posts are video only, with no agenda or summary.` }, source: scan, href: a.sessions.example })
if (a.documents?.gazette) today.sovet.push({ big: 'PDF', label: { mk: 'Одлуките на Советот излегуваат во „Службен гласник“: PDF на правен јазик.', en: 'Council decisions come out in the “Official Gazette”: a PDF in legal language.' }, source: { mk: 'Најнов службен гласник на страницата', en: 'Latest official gazette on the site' }, href: a.documents.gazette.url })

if (a.documents?.budget) {
  const yr = yearOf(a.documents.budget.url)
  today.budzet.push({ big: yr ? String(yr) : 'PDF', label: yr ? { mk: `е годината на најновиот буџет што го најдовме на страницата на општината, објавен како PDF.`, en: `is the year of the newest budget we found on the council’s site, published as a PDF.` } : { mk: 'Буџетот е објавен како PDF, без табели што може да се пребаруваат.', en: 'The budget is published as a PDF, with no searchable tables.' }, source: scan, href: a.documents.budget.url })
}

today.prashaj.push({ big: { mk: '20 дена', en: '20 days' }, label: { mk: 'По закон, секоја институција мора да одговори на барање за информации од јавен карактер. Секој може да праша, без да објаснува зошто.', en: 'By law, every public body must answer a request for public information. Anyone can ask, without saying why.' }, source: { mk: 'Закон за слободен пристап до информации од јавен карактер', en: 'Law on Free Access to Public Information' } })
if (a.wordpress) today.prashaj.push(a.documents?.foiPage
  ? { big: { mk: 'Страница', en: 'One page' }, label: { mk: 'Информациите од јавен карактер се на една страница на општината. Прашањата и одговорите на граѓаните не се гледаат.', en: 'Public information sits on one page of the council’s site. Residents’ questions and answers aren’t visible.' }, source: scan, href: a.documents.foiPage }
  : { big: '?', label: { mk: 'Не најдовме страница за информации од јавен карактер на страницата на општината.', en: 'We found no public-information page on the council’s site.' }, source: scan, href: a.site })

if (a.posts30) today.vesti.push({ big: String(a.posts30), label: { mk: 'објави на страницата на општината во последните 30 дена. Колку од нив стигнаа до тебе?', en: 'posts on the council’s site in the last 30 days. How many of them reached you?' }, source: scan, href: a.site })
if (a.documents?.forms) today.hartija.push({ big: String(a.documents.forms), label: { mk: 'формулари за барања (PDF) на страницата на општината, за печатење и рачно пополнување.', en: 'request forms (PDFs) on the council’s site, to print and fill in by hand.' }, source: scan, href: a.site })

for (const k of Object.keys(today)) if (!today[k].length) delete today[k]

const name = known ?? reg[slug]?.name ?? { mk: slug, en: slug }
// the card is what the list of places shows without opening the town; an existing official name is kept
const cardFile = new URL(`../src/towns/${slug}/card.json`, import.meta.url)
const had = existsSync(cardFile) ? JSON.parse(readFileSync(cardFile, 'utf8')) : {}
const fullName = had.fullName ?? { mk: `Општина ${name.mk}`, en: `Municipality of ${name.en}` }
// reviewed: false keeps the place listed as "no findings published yet" until a person has read the facts; then delete that line from card.json
const card = { name, fullName, site: a.site, checked: date, reviewed: had.reviewed ?? false }
const town = {
  slug,
  // Stations that work from the audit alone. Add the rest as you fill them in.
  ready: [...(today.izvestaj?.length || grades.length ? ['izvestaj'] : []), 'prashaj'],
  hiddenApps: ['izvestaj'], // the report card is switched off, as in the worked example
  today,
  foi: { bodies: [fullName], starters: [
    { mk: 'Список на сите договори за јавни набавки над 1 милион денари во последните 12 месеци.', en: 'A list of all procurement contracts over 1 million denars in the last 12 months.' },
    { mk: 'Колку пријави за дупки и улично осветлување примивте оваа година и колку се решени?', en: 'How many pothole and street-light reports did you receive this year, and how many were fixed?' },
    ...(a.documents?.budget ? [{ mk: 'Ве молам за буџетот за тековната година во формат што може да се пребарува (Excel или CSV).', en: 'Please send this year’s budget in a searchable format (Excel or CSV).' }] : []),
  ] },
  reportCard: { grades },
}

const dir = new URL(`../src/towns/${slug}/`, import.meta.url)
const file = new URL('town.ts', dir)
if (existsSync(file) && !process.argv.includes('--force')) {
  console.error(`\nsrc/towns/${slug}/town.ts already exists. The audit is in kit/audits/${slug}.json; re-run with --force to overwrite the town file.`)
  process.exit(1)
}
mkdirSync(dir, { recursive: true })
writeFileSync(cardFile, JSON.stringify(card, null, 2) + '\n')
writeFileSync(file, `/**
 * ${name.en}: generated by \`npm run new-town ${slug}\` from an audit of ${a.site} on ${date}.
 * Raw audit: kit/audits/${slug}.json. Re-check every fact against the live site before you show it.
 *
 * Still to fill in by hand (each one unlocks a station; add its slug to \`ready\` when done):
 *   reporting   map, outline and categories for the "report a problem" tool (see src/towns/karpos/reporting.ts)
 *   paperTrail  one real service traced from its form, step by step (station 2)
 *   budget      the current budget by area, transcribed from the PDF; totals must add up (station 3)
 *   council     one session's decisions, each in one plain sentence; never copy private individuals' names (station 4)
 *   notices     real notices from the council's site; optional rumour (station 6)
${toCheck.length ? ` *
 * Pages with little or no text, to open in a browser before saying anything about them:
${toCheck.map((l) => ` *   ${l}`).join('\n')}
` : ''} */
import type { Town } from '../../town/types'
import CARD from './card.json'

const town: Town = ${JSON.stringify(town, null, 2).replace('{\n', '{\n  ...CARD, // name, official name, website and the date of the last check\n')}

export default town
`)

// Every place answers the same questions (data/checklist.json) before it can be published. They start as "not checked",
// which is true until a person has looked; an existing file is never overwritten.
const checklistFile = new URL('checklist.json', dir)
if (!existsSync(checklistFile)) {
  const { questions } = JSON.parse(readFileSync(new URL('../data/checklist.json', import.meta.url), 'utf8'))
  writeFileSync(checklistFile, JSON.stringify(Object.fromEntries(questions.map((q) => [q.id, { answer: 'unchecked', note: 'Not checked yet by a person.', findings: [] }])), null, 2) + '\n')
}

// a worked example of the findings a person writes: everything one finding needs, and how to switch it on
const example = new URL('findings.example.ts', dir)
if (!existsSync(example)) writeFileSync(example, `/**
 * An example. To start writing, rename this file to findings.ts, put your own findings in it, and add two lines to town.ts:
 *
 *   import { CLASSIFICATION, FINDINGS, HEADLINES } from './findings'                 under the other imports
 *   findings: FINDINGS, classification: CLASSIFICATION, headlines: HEADLINES,       under ...CARD
 *
 * Every finding needs: its own permanent number (id), what is wrong, a source with the date, the address,
 * a topic and kind of problem (the lists are in src/taxonomy.ts) and a short headline. Say only what you saw.
 */
import type { Findings, Town } from '../../town/types'

export const FINDINGS: Findings = {
  scope: { mk: 'Веб-страницата на општината. Секој наод има извор.', en: 'The municipality’s website. Every finding has a source.' },
  key: [], keyPhysical: [],
  groups: [{ id: 'opstina', title: { mk: 'Општина', en: 'Municipality' }, items: [
    { id: 1, what: { mk: 'Пример: страницата „Е-услуги“ е празна.', en: 'Example: the “E-services” page is empty.' }, source: { mk: 'проверено, ${Number(d)}.${Number(m)}.${y}', en: 'checked, ${Number(d)} ${MONTHS_EN[Number(m) - 1]} ${y}' }, href: '${a.site}' },
  ] }],
  walk: [], leftOut: [], ideas: [],
}

/** number: [topic, kind of problem] */
export const CLASSIFICATION: NonNullable<Town['classification']> = { 1: ['websites', 'not-found'] }

export const HEADLINES: NonNullable<Town['headlines']> = { 1: { mk: 'Пример: услугите на интернет се празни', en: 'Example: the online services page is empty' } }
`)

const listed = JSON.parse(readFileSync('site.json', 'utf8')).places.includes(slug)
console.log(`\nCreated src/towns/${slug}/town.ts`)
console.log(`  ${Object.values(today).flat().length} facts, ${grades.length} report-card findings, ready: ${town.ready.join(', ')}`)
console.log(`
To see the draft on this computer:  npm run dev:town ${slug}
${listed ? '' : `To put it in the site's list:       add "${slug}" to "places" in site.json\n`}What to do next: write the findings. src/towns/${slug}/findings.example.ts shows one and says how to switch it on; docs/NEW-TOWN.md has the rest.
Until then, and until you delete "reviewed": false from src/towns/${slug}/card.json, a built site says “no findings published yet” for it.`)
