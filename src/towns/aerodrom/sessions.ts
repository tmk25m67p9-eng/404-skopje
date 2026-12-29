/**
 * Council sessions of Aerodrom. Dates read again on 29 December 2026 in the 18 minutes of ordinary sessions and the minutes of the extraordinary one
 * (Word files on the site); the sessions of 29 July, 11 and 25 December 2026 from the invitations: that they were held was not checked.
 */
import type { CouncilSessions } from '../../town/types'

export const SESSIONS: CouncilSessions = {
  checked: '2026-12-29',
  recordings: 'none',
  looked: { mk: 'Почетната страница на сајтот; линкот кон YouTube на неа не се отвора (404). Facebook не е проверен.', en: 'The home page of the site; its link to YouTube does not open (404). Facebook was not checked.' },
  about: { mk: 'Датумите се од записниците, а за 19. и 20. и за вонредната седница на 29 јули од поканите. Седниците од претходните состави не ги собравме.', en: 'The dates are from the minutes; for the 19th and 20th and for the extraordinary session of 29 July, from the invitations. We did not collect the sessions of earlier councils.' },
  terms: [
    { name: { mk: 'Советот од 2025 година', en: 'The council since 2025' }, sessions: [
      { n: 20, date: '2026-12-25', from: 'invitation' },
      { n: 19, date: '2026-12-11', from: 'invitation' },
      { n: 18, date: '2026-11-26', from: 'minutes' },
      { n: 17, date: '2026-11-11', from: 'minutes' },
      { n: 16, date: '2026-10-13', from: 'minutes' },
      { n: 15, date: '2026-09-22', from: 'minutes' },
      { n: 14, date: '2026-09-09', from: 'minutes' },
      { n: 13, date: '2026-08-26', from: 'minutes' },
      { name: { mk: 'Вонредна седница', en: 'Extraordinary session' }, date: '2026-07-29', from: 'invitation' },
      { n: 12, date: '2026-07-09', from: 'minutes' },
      { n: 11, date: '2026-06-02', from: 'minutes' },
      { name: { mk: 'Вонредна седница', en: 'Extraordinary session' }, date: '2026-05-28', from: 'minutes' },
      { n: 10, date: '2026-05-07', from: 'minutes' },
      { n: 9, date: '2026-04-08', from: 'minutes' },
      { n: 8, date: '2026-03-24', from: 'minutes' },
      { n: 7, date: '2026-03-11', from: 'minutes' },
      { n: 6, date: '2026-02-25', from: 'minutes' },
      { n: 5, date: '2026-01-30', from: 'minutes' },
      { n: 4, date: '2025-12-26', from: 'minutes' },
      { n: 3, date: '2025-12-12', from: 'minutes' },
      { n: 2, date: '2025-12-02', from: 'minutes' },
      { n: 1, date: '2025-11-14', from: 'minutes' },
    ] },
  ],
}
