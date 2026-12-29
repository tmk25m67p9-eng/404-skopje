/**
 * Council sessions of Butel. Dates read again on 29 December 2026 in the minutes of sessions 5 and 7 to 16 (PDF files from the site); the 17th from its agenda.
 */
import type { CouncilSessions } from '../../town/types'

export const SESSIONS: CouncilSessions = {
  checked: '2026-12-29',
  recordings: 'none',
  looked: { mk: 'Почетната страница на сајтот: на неа нема линк до видеоканал. Facebook не е проверен.', en: 'The home page of the site: it has no link to a video channel. Facebook was not checked.' },
  about: { mk: 'Недостасуваат 1. до 4. и 6. седница: нивните записници ги нема или не се отвораат.', en: 'The 1st to 4th and the 6th sessions are missing: their minutes are not there or do not open.' },
  terms: [
    { name: { mk: 'Советот од 2025 година', en: 'The council since 2025' }, sessions: [
      { n: 17, date: '2026-11-13', from: 'agenda' },
      { n: 16, date: '2026-10-30', from: 'minutes' },
      { n: 15, date: '2026-09-29', from: 'minutes' },
      { n: 14, date: '2026-08-31', from: 'minutes' },
      { n: 13, extra: true, date: '2026-07-24', from: 'minutes' },
      { n: 12, date: '2026-07-15', from: 'minutes', note: { mk: 'На насловната страница од записникот стои 30.6.2026, како за 11. седница; во текстот е 15.7.2026.', en: 'The cover of the minutes says 30 Jun 2026, as for the 11th session; the text says 15 Jul 2026.' } },
      { n: 11, date: '2026-06-30', from: 'minutes' },
      { n: 10, date: '2026-05-05', from: 'minutes' },
      { n: 9, date: '2026-04-23', from: 'minutes' },
      { n: 8, date: '2026-03-12', from: 'minutes' },
      { n: 7, date: '2026-02-26', from: 'minutes' },
      { n: 5, date: '2025-12-26', from: 'minutes' },
    ] },
  ],
}
