/**
 * Council sessions of Saraj, from the news posts on its site, read again on 29 December 2026. The date is that of the post; most say “today”.
 */
import type { CouncilSessions } from '../../town/types'

export const SESSIONS: CouncilSessions = {
  checked: '2026-12-29',
  recordings: 'none',
  looked: { mk: 'Почетната страница на сајтот: на неа нема линк до видеоканал. Facebook не е проверен.', en: 'The home page of the site: it has no link to a video channel. Facebook was not checked.' },
  about: { mk: 'Датумот е од веста, не од записник. Други седници не најдовме меѓу вестите; ниту една од сегашниот состав, по 2025 година.', en: 'The date is that of the news post, not of minutes. We found no other sessions among the posts, and none of the present council, since 2025.' },
  terms: [
    { name: { mk: 'Советот 2021–2025', en: 'The 2021–2025 council' }, sessions: [
      { n: 30, date: '2024-11-15', from: 'post', href: 'https://saraj.gov.mk/sot-u-mbajt-mbledhja-e-30-te-e-keshillit-komunal/' },
      { n: 21, date: '2023-12-27', from: 'post', href: 'https://saraj.gov.mk/?p=11391' },
      { n: 18, date: '2023-09-20', from: 'post', href: 'https://saraj.gov.mk/sot-u-mbajt-mbledhja-e-18-te-e-keshillit-te-komunes-se-sarajit/' },
      { n: 16, date: '2023-07-26', from: 'post', href: 'https://saraj.gov.mk/sot-u-mbajt-mbledhja-e-16-te-e-keshillit-te-komunes-se-sarajit-2/', note: { mk: 'И веста од 26 јули и онаа од 14 јуни 2023 ја нарекуваат седницата шеснаесетта.', en: 'The posts of 26 July and of 14 June 2023 both call the session the sixteenth.' } },
      { n: 16, date: '2023-06-14', from: 'post', href: 'https://saraj.gov.mk/sot-u-mbajt-mbledhja-e-16-te-e-keshillit-te-komunes-se-sarajit/', note: { mk: 'И веста од 26 јули и онаа од 14 јуни 2023 ја нарекуваат седницата шеснаесетта.', en: 'The posts of 26 July and of 14 June 2023 both call the session the sixteenth.' } },
      { n: 15, date: '2023-04-28', from: 'post', href: 'https://saraj.gov.mk/sot-u-mbajt-mbledhja-e-15-te-e-keshillit-te-komunes-se-sarajit/' },
      { n: 14, date: '2023-03-06', from: 'post', href: 'https://saraj.gov.mk/sot-u-mbajt-mbledhja-e-14-te-e-keshillit-te-komunes-se-sarajit/' },
      { n: 13, date: '2023-01-30', from: 'post', href: 'https://saraj.gov.mk/sot-u-mbajt-mbledhja-e-13-te-e-keshillit-te-komunes-se-sarajit/' },
      { n: 11, date: '2022-12-19', from: 'post', href: 'https://saraj.gov.mk/sot-u-mbajt-mbledhja-e-11-te-e-keshillit-te-komunes-se-sarajit/' },
      { n: 10, date: '2022-10-31', from: 'post', href: 'https://saraj.gov.mk/sot-u-mbajt-mbledhja-e-10-te-e-keshillit-te-komunes-se-sarajit/' },
      { n: 8, date: '2022-07-22', from: 'post', href: 'https://saraj.gov.mk/mbledhja-e-8-te-e-keshillit-te-komunes-se-sarajit/' },
      { name: { mk: 'Конститутивна седница', en: 'Constitutive session' }, date: '2021-11-04', from: 'post', href: 'https://saraj.gov.mk/mbledhja-konstituive-e-keshillit-te-komunes/' },
    ] },
  ],
}
