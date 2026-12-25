/**
 * The issue card (wiki page "The standard every issue must meet"). One generator for the test, the wiki and the Method preview,
 * so the wording cannot drift: everything that belongs to a check comes from data/matrix.json, and a finding adds only what is
 * particular to it (src/towns/<town>/cards.json, and its own headline, text, source, rating and certainty).
 */
import { numbered } from '../town/numbered'
import type { T } from '../i18n'
import { headline } from '../priority'
import type { Town } from '../town/types'
import { evidenceBand, EVIDENCE } from '../taxonomy'
import type { Check, FindingCard, Matrix } from './types'

const t = (mk: string, en: string): T => ({ mk, en })
const join = (...parts: (T | undefined)[]): T => ({ mk: parts.filter(Boolean).map((p) => p!.mk).join(' '), en: parts.filter(Boolean).map((p) => p!.en).join(' ') })

export const FIELD = {
  issue: t('Проблем', 'Issue'), labels: t('Ознаки', 'Labels'), requirement: t('Барање', 'Requirement'), test: t('Проверка', 'Test'),
  result: t('Резултат', 'Result'), fails: t('Зошто не поминува', 'Why it fails'), why: t('Зошто е важно', 'Why it matters'),
  who: t('Кого засега', 'Who it affects'), importance: t('Важност', 'Importance'), sure: t('Колку сме сигурни', 'How sure'),
  passes: t('Поминува кога', 'Passes when'), next: t('Следна проверка', 'Next check'),
  article: t('Што бара изворот и што бараме', 'What the source asks, and what we ask'), ours: t('Што тука е наше правило', 'What here is our own rule'),
  source: t('Извор', 'Source'), also: t('Поврзан закон', 'Related law'), local: t('Правило на самото тело', 'The body’s own rule'), copy: t('Која копија е читана', 'Which copy was read'), steps: t('Чекори', 'Steps'), sample: t('Што се чита', 'What is read'),
  tool: t('Алатка', 'Tool'), saved: t('Што се зачувува', 'What is saved'), rule: t('Паѓа кога', 'Fails when'), partly: t('Делумно кога', 'Partly when'),
  limits: t('Што не покажува проверката', 'What the check cannot show'), finding: t('Кај овој наод', 'For this finding'),
}

export const RATING: Record<string, T> = { 1: t('Суштинско', 'Substantial'), 2: t('Важно', 'Important'), 3: t('Ситно', 'Small'), info: t('Запис', 'Record') }
export const OUTCOME: Record<FindingCard['outcome'], T> = {
  fail: t('Не поминува', 'Fails'), partly: t('Делумно', 'Partly'), pass: t('Поминува', 'Passes'), record: t('Запис, не проблем', 'A record, not a problem'),
  open: t('Уште не е одлучено според проверката', 'Not yet decided by the check'),
}
const NEXT: Record<string, T> = {
  monthly: t('За еден месец', 'Within a month'), quarterly: t('За три месеци', 'Within three months'), 'half-year': t('За шест месеци', 'Within six months'),
  yearly: t('За една година', 'Within a year'), deadline: t('На следниот законски или редовен рок', 'At the next deadline'),
}
const METHOD: Record<Check['method'], T> = {
  script: t('Со скрипта. Скриптата за матрицата сѐ уште не е напишана.', 'By script. The matrix’s script is not written yet.'),
  hand: t('Рачно.', 'By hand.'),
  judgement: t('Со проценка, одговорена двапати независно. За поранешните наоди тоа сѐ уште не е направено.', 'By judgement, answered twice independently. Not yet done for the earlier findings.'),
}
const AXE: T = t('axe-core, автоматска алатка за пристапност. Скриптата за матрицата сѐ уште не е напишана.', 'axe-core, an automatic accessibility tool. The matrix’s script is not written yet.')

/** Plain names in place of the capital-letter rule names that the matrix uses. */
export function plain(m: Matrix, s: T): T {
  const swap = (text: string, lang: 'mk' | 'en', open: string, close: string) =>
    text.replace(/\b[A-Z]{4,}\b/g, (code) => (m.protocolNames[code] ? `${open}${m.protocolNames[code][lang]}${close}` : code))
  return { mk: swap(s.mk, 'mk', '„', '“'), en: swap(s.en, 'en', '“', '”') }
}

