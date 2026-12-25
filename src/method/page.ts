/**
 * The Method page as data: one builder for the wiki pages and the preview on the site, from data/matrix.json,
 * data/method.json, the ordering rule in src/priority.ts and the evidence labels in src/taxonomy.ts.
 */
import type { T } from '../i18n'
import { AREA_RANK, WEIGHTS } from '../priority'
import { EVIDENCE, type EvidenceId } from '../taxonomy'
import { AREAS } from '../yardstick'
import { RATING, OUTCOME } from './card'
import type { Matrix } from './types'
import ux from '../../data/ux.json'

export type Cell = T | { t: T; href: string }
export type Block = { p: T } | { list: T[] } | { h: T; href?: string } | { table: { head: T[]; rows: Cell[][] } }
export type Section = { id: string; title: T; blocks: Block[] }

type Words = {
  title: T; status: T; what: T[]; card: T[]; openOutcome: T; importance: T[]; order: T[]; facts: T[]; certaintyIntro: T; bands: { id: EvidenceId; from: T }[]
  triageIntro: T; triage: { step: T; do: T; state: string }[]; states: Record<string, T>; examples: { town: string; n: number; title: T; steps: T[] }[]
  toolsIntro: T; tools: { id: string; name: T; checks: string[]; shows: T; cannot: T }[]; areas: Record<string, string>
  borrowed: { url: string; from: T; taken: T }[]; limits: T[]
}
type Rules = Matrix & {
  ratingGrounds: { rule: T; grounds: Record<string, { level: number; text: T }>; checks: Record<string, string> }
  outcomes: Record<string, string>; couldNotCheck: Record<string, string>; ratings: Record<string, string>; gate: string[]; organisations: Record<string, string>; unread: string[]
  mk: { outcomes: Record<string, string>; couldNotCheck: Record<string, string>; ratings: Record<string, string>; gate: string[]; protocols: Record<string, string>; unread: string[]; organisations: Record<string, string> }
}

const t = (mk: string, en: string): T => ({ mk, en })
const COULD: Record<string, T> = { blocked: t('Блокирано', 'Blocked'), down: t('Не одговара', 'Down'), login: t('Бара најава', 'Needs signing in'), permission: t('Бара дозвола', 'Needs permission') }
const OUT: Record<string, T> = { pass: OUTCOME.pass, partly: OUTCOME.partly, fail: OUTCOME.fail, 'could-not-check': t('Не можеше да се провери', 'Could not check'), 'not-applicable': t('Не важи', 'Does not apply') }
export const STATE: Record<string, T> = {
  read: t('Прочитано за картичките', 'Read for the cards'),
  recorded: t('Од порано запишаното во проектот; не е повторно прочитано', 'From the project’s earlier record; not re-read'),
}

