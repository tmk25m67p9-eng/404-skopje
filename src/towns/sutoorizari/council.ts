/**
 * What the council tool adds to decisions.ts: what the list rests on, why votes are or are not shown, and the questions a visitor votes on.
 * No new facts: each question asks about an item of decisions.ts, neutrally, without saying how it ended. Accepted on 27 December 2026.
 */
import type { CouncilTool } from '../../town/types'

export const COUNCIL_TOOL: CouncilTool = {
  from: { mk: '7. седница на Советот, 26 јуни 2026', en: 'the council’s 7th session, 26 June 2026' },
  noVotes: { mk: 'Записник од седницата не најдовме, па не знаеме кој број советници гласале „за“, а кој „против“.', en: 'We found no minutes of the session, so we do not know how many councillors voted for and how many against.' },
  ask: [
    { n: 2, q: { mk: 'Дали општината да може да отстранува возила оставени долго на улици и паркинзи, по писмено известување и рок?', en: 'Should the municipality be able to remove vehicles left for a long time on streets and car parks, after a written notice and a deadline?' } },
    { n: 1, q: { mk: 'Дали да се донесе деталниот план за тоа каде може да се гради во четврт С.07?', en: 'Should the detailed plan of where building is allowed in district S.07 be adopted?' } },
    { n: 3, q: { mk: 'Дали Градот Скопје да учествува во проектите, парите и градбата на улици, водовод и канализација?', en: 'Should the City of Skopje take part in the design, funding and building of streets, water supply and sewers?' } },
    { n: 4, q: { mk: 'Дали да се формира постојано советодавно тело за социјална заштита?', en: 'Should a permanent advisory body on social protection be set up?' } },
  ],
}
