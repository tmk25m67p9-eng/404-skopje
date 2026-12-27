/**
 * What the council tool adds to decisions.ts: what the list rests on, why votes are or are not shown, and the questions a visitor votes on.
 * No new facts: each question asks about an item of decisions.ts, neutrally, without saying how it ended. Accepted on 27 December 2026.
 */
import type { CouncilTool } from '../../town/types'

export const COUNCIL_TOOL: CouncilTool = {
  from: { mk: '18. седница на Советот, 26 ноември 2026; гласовите се од нејзиниот записник, објавен на сајтот на општината', en: 'the council’s 18th session, 26 November 2026; the votes are from its minutes, published on the municipality’s site' },
  ask: [
    { n: 3, q: { mk: 'Дали училиштата и градинките да добијат дополнителни пари за струја, одржување и градба?', en: 'Should schools and kindergartens get extra money for electricity, upkeep and building work?' } },
    { n: 1, q: { mk: 'Дали средствата во буџетот за 2026 да се распоредат поинаку?', en: 'Should the money in the 2026 budget be allocated differently?' } },
    { n: 2, q: { mk: 'Дали да се измени планот на програмите за развој за 2026 до 2028?', en: 'Should the plan of development programmes for 2026 to 2028 be amended?' } },
  ],
}