export function methodPage(matrix: Matrix, words: unknown): { title: T; status: T; sections: Section[] } {
  const M = matrix as Rules, W = words as Words
  const pair = (mk: string, en: string) => t(mk, en)
  const list = (items: T[]): Block => ({ list: items })
  const table = (head: T[], rows: Cell[][]): Block => ({ table: { head, rows } })
  const labels = (group: Record<string, { name: T; means: T }>) => Object.values(group).map((l) => [l.name, l.means])
  const areas = Object.entries(AREA_RANK).sort((a, b) => a[1] - b[1]).map(([k]) => AREAS.find((a) => a.k === k)!.t)

  // the checks a source is the basis of, and those it only bears on
  const checksOf = (code: string) => {
    const on = M.checks.filter((c) => c.basis === code).map((c) => c.id).join(', ')
    const near = M.checks.filter((c) => c.also?.includes(code)).map((c) => c.id).join(', ')
    return t([on, near && `поврзано: ${near}`].filter(Boolean).join('; '), [on, near && `related: ${near}`].filter(Boolean).join('; '))
  }

  const sections: Section[] = [
    { id: 'what', title: t('Што е ова', 'What this is'), blocks: [list(W.what)] },
    { id: 'card', title: t('Картичката за секој проблем', 'The card for every issue'), blocks: W.card.map((p) => ({ p })) },
    { id: 'labels', title: t('Двете ознаки', 'The two labels'), blocks: [
      { h: t('За што е', 'What it is about') }, table([t('Ознака', 'Label'), t('Значи', 'Means')], labels(M.labels.about)),
      { h: t('На што почива', 'What it rests on') }, table([t('Ознака', 'Label'), t('Значи', 'Means')], labels(M.labels.restsOn)),
    ] },
    { id: 'outcomes', title: t('Исходи', 'Outcomes'), blocks: [
      table([t('Исход', 'Outcome'), t('Кога', 'When')], [...Object.keys(M.outcomes).map((k) => [OUT[k], pair(M.mk.outcomes[k], M.outcomes[k])]), [OUTCOME.open, W.openOutcome], [OUTCOME.record, pair(M.mk.ratings.info, M.ratings.info)]]),
      { h: t('„Не можеше да се провери“ важи само за', '“Could not check” is allowed only for') },
      table([t('Причина', 'Reason'), t('Значење', 'Meaning')], Object.keys(M.couldNotCheck).map((k) => [COULD[k], pair(M.mk.couldNotCheck[k], M.couldNotCheck[k])])),
      { h: t('Кога се објавуваат наодите за една општина', 'When a municipality’s findings are published') }, list(M.gate.map((g, i) => pair(M.mk.gate[i], g))),
    ] },
    { id: 'importance', title: t('Важност', 'Importance'), blocks: [
      table([t('Степен', 'Level'), t('Значи', 'Means')], ['1', '2', '3', 'info'].map((k) => [RATING[k], pair(M.mk.ratings[k], M.ratings[k])])),
      { p: pair(M.mk.ratings.rule, M.ratings.rule) }, list(W.importance),
      { h: t('Основите и кои проверки спаѓаат под нив', 'The grounds, and the checks under each') },
      { p: M.ratingGrounds.rule },
      table([t('Степен', 'Level'), t('Основ', 'Ground'), t('Проверки', 'Checks')], Object.entries(M.ratingGrounds.grounds).map(([k, g]) => { const ids = Object.entries(M.ratingGrounds.checks).filter(([, x]) => x === k).map(([id]) => id).join(', '); return [RATING[String(g.level)], g.text, t(ids, ids)] })),
      { h: t('Како сајтот ги опишува трите степени', 'How the site describes the three levels') },
      table([t('Степен', 'Level'), t('Значи', 'Means')], ([1, 2, 3] as const).map((w) => [WEIGHTS[w].label, WEIGHTS[w].means])),
    ] },
    { id: 'order', title: t('Редослед', 'Order'), blocks: [list(W.order), table([t('Ред', 'Place'), t('Област', 'Area')], areas.map((a, i) => [t(String(i + 1), String(i + 1)), a]))] },
    { id: 'facts', title: t('Проверка на фактите', 'Fact-checking'), blocks: [list(W.facts)] },
    { id: 'certainty', title: t('Колку сме сигурни', 'How sure we are'), blocks: [
      { p: W.certaintyIntro }, table([t('Ознака', 'Label'), t('Оценка', 'Score'), t('Значи', 'Means')], W.bands.map((b) => [EVIDENCE[b.id].label, b.from, EVIDENCE[b.id].means])),
    ] },
    { id: 'triage', title: t('Што прво и кога повторно', 'What comes first, and when again'), blocks: [
      { p: W.triageIntro }, table([t('Случај', 'Case'), t('Што се прави', 'What is done'), t('Состојба', 'State')], W.triage.map((x) => [x.step, x.do, W.states[x.state]])),
    ] },
    { id: 'examples', title: t('Разработени примери', 'Worked examples'), blocks: W.examples.flatMap((e) => [
      { h: e.title, href: `#/${e.town}/naodi?id=${e.n}` }, list(e.steps),
    ]) },
    { id: 'procedure', title: t('Правила за проверување', 'Rules of procedure'), blocks: [
      table([t('Правило', 'Rule'), t('Што бара', 'What it asks')], Object.keys(M.protocols).map((k) => [M.protocolNames[k], pair(M.mk.protocols[k], M.protocols[k])])),
    ] },
    { id: 'sources', title: t('Од каде доаѓаат барањата', 'Where the requirements come from'), blocks: [
      table([t('Извор', 'Source'), t('Член', 'Article'), t('Состојба', 'State'), t('Која копија', 'Which copy'), t('Проверки', 'Checks')], Object.entries(M.requirements).filter(([, r]) => r.state !== 'own').map(([code, r]) => [
        { t: r.name, href: r.url! }, r.article!, STATE[r.state], r.copy, checksOf(code),
      ])),
      { p: t(`Наши правила, без тврдење за закон или стандард: ${M.checks.filter((c) => c.basis === 'OWN').length} проверки.`, `Our own rules, claiming no law or standard: ${M.checks.filter((c) => c.basis === 'OWN').length} checks.`) },
      { h: t('Методи преземени од други', 'Methods borrowed from others') },
      table([t('Извор', 'Source'), t('Што е преземено', 'What was taken')], W.borrowed.map((b) => [{ t: b.from, href: b.url }, b.taken])),
    ] },
    { id: 'ux', title: ux.title, blocks: [
      { p: ux.intro }, { p: ux.scoring },
      table([t('Мерка', 'Measure'), t('Принцип', 'Principle'), t('2 поени', '2 points'), t('1 поен', '1 point'), t('0 поени', '0 points'), t('Зошто', 'Why'), t('Што не покажува', 'What it cannot show')],
        ux.measures.map((m) => [t(`${m.id} ${m.name.mk}`, `${m.id} ${m.name.en}`), 'url' in m && m.url ? { t: m.principle, href: m.url } : m.principle, m.good, 'part' in m && m.part ? m.part : t('–', '–'), m.bad, m.why, m.limit])),
      { p: ux.notMeasured }, { p: ux.limits },
    ] },
    { id: 'tools', title: t('Алатките прототип', 'The prototype tools'), blocks: [
      { p: W.toolsIntro },
      table([t('Алатка', 'Tool'), t('Проверки', 'Checks'), t('Што покажува', 'What it shows'), t('Што не може', 'What it cannot do')], W.tools.map((x) => {
        const names = (lang: 'mk' | 'en') => x.checks.map((id) => { const c = M.checks.find((c) => c.id === id)!; return `${id}: ${lang === 'mk' ? c.card.mk.ask : c.ask}` }).join(' · ')
        return [x.name, t(names('mk'), names('en')), x.shows, x.cannot]
      })),
    ] },
    { id: 'limits', title: t('Што не е направено или потврдено', 'What is not done or not verified'), blocks: [list([...W.limits, ...M.unread.map((u, i) => pair(M.mk.unread[i], u))])] },
  ]
  return { title: W.title, status: W.status, sections }
}
