/**
 * What the council tool adds to decisions.ts: what the list rests on, why votes are or are not shown, and the questions a visitor votes on.
 * No new facts: each question asks about an item of decisions.ts, neutrally, without saying how it ended. Accepted on 27 December 2026.
 */
import type { CouncilTool } from '../../town/types'

export const COUNCIL_TOOL: CouncilTool = {
  from: { mk: 'дневниот ред на 17. седница, свикана за 13 ноември 2026', en: 'the agenda of the 17th session, called for 13 November 2026' },
  agendaOnly: true,
  noVotes: { mk: 'Објавен е само дневниот ред. Записниците на сајтот завршуваат со 16. седница, па не знаеме ни што е одлучено ни како се гласало.', en: 'Only the agenda is published. The minutes on the site end with the 16th session, so we know neither what was decided nor how the votes went.' },
  ask: [
    { n: 1, q: { mk: 'Дали да се измени буџетот за 2026?', en: 'Should the 2026 budget be amended?' } },
    { n: 4, q: { mk: 'Дали да се направи техничка исправка во урбанистичкиот план за „Бутел 1, лесна индустрија“?', en: 'Should a technical correction be made to the urban plan for “Butel 1, light industry”?' } },
    { n: 5, q: { mk: 'Дали да се направи техничка исправка во урбанистичкиот план за населбата Радишани?', en: 'Should a technical correction be made to the urban plan for the Radišani settlement?' } },
    { n: 3, q: { mk: 'Дали да се донесе планот на програмите за развој за 2027?', en: 'Should the plan of development programmes for 2027 be adopted?' } },
    { n: 2, q: { mk: 'Дали да се измени планот на програмите за развој за 2026?', en: 'Should the plan of development programmes for 2026 be amended?' } },
  ],
}