/** Everything on a card that belongs to the check, whatever was found. */
export function checkCard(m: Matrix, c: Check) {
  const source = m.requirements[c.basis]
  return {
    id: c.id, version: c.v, ask: t(c.card.mk.ask, c.ask), area: c.area,
    about: m.labels.about[c.about].name, restsOn: m.labels.restsOn[c.restsOn].name,
    requirement: {
      text: c.card.requirement, ours: c.card.beyond, source: source.name, article: source.article, url: source.url,
      state: source.state, copy: source.copy, readOn: source.readOn, criteria: c.criteria ?? [],
      also: (c.also ?? []).map((code) => m.requirements[code]),
    },
    test: {
      sample: plain(m, t(c.card.mk.sample, c.sample)), steps: c.card.steps, tool: c.id === 'ACC-01' ? AXE : METHOD[c.method],
      saved: plain(m, t(c.card.mk.evidence, c.evidence)), applies: c.appliesTo,
    },
    rule: plain(m, t(c.card.mk.fail, c.fail)), partly: c.partly ? t(c.card.mk.partly!, c.partly) : undefined,
    why: c.card.why, who: c.card.who,
    importance: { level: RATING[String(c.rating)], reason: c.card.importance, open: c.card.ratingOpen },
    limits: c.card.limits, passes: c.card.passes, next: NEXT[c.recheck],
  }
}

const findingsOf = (town: Town) => numbered(town.findings)

/** One finding's card: its check's card and what is particular to it. Throws if the finding, its entry or its check is missing. */
export function findingCard(m: Matrix, town: Town, n: number, entry: FindingCard, reviewedUpTo?: number) {
  const item = findingsOf(town).find((e) => e.n === n)?.item
  const check = m.checks.find((c) => c.id === entry?.check)
  if (!item || !check) throw new Error(`${town.slug}: finding ${n} has no finding text or no check`)
  const base = checkCard(m, check)
  const severity = town.severity?.[n]
  const short = severity?.headline ?? town.headlines?.[n] ?? { mk: headline(item.what.mk).title, en: headline(item.what.en).title }
  const now = (town.priority?.[n] ?? 2) as 1 | 2 | 3
  const rating = check.rating === 'info' ? undefined : check.rating
  const byCheck = entry.outcome === 'fail' ? rating : entry.outcome === 'partly' && rating ? Math.min(rating + 1, 3) : undefined
  const verdict: T = byCheck
    ? byCheck === now ? t('Проверката дава иста оценка.', 'The check gives the same rating.') : join(t('Проверката би дала:', 'The check would give:'), RATING[byCheck], t('Оценката не е менувана.', 'The rating is not changed.'))
    : entry.outcome === 'open' && rating ? join(t('Ако падне, проверката дава:', 'If it fails, the check gives:'), RATING[rating])
      : t('Проверката не дава оценка за овој исход.', 'The check gives no rating for this outcome.')
  const band = EVIDENCE[evidenceBand(town.certainty?.[n])]
  return {
    ...base, n, town: town.slug,
    issue: short, result: item.what, found: item.source, href: item.href,
    outcome: entry.outcome, outcomeWord: OUTCOME[entry.outcome], misses: entry.misses,
    who: severity?.who ?? base.who,
    consequence: severity?.why,
    rating: { now, word: RATING[now], byCheck, verdict },
    certainty: { score: town.certainty?.[n], word: band.label, means: band.means, unsure: entry.unsure },
    reviewed: reviewedUpTo === undefined ? undefined : n <= reviewedUpTo,
    proposed: entry.proposed, local: entry.local,
  }
}

export type FindingCardView = ReturnType<typeof findingCard>

/** The names of every field that a finding card must fill, for the test. */
export function gaps(card: FindingCardView): string[] {
  const out: string[] = []
  const need: Record<string, T | undefined> = {
    issue: card.issue, about: card.about, restsOn: card.restsOn, requirement: card.requirement.text, source: card.requirement.source,
    test: card.test.steps, sample: card.test.sample, tool: card.test.tool, found: card.found, result: card.result, rule: card.rule,
    misses: card.misses, why: card.why, who: card.who, importance: card.importance.reason, rating: card.rating.verdict,
    unsure: card.certainty.unsure, limits: card.limits, passes: card.passes, next: card.next,
  }
  for (const [k, v] of Object.entries(need)) if (!v?.mk?.trim() || !v?.en?.trim()) out.push(k)
  return out
}
