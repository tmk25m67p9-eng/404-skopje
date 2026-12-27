/**
 * What the council tool adds to decisions.ts: what the list rests on, why votes are or are not shown, and the questions a visitor votes on.
 * No new facts: each question asks about an item of decisions.ts, neutrally, without saying how it ended. Accepted on 27 December 2026.
 */
import type { CouncilTool } from '../../town/types'

export const COUNCIL_TOOL: CouncilTool = {
  from: { mk: '15. седница на Советот, 13 ноември 2026', en: 'the council’s 15th session, 13 November 2026' },
  noVotes: { mk: 'Записник од седницата не најдовме, па не знаеме кој број советници гласале „за“, а кој „против“.', en: 'We found no minutes of the session, so we do not know how many councillors voted for and how many against.' },
  ask: [
    { n: 2, q: { mk: 'Дали да се намалат капиталните расходи за основните училишта во програмата за поправки на училиштата и градинките?', en: 'Should capital spending on primary schools be lowered in the programme for repairing schools and kindergartens?' } },
    { n: 3, q: { mk: 'Дали во правилникот за помош за фасади на станбени згради 50 % да се замени со 30 %?', en: 'In the rules for help with the fronts of apartment buildings, should 50% be replaced by 30%?' } },
    { n: 1, q: { mk: 'Дали да се намалат расходите во буџетот за 2026?', en: 'Should spending in the 2026 budget be cut?' } },
    { n: 4, q: { mk: 'Дали да има субвенции за фирми што обезбедуваат пристап за лица со попреченост?', en: 'Should there be grants for companies that provide access for people with disabilities?' } },
    { n: 16, q: { mk: 'Дали парите за кошаркарскиот клуб „Работнички“ да бидат само за заостанати плати и придонеси?', en: 'Should the money for the Rabotnički basketball club be only for overdue pay and contributions?' } },
  ],
  alike: [{ ns: [12, 13], name: { mk: 'Планови за вработување на 2 училишта', en: 'Hiring plans of 2 schools' } }],
}
