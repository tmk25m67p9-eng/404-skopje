import type { HomeContent } from '../../town/types'

/** The home page's problem sentence and four examples. Each example is a finding in the register (its page has the source, the date and the proof). */
export const HOME: HomeContent = {
  problem: { mk: 'Законот бара буџетот, одлуките и услугите да бидат јавни и достапни. Карпош објавува многу, но дел од тоа тешко се користи: документи не се пребаруваат, некои линкови не водат никаде, а многу слики немаат опис.', en: 'The law asks for the budget, decisions and services to be public and within reach. Karpoš publishes a lot, but part of it is hard to use: documents cannot be searched, some links lead nowhere and many images have no description.' },
  examples: [
    { n: 2, icon: 'coins-hand', title: { mk: 'Буџетот не се пребарува на кирилица', en: 'The budget cannot be searched in Cyrillic' }, why: { mk: 'Пребарување за „приходи“ во буџетот за 2026 не наоѓа ништо.', en: 'Searching the 2026 budget for the Macedonian word for revenue finds nothing.' } },
    { n: 1, icon: 'file-text', title: { mk: 'Гласниците не се пребаруваат', en: 'The gazettes cannot be searched' }, why: { mk: 'Во 12 од 19 броја од 2026 ниту една страница не се пребарува.', en: 'In 12 of the 19 issues of 2026 not one page can be searched.' } },
    { n: 18, icon: 'chat-left-text', title: { mk: 'Линкот „Пријави проблем“ не одговара', en: 'The “Report a problem” link does not answer' }, why: { mk: 'Не одговори ни на 29.11 ни на 24.12.2026.', en: 'It did not answer on 29 Nov or on 24 Dec 2026.' } },
    { n: 26, icon: 'eye-slash', title: { mk: '26.824 слики без опис', en: '26,824 images with no description' }, why: { mk: 'Меѓу прочитаните датотеки; слепо лице не дознава што е на нив.', en: 'Among the files read; a blind person cannot learn what they show.' } },
  ],
}
