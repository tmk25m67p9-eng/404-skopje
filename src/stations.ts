import type { T } from './i18n'
import type { TopicId } from './taxonomy'
import { byBody } from './town/words'

/** `topic` says which topic hub the prototype belongs to: the prototype is the "how it could work" answer to that topic's findings. */
export type Station = { n: number; slug: string; title: T; question: T; topic: TopicId }

export const STATIONS: Station[] = [
  { n: 1, slug: 'popravi', topic: 'services', title: { mk: 'Пријавете проблем', en: 'Report a problem' },
    question: { mk: 'Што ако секоја дупка на патот имаше јавен број и рок?', en: 'What if every pothole had a public ticket and a deadline?' } },
  { n: 2, slug: 'hartija', topic: 'services', title: { mk: 'Барања преку интернет', en: 'Applications online' },
    question: byBody({ mk: 'Што ако за едно барање до општината беа доволни пет минути, а не пет одења на шалтер?', en: 'What if a request to the municipality took five minutes, not five visits?' }, { mk: 'Што ако барањето до градот траеше пет минути, а не пет посети?', en: 'What if a request to the City took five minutes, not five visits?' }) },
  { n: 3, slug: 'budzet', topic: 'money', title: { mk: 'Каде оди денарот', en: 'Where the denar goes' },
    question: { mk: 'Што ако буџетот можеше да го разбере секој, а не само сметководител?', en: 'What if anyone could read the budget, not just an accountant?' } },
  { n: 4, slug: 'sovet', topic: 'decisions', title: { mk: 'Што одлучи Советот', en: 'What the council decided' },
    question: { mk: 'Што ако секоја одлука имаше една реченица на разбирлив јазик?', en: 'What if every decision came with one sentence in plain language?' } },
  { n: 5, slug: 'prashaj', topic: 'rights', title: byBody({ mk: 'Прашајте ја општината', en: 'Ask the municipality' }, { mk: 'Прашајте го градот', en: 'Ask the City' }),
    question: { mk: 'Што ако секое барање до општината имаше готово писмо и јасен рок?', en: 'What if every request to the municipality came with a ready letter and a clear deadline?' } },
  { n: 6, slug: 'vesti', topic: 'environment', title: { mk: 'Вести на кои можете да им верувате', en: 'News you can trust' },
    question: byBody({ mk: 'Што ако важното од општината стигнуваше до вас пред гласината?', en: 'What if the municipality’s important news reached you before the rumour did?' }, { mk: 'Што ако важното од градот стигнуваше до вас пред гласината?', en: 'What if the City’s important news reached you before the rumour did?' }) },
  { n: 7, slug: 'izvestaj', topic: 'websites', title: { mk: 'Извештај за сајтовите', en: 'Report card for the official sites' },
    question: byBody({ mk: 'Што ако сајтовите на општината работеа за сите, и за слепите?', en: 'What if the municipality’s sites worked for everyone, blind residents included?' }, { mk: 'Што ако страниците на градот работеа за секого, и за слепите?', en: 'What if the City’s sites worked for everyone, blind residents included?' }) },
]

export function stationBySlug(slug: string) {
  return STATIONS.find((s) => s.slug === slug)
}
