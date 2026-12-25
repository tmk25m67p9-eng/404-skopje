import { levelLabel, levelOf, LEVELS } from './components/FindingFilters'
import { disputes, repairs, standingAndFixed } from './fixed'
import { longDate, one, type Lang, type T } from './i18n'
import { CHANGE_STATUS } from './pages/Changes'
import { headline, impactRank, severityOf } from './priority'
import { register, type Entry } from './record'
import { sorted } from './smart/placeList'
import { EVIDENCE, topicById } from './taxonomy'
import { sourceDate } from './sourceDate'
import { AREA, PLACES, TOWN } from './town'
import { byBody } from './town/words'

/**
 * All findings of the open place as one plain page with an address of its own (/karpos/, /en/karpos/), written into the build by
 * scripts/place-pages.mjs. Search engines read everything after a "#" as one page, so without it they cannot list a place.
 * It needs no script. Everything else about the place is in the site itself, where its links lead.
 */
export type PlacePage = { title: string; description: string; name: string; site: string; updated: string; main: string }

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
/** Only a web address may become a link. */
const web = (url?: string) => (url && /^https?:\/\//.test(url) ? url : undefined)
const short = (url: string) => { try { return decodeURI(url).replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '') } catch { return url } }

/** `up` leads from the page to the top of the site; `path` is the folder of a place in the same language. */
export function placePage(lang: Lang, up: string, path: (slug: string) => string): PlacePage {
  const t = (x: T) => x[lang], e = (x: T) => esc(t(x))
  // the site remembers the reader's language; from an English page it has to be told
  const inSite = (rest: string) => `${up}${lang === 'en' ? '?lang=en' : ''}#/${TOWN.slug}${rest}`
  const rows = register(), { standing, fixed } = standingAndFixed(rows)
  const repaired = new Map(repairs().map((x) => [x.finding, x])), disputed = new Map(disputes().map((x) => [x.finding, x]))
  const titleOf = (r: Entry) => t(severityOf(r.n)?.headline ?? TOWN.headlines?.[r.n] ?? { mk: headline(r.item.what.mk).title, en: headline(r.item.what.en).title })
  const inOrder = (list: Entry[]) => [...list].sort((a, b) => impactRank(a.area) - impactRank(b.area) || a.n - b.n)
  // the newest day on which anything on this page was looked at
  const updated = [TOWN.recheck?.date ?? TOWN.checked, ...repairs().map((x) => x.date), ...rows.map((r) => sourceDate(r.item.source.en))].sort().pop()!
  const name = t(TOWN.fullName), the = lang === 'en' ? `the ${name}` : name
  const count = { mk: `${standing.length} ${one(standing.length) ? 'наод' : 'наоди'}`, en: `${standing.length} ${standing.length === 1 ? 'finding' : 'findings'}` }

  const part = (label: T, text?: T) => (text && t(text) ? `<p><strong>${e(label)}:</strong> ${e(text)}</p>` : '')
  const finding = (r: Entry) => {
    const change = repaired.get(r.n) ?? disputed.get(r.n), href = web(r.item.href)
    return `<article id="${r.n}">
<h3>${esc(titleOf(r))}</h3>
<p class="meta">${e({ mk: 'Наод', en: 'Finding' })} ${r.n} · ${e(topicById(r.topic).label)} · ${e({ mk: 'Сигурност', en: 'Certainty' })}: ${e(EVIDENCE[r.evidence].label)}</p>
${change ? `<p class="state state--${change.status}"><strong>${e(CHANGE_STATUS[change.status])}</strong>, ${longDate(change.date, lang)}.${change.text ? ` ${e(change.text)}` : ''}</p>` : ''}
<p>${e(r.item.what)}</p>
${part({ mk: 'Зошто е важно', en: 'Why it matters' }, severityOf(r.n)?.why)}
${part({ mk: 'Што не значи ова', en: 'What this does not mean' }, TOWN.limits?.[r.n])}
${part({ mk: 'Како најлесно да се поправи', en: 'The shortest fix' }, TOWN.fixes?.[r.n])}
<p class="source">${e({ mk: 'Извор', en: 'Source' })}: ${href ? `<a href="${esc(href)}" rel="noreferrer">${esc(short(href))}</a> (${e(r.item.source)})` : e(r.item.source)}. <a href="${inSite(`/naodi?id=${r.n}`)}">${e({ mk: 'Доказ и како да проверите', en: 'Evidence and how to check it' })}<span class="sr"> (${e({ mk: 'наод', en: 'finding' })} ${r.n})</span></a></p>
</article>`
  }
  const group = (id: string, label: T, list: Entry[]) => (list.length ? `<section class="group group--${id}" aria-labelledby="g-${id}">
<h2 id="g-${id}">${e(label)} <span class="n">${list.length}</span></h2>
${inOrder(list).map(finding).join('\n')}
</section>` : '')

  const heading = { mk: `${TOWN.fullName.mk}: што не работи на сајтовите`, en: `${TOWN.fullName.en}: what does not work on the websites` }
  const first = LEVELS.flatMap((v) => inOrder(standing.filter((r) => levelOf(r) === v)))[0]
  const example = first ? { mk: ` Меѓу нив: „${titleOf(first)}“.`, en: ` Among them: “${titleOf(first)}”.` } : { mk: '', en: '' }
  const data = `${up}towns/${TOWN.slug}/data/${TOWN.slug}-findings`
  const others = sorted(PLACES.filter((p) => p.load && p.slug !== TOWN.slug), lang)
  const main = `<nav class="crumbs" aria-label="${e({ mk: 'Патека', en: 'Breadcrumb' })}"><a href="${up}${lang === 'en' ? '?lang=en' : ''}">${e(AREA.name)}</a> <span aria-hidden="true">›</span> ${e(TOWN.name)}</nav>
<div class="top">
<h1>${e(heading)}</h1>
<p>${e({ mk: `Независна и неофицијална проверка на сајтовите на ${the}. Секој наод има извор и датум.`, en: `An independent, unofficial check of the websites of ${the}. Each finding has a source and a date.` })}</p>
<p><a class="btn" href="${inSite('')}">${e({ mk: 'Отворете ја целата проверка', en: 'Open the full check' })}</a></p>
</div>
<p>${e({ mk: `На оваа страница се сите наоди, прво најважните: ${count.mk}${fixed.length ? `, а поправените (${fixed.length}) се на крајот` : ''}. Состојба на ${longDate(updated, 'mk')}.`, en: `This page has all the findings, the most important first: ${count.en}${fixed.length ? `, with the fixed ones (${fixed.length}) at the end` : ''}. As of ${longDate(updated, 'en')}.` })}</p>
${AREA.mostlyUnread ? `<p class="source">${e({ mk: 'Повеќето наоди не ги прочитал човек.', en: 'Most findings have not been read by a person.' })} <a href="${inSite('/za-proektot/metod#procitano')}">${e({ mk: 'Како се направени', en: 'How they were made' })}</a></p>` : ''}
<p class="source">${e({ mk: 'Наодите како табела', en: 'The findings as a table' })}: <a href="${data}.csv">CSV</a>, <a href="${data}.json">JSON</a></p>
${LEVELS.map((v) => group(v, levelLabel(v), standing.filter((r) => levelOf(r) === v))).join('\n')}
${group('fixed', { mk: 'Поправени', en: 'Fixed' }, fixed)}
${TOWN.corrections ? `<p>${e(byBody({ mk: 'Погрешен наод или нешто ново? Општината и секој друг може да пише на ', en: 'A wrong finding, or something new? The municipality, or anyone else, can write to ' }, { mk: 'Погрешен наод или нешто ново? Градот и секој друг може да пише на ', en: 'A wrong finding, or something new? The City, or anyone else, can write to ' }))}<a href="mailto:${esc(TOWN.corrections)}">${esc(TOWN.corrections)}</a>.</p>` : ''}
${others.length ? `<nav class="others" aria-labelledby="others-h"><h2 id="others-h">${e({ mk: 'Наоди за другите', en: 'Findings for the others' })}</h2><ul>${others.map((p) => `<li><a href="${up}${path(p.slug)}">${e(p.fullName)}</a></li>`).join('')}</ul></nav>` : ''}`

  return {
    title: `${t(heading)} · 404 ${t(AREA.name)}`,
    description: t({ mk: `Независна и неофицијална проверка на сајтовите на ${the}: ${count.mk} со извор и датум.${example.mk}`, en: `An independent, unofficial check of the websites of ${the}: ${count.en}, each with a source and a date.${example.en}` }),
    name, site: TOWN.site, updated, main,
  }
}
