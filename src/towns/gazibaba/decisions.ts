/**
 * The 18th session of the Council of Gazi Baba, held on 14 October 2026. Agenda numbers, official titles and votes are taken from the session's
 * minutes (searchable PDF on the municipality's site, read 18 Dec 2026); the plain sentences are ours. No private individuals' names are copied.
 * Drafted by an unattended run; NOT reviewed by a person.
 */
import type { Decision } from '../../town/types'

export const MINUTES_18 = 'https://gazibaba.gov.mk/?sdm_process_download=1&download_id=19426'
export const DECISIONS: Decision[] = [
  { n: 1, topic: 'kids', title: 'Предлог - Одлука за формирање на канцеларија за млади во Општина Гази Баба',
    plain: { mk: 'Формирана е канцеларија за млади во општината. Гласање: 25 за.', en: 'A youth office was set up in the municipality. Vote: 25 for.' },
    you: { mk: 'Ако сте млад човек во Гази Баба.', en: 'If you are a young person in Gazi Baba.' } },
  { n: 2, topic: 'other', title: 'Предлог - Одлука за изменување на Одлуката за избор на претседател и членови на комисијата за мандатни прашања, избори и именувања',
    plain: { mk: 'Изменет е составот на комисијата за мандатни прашања, избори и именувања. Гласање: 18 за, 4 против, 3 воздржани.', en: 'The membership of the committee on mandate issues, elections and appointments was changed. Vote: 18 for, 4 against, 3 abstained.' } },
  { n: 3, topic: 'money', title: 'Предлог - Одлука за изменување на Одлуката за избор на претседател и членови на комисијата за финансии и буџет',
    plain: { mk: 'Изменет е составот на комисијата за финансии и буџет. Гласање: 22 за, 3 воздржани.', en: 'The membership of the finance and budget committee was changed. Vote: 22 for, 3 abstained.' } },
  { n: 4, topic: 'other', title: 'Предлог - Одлука за изменување на Одлуката за определување на членови од Советот за учество во склучување на бракови',
    plain: { mk: 'Изменето е кои советници склучуваат бракови во матичната служба и месните канцеларии. Гласање: 22 за, 3 воздржани.', en: 'Which councillors perform marriages in the registry office and the local offices was changed. Vote: 22 for, 3 abstained.' } },
  { n: 5, topic: 'transport', title: 'Предлог - Одлука за воспоставување на меѓуопштинска соработка помеѓу Општина Гази Баба и Град Скопје за сообраќајна сигнализација и смирување на сообраќајот во населбата Автокоманда',
    plain: { mk: 'Воспоставена е соработка со Град Скопје за сообраќајна сигнализација и смирување на сообраќајот во Автокоманда. Гласање: 25 за.', en: 'Cooperation with the City of Skopje was set up for traffic signs and traffic calming in Avtokomanda. Vote: 25 for.' },
    you: { mk: 'Ако живеете во Автокоманда.', en: 'If you live in Avtokomanda.' } },
]
