/**
 * What the council tool adds to decisions.ts: what the list rests on, why votes are or are not shown, and the questions a visitor votes on.
 * No new facts: each question asks about an item of decisions.ts, neutrally, without saying how it ended. Accepted on 27 December 2026.
 */
import type { CouncilTool } from '../../town/types'

export const COUNCIL_TOOL: CouncilTool = {
  from: { mk: '15. седница на Советот, 10 септември 2026 (избор од гласникот)', en: 'the council’s 15th session, 10 September 2026 (a selection from the gazette)' },
  noVotes: { mk: 'Записник од седницата не најдовме, па не знаеме кој број советници гласале „за“, а кој „против“.', en: 'We found no minutes of the session, so we do not know how many councillors voted for and how many against.' },
  ask: [
    { n: 4, q: { mk: 'Дали да се стават вон сила четири развојни програми, меѓу нив за дел од патот Драчево–ОХИС и за доградба на едно училиште?', en: 'Should four development programmes be cancelled, among them those for part of the Dračevo–OHIS road and the extension of one school?' } },
    { n: 7, q: { mk: 'Дали да се дозволат групи во градинките со повеќе или помалку деца од нормативот?', en: 'Should kindergartens be allowed groups with more or fewer children than the standard?' } },
    { n: 10, q: { mk: 'Дали јавното комунално претпријатие да стопанисува со настрешниците и тезгите на пазарот?', en: 'Should the public utility company run the market’s canopies and stalls?' } },
    { n: 5, q: { mk: 'Дали да се измени програмата за реконструкција на неколку улици?', en: 'Should the programme for rebuilding several streets be changed?' } },
    { n: 9, q: { mk: 'Дали општината да прифати два подароци: Македонски крст во Драчево и две користени патнички возила?', en: 'Should the municipality accept two gifts: a Macedonian cross in Dračevo and two used passenger cars?' } },
  ],
}
