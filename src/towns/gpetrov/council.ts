/**
 * What the council tool adds to decisions.ts: what the list rests on, why votes are or are not shown, and the questions a visitor votes on.
 * No new facts: each question asks about an item of decisions.ts, neutrally, without saying how it ended. Accepted on 27 December 2026.
 */
import type { CouncilTool } from '../../town/types'

export const COUNCIL_TOOL: CouncilTool = {
  from: { mk: 'Службен гласник 12/2026 од 30 октомври 2026', en: 'Official Gazette 12/2026 of 30 October 2026' },
  noVotes: { mk: 'Гласникот не кажува како се гласало, а записник не баравме.', en: 'The gazette does not say how the votes went, and we did not look for minutes.' },
  ask: [
    { n: 8, q: { mk: 'Дали општината да одобри свои пари за првата фаза од канализацијата во Ново Село?', en: 'Should the municipality approve its own money for the first stage of the sewers in Novo Selo?' } },
    { n: 9, q: { mk: 'Дали да се соработува со Градот Скопје на изградба, санација и асфалтирање на улици?', en: 'Should the municipality work with the City of Skopje on building, repairing and asphalting streets?' } },
    { n: 7, q: { mk: 'Дали училиштето „Мирче Ацев“ да добие согласност за вендинг машини?', en: 'Should the “Mirče Acev” school receive consent for vending machines?' } },
    { n: 3, q: { mk: 'Дали да се формира општински совет за превенција на детско престапништво?', en: 'Should a municipal council for preventing juvenile offending be set up?' } },
    { n: 5, q: { mk: 'Дали да се определи надоместок за поставување цевки и кабли под улици и на јавни површини?', en: 'Should a fee be set for laying pipes and cables under streets and on public land?' } },
  ],
}
