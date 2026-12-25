/**
 * The 7th session of the Council of Šuto Orizari, held on 26 June 2026. The four decisions are those the municipality’s own news posts of 2 July 2026
 * print in full (each carries the number 08-298 and the date 30.06.2026); the plain sentences are ours. The posts are web pages, not the official gazette:
 * which gazette issue prints them was not established, and the minutes of the session were not found, so no votes or speeches are given.
 * The decision on abandoned vehicles says on its page that the council’s chair adopted it on 26 June; it is listed with the others because the post
 * files it with them. The agenda of the 10th session (22 Oct 2026, posted 21 Oct) lists proposals only, so it is not entered as decisions.
 * No private individuals’ names are copied. Written on 20 Dec 2026, NOT reviewed.
 */
import type { Decision } from '../../town/types'

export const SESSION_POST = 'https://sutoorizari.gov.mk/?p=5813'

export const DECISIONS: Decision[] = [
  { n: 1, topic: 'planning', title: 'Одлука за одобрување и донесување на Детален урбанистички план за Градска четврт С.07 во Општина Шуто Оризари',
    plain: { mk: 'Донесен е деталниот план за четврт С.07: тој утврдува каде може да се градат станбени, деловни и складишни објекти и какви улици и комунални мрежи ќе има.', en: 'The detailed plan for district S.07 was adopted: it sets where housing, business and storage buildings may be built and what streets and utility networks there will be.' },
    you: { mk: 'Ако имате земјиште или живеете во четврт С.07.', en: 'If you own land or live in district S.07.' } },
  { n: 2, topic: 'other', title: 'Одлука за постапување со хаваризирани, нерегистрирани и напуштени возила на јавни површини',
    plain: { mk: 'Возилата оставени долго на улици и паркинзи се евидентираат и означуваат; сопственикот добива писмено известување и рок да го тргне, а потоа општината може да го отстрани преку овластено правно лице.', en: 'Vehicles left for a long time on streets and car parks are recorded and marked; the owner gets a written notice and a deadline to remove it, after which the municipality may have it removed by an authorised company.' },
    you: { mk: 'Ако оставате возило на јавна површина.', en: 'If you leave a vehicle on a public surface.' } },
  { n: 3, topic: 'transport', title: 'Одлука за прифаќање на Иницијативата за воспоставување меѓуопштинска соработка со Град Скопје',
    plain: { mk: 'Советот ја прифати иницијативата Градот Скопје да учествува во проектите, парите и градбата на улици, водовод и канализација; потребна е и согласност од Советот на Град Скопје, па договор.', en: 'The council accepted the initiative for the City of Skopje to take part in the design, funding and building of streets, water supply and sewers; the City Council’s agreement and then a contract are still needed.' },
    you: { mk: 'Ако живеете на улица што треба да се реконструира.', en: 'If you live on a street due for rebuilding.' } },
  { n: 4, topic: 'other', title: 'Одлука за формирање на Општински совет за социјална заштита на Општина Шуто Оризари',
    plain: { mk: 'Формиран е постојан советодавен орган од општината, полицијата, центарот за социјална работа, училиштата, здравството, Агенцијата за вработување, Црвениот крст и здруженија; подготвува социјален план и предлага мерки.', en: 'A permanent advisory body was set up from the municipality, the police, the social work centre, schools, health services, the Employment Agency, the Red Cross and associations; it prepares a social plan and proposes measures.' },
    you: { mk: 'Ако ви треба социјална помош или работите во социјална заштита.', en: 'If you need social help or work in social protection.' } },
]
