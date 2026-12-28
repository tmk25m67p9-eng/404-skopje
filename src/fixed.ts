import { TOWN } from './town'
import type { Changes } from './town/types'

type Change = Changes['findings'][number]
export type Repair = Extract<Change, { evidence: string }> & { status: 'fixed' | 'partly' }
type Dispute = Extract<Change, { status: 'disputed' }>
const inOrder = (changes?: Changes) => [...(changes?.findings ?? [])].sort((a, b) => a.date.localeCompare(b.date))

/** The findings of the open place that are fixed or partly fixed now, the newest first: for each finding its last entry in changes.ts counts. */
export function repairs(changes: Changes | undefined = TOWN.changes): Repair[] {
  const last = new Map<number, Change>()
  for (const c of inOrder(changes)) if (!['corrected', 'disputed', 'confirmed'].includes(c.status)) last.set(c.finding, c)
  return [...last.values()].filter((c): c is Repair => c.status === 'fixed' || c.status === 'partly').sort((a, b) => b.date.localeCompare(a.date) || a.finding - b.finding)
}

/** Whether this entry only says again what the finding's entry before it said: a repair that was seen once more, not a new one. */
export function seenAgain(entry: Change, changes: Changes | undefined = TOWN.changes): boolean {
  if (entry.status !== 'fixed' && entry.status !== 'partly') return false
  const before = inOrder(changes).filter((c) => c.finding === entry.finding && c.date < entry.date && !['corrected', 'disputed', 'confirmed'].includes(c.status)).pop()
  return before?.status === entry.status
}

export type Mistake = Changes['method'][number] & { wrong: NonNullable<Changes['method'][number]['wrong']> }

/** Our own mistakes: findings that were wrong, corrected or withdrawn, the newest first. */
export const mistakes = (changes: Changes | undefined = TOWN.changes): Mistake[] =>
  (changes?.method ?? []).filter((m): m is Mistake => !!m.wrong).sort((a, b) => b.date.localeCompare(a.date))

/** The findings someone objects to while it is not settled: no later entry of their own, and not corrected or withdrawn since. */
export function disputes(changes: Changes | undefined = TOWN.changes): Dispute[] {
  const last = new Map<number, Change>()
  for (const c of inOrder(changes)) last.set(c.finding, c)
  const settled = (c: Dispute) => mistakes(changes).some((m) => m.wrong.findings.includes(c.finding) && m.date >= c.date)
  return [...last.values()].filter((c): c is Dispute => c.status === 'disputed' && !settled(c)).sort((a, b) => b.date.localeCompare(a.date) || a.finding - b.finding)
}

/** A list cut in two: what still stands, and what is fixed. Every total on the site counts only the first (decided 23 December 2026);
 *  a partly fixed or disputed finding still counts. */
export function standingAndFixed<E extends { n: number }>(rows: E[]): { standing: E[]; fixed: E[] } {
  const done = new Set(repairs().filter((x) => x.status === 'fixed').map((x) => x.finding))
  return { standing: rows.filter((r) => !done.has(r.n)), fixed: rows.filter((r) => done.has(r.n)) }
}
