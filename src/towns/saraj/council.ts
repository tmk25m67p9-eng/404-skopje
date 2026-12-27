/**
 * What the council tool adds to decisions.ts: what the list rests on, why votes are or are not shown, and the questions a visitor votes on.
 * No new facts: each question asks about an item of decisions.ts, neutrally, without saying how it ended. Accepted on 27 December 2026.
 */
import type { CouncilTool } from '../../town/types'

export const COUNCIL_TOOL: CouncilTool = {
  from: { mk: '30. седница на Советот, 15 ноември 2024. Вест за понова седница не најдовме', en: 'the council’s 30th session, 15 November 2024. We found no news post about a later one' },
  noVotes: { mk: 'Записник од седницата не најдовме, па не знаеме кој број советници гласале „за“, а кој „против“.', en: 'We found no minutes of the session, so we do not know how many councillors voted for and how many against.' },
  ask: [
    { n: 3, q: { mk: 'Дали да се даде согласност за статутот на јавното претпријатие што ги фаќа и згрижува бездомните кучиња?', en: 'Should consent be given to the statute of the public enterprise that catches and cares for stray dogs?' } },
    { n: 1, q: { mk: 'Дали да се измени буџетот за 2024?', en: 'Should the 2024 budget be changed?' } },
    { n: 2, q: { mk: 'Дали да се дадат подвижни предмети на трајно користење?', en: 'Should movable items be given for permanent use?' } },
  ],
}
