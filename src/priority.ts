import type { T } from './i18n'
import { TOWN } from './town'

type Weight = 1 | 2 | 3
export const WEIGHTS: Record<Weight, { label: T; means: T; tone: 'danger' | 'warning' | 'neutral' }> = {
  1: { label: { mk: 'Суштинско', en: 'Substantial' }, means: { mk: 'Губите нешто што ви треба за да бидете информирани или да постапите, а нема друг начин да дојдете до него: пари, одлуки, права, безбедност, лични податоци или главниот пат до услугите.', en: 'You lose something you need in order to know or act, with no other way: money, decisions, rights, safety, personal data or the main way to services.' }, tone: 'danger' },
  2: { label: { mk: 'Важно', en: 'Important' }, means: { mk: 'Отежнува: некои луѓе потешко можат нешто да направат, или е потешко да се најде дополнителна информација или да се користи услуга.', en: 'It is harder: for some people, to find supporting information or to use a service.' }, tone: 'warning' },
  3: { label: { mk: 'Ситно', en: 'Small' }, means: { mk: 'Одржување, остатоци од шаблон, ситни технички пропусти или дополнителни информации. Вреди да се поправи.', en: 'Upkeep, template leftovers, technical hygiene or background information. Worth fixing.' }, tone: 'neutral' },
}

const HIGH = new Set(['D', 'E', 'F', 'M'])
/** Fallback for towns without a hand-made map: the area decides, the label nudges. */
export function weightOf(n: number, area?: string, kind?: string): Weight {
  const map = TOWN.priority
  if (map && map[n]) return map[n]
  if (map) return 2
  if (kind === 'record') return 3
  if (area && HIGH.has(area)) return kind === 'gap' ? 1 : 2
  return 2
}

/** A short headline and the rest, cut at the first natural break. */
export function headline(s: string): { title: string; rest: string } {
  const m = s.match(/^(.{20,110}?)(?:: | \(|\. |, while | — )/)
  if (m) return { title: m[1].replace(/[.:]$/, ''), rest: s.slice(m[1].length).replace(/^[:.,\s—(]+/, '') }
  if (s.length <= 110) return { title: s, rest: '' }
  const cut = s.slice(0, 110).replace(/\s+\S*$/, '')
  return { title: cut + '…', rest: s }
}

/** The strong headline and the reason, for a finding that has a severity statement. Substantial findings always do. */
export function severityOf(n: number) {
  return TOWN.severity?.[n]
}

/** Within one importance level, which findings touch an ordinary citizen soonest: money, decisions, the right to know, safety first. */
export const AREA_RANK: Record<string, number> = { E: 0, F: 1, D: 2, M: 3, G: 4, K: 5, C: 6, H: 7, B: 8, A: 9, N: 10, I: 11, J: 12, L: 13 }
export const impactRank = (area?: string) => (area && AREA_RANK[area] !== undefined ? AREA_RANK[area] : 20)
