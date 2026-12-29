/**
 * Council sessions of Šuto Orizari, from the news posts on its site, read again on 29 December 2026; the 7th from the posts of 2 July 2026 used for the council tool.
 */
import type { CouncilSessions } from '../../town/types'

export const SESSIONS: CouncilSessions = {
  checked: '2026-12-29',
  recordings: 'none',
  looked: { mk: 'Почетната страница на сајтот: на неа нема линк до видеоканал. Facebook не е проверен.', en: 'The home page of the site: it has no link to a video channel. Facebook was not checked.' },
  about: { mk: 'Најдовме вести само за три седници на сегашниот состав. За другите не најдовме датум.', en: 'We found posts about only three sessions of the present council. For the others we found no date.' },
  terms: [
    { name: { mk: 'Советот од 2025 година', en: 'The council since 2025' }, sessions: [
      { n: 10, date: '2026-10-22', from: 'invitation', href: 'https://sutoorizari.gov.mk/?p=6443' },
      { n: 7, date: '2026-06-26', from: 'post', href: 'https://sutoorizari.gov.mk/?p=5813' },
      { n: 1, date: '2025-12-25', from: 'post', href: 'https://sutoorizari.gov.mk/?p=5395', note: { mk: 'Веста ја нарекува прва, иако за претседателот на Советот има вест од 1 декември.', en: 'The post calls it the first, although there is a post of 1 December about the council’s new chair.' } },
    ] },
  ],
}
