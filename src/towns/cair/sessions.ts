/**
 * Council sessions of Čair: only the 19th, from official gazette no. 14 of 2 December 2026. The site refuses automatic requests and was not opened again on 29 December 2026.
 */
import type { CouncilSessions } from '../../town/types'

export const SESSIONS: CouncilSessions = {
  checked: '2026-12-29',
  recordings: 'none',
  looked: { mk: 'Сајтот, на 22 декември 2026; на 29 декември не го отворивме, бидејќи одбива автоматски барања. Социјалните мрежи не се проверени.', en: 'The site, on 22 December 2026; we did not open it on 29 December, because it refuses automatic requests. Social networks were not checked.' },
  about: { mk: 'Датумот е од службениот гласник бр. 14. Другите гласници не ги прегледавме за датуми на седници.', en: 'The date is from official gazette no. 14. We did not go through the other gazettes for session dates.' },
  terms: [
    { name: { mk: 'Советот од 2025 година', en: 'The council since 2025' }, sessions: [
      { n: 19, date: '2026-11-26', from: 'gazette', href: 'https://cair.gov.mk/wp-content/uploads/2026/12/Fleta-Zyrtare-nr.14.pdf' },
    ] },
  ],
}
