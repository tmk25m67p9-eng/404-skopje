/**
 * What the council tool adds to decisions.ts: what the list rests on, why votes are or are not shown, and the questions a visitor votes on.
 * No new facts: each question asks about an item of decisions.ts, neutrally, without saying how it ended. Accepted on 27 December 2026.
 */
import type { CouncilTool } from '../../town/types'

export const COUNCIL_TOOL: CouncilTool = {
  from: { mk: '18. седница на Советот, 14 октомври 2026', en: 'the council’s 18th session, 14 October 2026' },
  ask: [
    { n: 1, q: { mk: 'Дали да се формира канцеларија за млади во општината?', en: 'Should a youth office be set up in the municipality?' } },
    { n: 5, q: { mk: 'Дали да се соработува со Град Скопје за сообраќајна сигнализација и смирување на сообраќајот во Автокоманда?', en: 'Should the municipality work with the City of Skopje on traffic signs and traffic calming in Avtokomanda?' } },
    { n: 3, q: { mk: 'Дали да се измени составот на комисијата за финансии и буџет?', en: 'Should the membership of the finance and budget committee be changed?' } },
    { n: 2, q: { mk: 'Дали да се измени составот на комисијата за мандатни прашања, избори и именувања?', en: 'Should the membership of the committee on mandate issues, elections and appointments be changed?' } },
    { n: 4, q: { mk: 'Дали да се измени кои советници склучуваат бракови?', en: 'Should the list of councillors who perform marriages be changed?' } },
  ],
}
