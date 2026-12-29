/**
 * Council sessions of Centar: dates from the invitations on its site, recordings from its YouTube channel, both read on 29 December 2026.
 * The recordings of the 1st and 2nd sessions were seen on the channel on 1 December 2026; on 29 December they were behind the end of the first page.
 */
import type { CouncilSessions } from '../../town/types'

export const SESSIONS: CouncilSessions = {
  checked: '2026-12-29',
  recordings: 'many',
  looked: { mk: 'Поканите за седниците на сајтот и каналот на YouTube со снимките.', en: 'The invitations to sessions on the site and the YouTube channel with the recordings.' },
  about: { mk: 'Снимките од 1. и 2. седница ги видовме на 1 декември 2026; на 29 декември беа надвор од првата страница на списокот. Седниците од претходниот состав не ги собравме.', en: 'We saw the recordings of the 1st and 2nd sessions on 1 December 2026; on 29 December they were beyond the first page of the list. We did not collect the sessions of the previous council.' },
  terms: [
    { name: { mk: 'Советот од 2025 година', en: 'The council since 2025' }, sessions: [
      { n: 17, date: '2026-12-28', from: 'invitation', videos: [{ id: '1HXTF6BFBgg', s: 14059 }] },
      { n: 2, extra: true, date: '2026-12-14', from: 'invitation', videos: [{ id: 'O7QSFeDBlGI', s: 960 }] },
      { n: 16, date: '2026-12-10', from: 'invitation', videos: [{ id: 'UCCDaMkgklY', s: 15215 }] },
      { n: 15, date: '2026-11-13', from: 'invitation', videos: [{ id: '5U1EQuP528M', s: 22368 }] },
      { n: 14, date: '2026-10-14', from: 'invitation', videos: [{ id: 'Blgd87luen4', s: 10231 }, { id: 'bHI4KTZ_7io', s: 695 }] },
      { n: 13, date: '2026-10-02', from: 'invitation', videos: [{ id: '5TLGrj5xPms', s: 21390 }] },
      { n: 12, date: '2026-09-11', from: 'invitation', videos: [{ id: '_o8edOfkxDk', s: 9363 }] },
      { n: 11, date: '2026-08-31', from: 'invitation', videos: [{ id: '-ZuDNs2zoCw', s: 24783 }] },
      { n: 10, date: '2026-07-23', from: 'invitation', videos: [{ id: 'JJXrM46nUbQ', s: 21950 }] },
      { n: 9, date: '2026-06-30', from: 'invitation', videos: [{ id: 'zpJ9AYDfKY0', s: 15569 }, { id: 'U5yxynvp1pg', s: 25413, part: { mk: 'продолжение', en: 'continuation' } }], note: { mk: 'Продолжението е од 14 јули 2026.', en: 'The continuation is from 14 July 2026.' } },
      { n: 8, date: '2026-05-19', from: 'invitation', videos: [{ id: 'KqbT6Zm01qg', s: 5985 }] },
      { n: 7, date: '2026-04-24', from: 'invitation', videos: [{ id: 'j1iIk5JtUyQ', s: 10893 }, { id: '9C5d3IJpZl8', s: 5482 }] },
      { n: 6, date: '2026-03-13', from: 'invitation', videos: [{ id: '_xIWj0GbQ5o', s: 5419 }] },
      { n: 5, date: '2026-02-19', from: 'invitation', videos: [{ id: 'hpurZ0xxo6A', s: 13074 }] },
      { n: 4, date: '2026-01-29', from: 'invitation', videos: [{ id: 'U_e8y7Je7Lg', s: 3697 }] },
      { n: 3, date: '2025-12-24', from: 'invitation', videos: [{ id: 'tCEM4R5oAOI', s: 1283 }, { id: '_gbBnOCDfb0', s: 9537 }] },
      { n: 1, extra: true, date: '2025-12-12', from: 'invitation', videos: [{ id: 'mOkQvMsLhPE', s: 1168 }] },
      { n: 2, date: '2025-12-09', from: 'invitation', videos: [{ id: '_o2oRp9QXqI' }] },
      { n: 1, date: '2025-11-19', from: 'invitation', videos: [{ id: 'flg1CsT1mEM' }] },
    ] },
  ],
}
