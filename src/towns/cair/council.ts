/**
 * What the council tool adds to decisions.ts: what the list rests on, why votes are or are not shown, and the questions a visitor votes on.
 * No new facts: each question asks about an item of decisions.ts, neutrally, without saying how it ended. Accepted on 27 December 2026.
 */
import type { CouncilTool } from '../../town/types'

export const COUNCIL_TOOL: CouncilTool = {
  from: { mk: '19. седница на Советот, 26 ноември 2026', en: 'the council’s 19th session, 26 November 2026' },
  noVotes: { mk: 'Записник од седницата не најдовме, па не знаеме кој број советници гласале „за“, а кој „против“.', en: 'We found no minutes of the session, so we do not know how many councillors voted for and how many against.' },
  ask: [
    { n: 11, q: { mk: 'Дали да се ревидира програмата за улично осветлување?', en: 'Should the street lighting programme be revised?' } },
    { n: 4, q: { mk: 'Дали да се усвои финансискиот план на градинката „Фидани“ за 2027?', en: 'Should the Fidani kindergarten’s financial plan for 2027 be adopted?' } },
    { n: 7, q: { mk: 'Дали да се даде согласност за извештајот за парите на јавното претпријатие „Шкупи Вјетер“ за јули до септември?', en: 'Should the public company Shkupi Vjeter’s money report for July to September be agreed to?' } },
    { n: 3, q: { mk: 'Дали да се даде согласност за планот за вработување на градинката „Фидани“ за 2027?', en: 'Should the Fidani kindergarten’s staffing plan for 2027 be agreed to?' } },
    { n: 5, q: { mk: 'Дали да се усвои проценката на штетите од непогода (1.7.2026)?', en: 'Should the estimate of damage from a natural event (1 July 2026) be adopted?' } },
  ],
  alike: [{ ns: [8, 9, 10], name: { mk: 'Именувања во одборите на 2 градинки и 1 училиште', en: 'Appointments to the boards of 2 kindergartens and 1 school' } }],
  topic: { 1: 'kids', 2: 'kids', 3: 'kids', 4: 'kids', 8: 'kids', 9: 'kids', 10: 'kids' },
}
