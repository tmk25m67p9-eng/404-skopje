import type { ReactNode } from 'react'
import { useLang, type T } from './i18n'
import { TOWN } from './town'

/**
 * The laws this site cites, and where to read them. Every reference to an article ("чл. 7", "Art. 7") on the site is
 * turned into a link to the exact page of the law text by <Legal>, so a reader can check it and the site stays honest.
 * Each source was opened and read on 23 Nov 2026. If a law is amended, update the URL and the page map here.
 */
export type Law = { id: string; name: T; short: T; names: RegExp; url: string; pages?: Record<number, number>; note: T }

export const LAWS: Law[] = [
  {
    id: 'psd',
    name: { mk: 'Закон за користење на податоците од јавниот сектор', en: 'Law on the Use of Public Sector Data' },
    short: { mk: 'Закон за податоци од јавен сектор', en: 'Public Sector Data Law' },
    names: /Законот за користење на податоците од јавниот сектор|Закон за користење на податоците од јавниот сектор|Law on the Use of Public Sector Data/g,
    url: 'https://portal.mdt.gov.mk/post-body-files/zakoni-mdt-file-zrSW.pdf',
    pages: { 1: 1, 2: 1, 3: 1, 4: 2, 5: 2, 6: 3, 7: 3, 8: 4, 9: 4, 10: 4, 11: 5, 12: 5, 13: 6, 14: 6, 15: 6, 16: 6, 17: 6, 18: 6, 19: 6, 20: 6, 21: 7, 22: 7, 23: 7, 24: 7, 25: 7 },
    note: { mk: 'Пречистен текст, Министерство за дигитална трансформација (7 страници).', en: 'Consolidated text, Ministry of Digital Transformation (7 pages).' },
  },
  {
    id: 'zspi',
    name: { mk: 'Закон за слободен пристап до информации од јавен карактер', en: 'Law on Free Access to Public Information' },
    short: { mk: 'Закон за слободен пристап', en: 'Free Access Law' },
    names: /Законот за слободен пристап до информации од јавен карактер|Закон за слободен пристап до информации од јавен карактер|Law on Free Access to Public Information/g,
    // every place serves the project's saved copy of the same national file (docs/evidence/sources-2026-12-03.md)
    url: './laws/2026-12-03-law-free-access-101-2019.pdf',
    pages: { 1: 1, 2: 1, 3: 1, 4: 2, 5: 2, 6: 2, 7: 3, 8: 3, 9: 4, 10: 4, 11: 5, 12: 5, 13: 5, 14: 6, 15: 6, 16: 6, 17: 7, 18: 7, 19: 7, 20: 7, 21: 8, 22: 8, 23: 8, 24: 8, 25: 9, 26: 9, 27: 9, 28: 9, 29: 10, 30: 10, 31: 10, 32: 11, 33: 11, 34: 12, 35: 13, 36: 13, 37: 13, 38: 14, 39: 14, 40: 14, 41: 15, 42: 15, 43: 15, 44: 15, 45: 15, 46: 15 },
    note: { mk: 'Текст од Службен весник 101/2019, како што го објавува Кабинетот на претседателот; подоцнежни измени не се проверени.', en: 'Text of Official Gazette 101/2019 as published by the President’s office; later amendments not checked.' },
  },
  {
    id: 'zoo',
    name: { mk: 'Закон за основното образование', en: 'Law on Primary Education' },
    short: { mk: 'Закон за основно образование', en: 'Primary Education Law' },
    names: /Законот за основното образование|Закон за основното образование|Закон за основно образование|Law on Primary Education|Primary Education Law/g,
    url: 'https://gazibaba.gov.mk/wp-content/uploads/2025/05/zakon-za-osnovnoto-obrazovanie-konsolidirana-verzija-maj-2025.pdf',
    pages: { 33: 12, 49: 18, 129: 44, 130: 44, 159: 51, 168: 53 },
    note: { mk: 'Службен весник 161/2019, пречистен текст од мај 2025 (измени 229/2020, 3/2025, 74/2025), објавен од Општина Гази Баба. Подоцнежни измени (250/2025, 111/2026) не се проверени.', en: 'Official Gazette 161/2019, consolidated text of May 2025 (amendments 229/2020, 3/2025, 74/2025), hosted by the Municipality of Gazi Baba. Later amendments (250/2025, 111/2026) were not checked.' },
  },
  {
    id: 'zso',
    name: { mk: 'Закон за средното образование', en: 'Law on Secondary Education' },
    short: { mk: 'Закон за средно образование', en: 'Secondary Education Law' },
    names: /Законот за средното образование|Закон за средното образование|Закон за средно образование|Law on Secondary Education|Secondary Education Law/g,
    url: 'https://berovo.gov.mk/wp-content/uploads/2020/12/Zakon-za-sredno-obrazovanie.pdf',
    pages: { 29: 14, 42: 21, 89: 43, 101: 49 },
    note: { mk: 'Службен весник 44/1995, Праксис-пречистен текст од 21.12.2020 (измени до 229/2020), објавен од Општина Берово. Министерскиот конкурс за 2026/27 го наведува истиот закон со измени 78/25, 132/25 и 250/25, кои не се проверени.', en: 'Official Gazette 44/1995, Praksis consolidated text of 21 Dec 2020 (amendments to 229/2020), hosted by the Municipality of Berovo. The Ministry’s 2026/27 enrolment call cites the same law with amendments 78/25, 132/25 and 250/25, which were not checked.' },
  },
  {
    id: 'zu',
    name: { mk: 'Закон за заштита на укажувачи', en: 'Law on the Protection of Whistleblowers' },
    short: { mk: 'Закон за укажувачи', en: 'Whistleblower Law' },
    names: /Законот за заштита на укажувачи|Закон за заштита на укажувачи|Law on the Protection of Whistleblowers|Whistleblower Law/g,
    url: 'https://ffosz.ukim.edu.mk/wp-content/uploads/2022/01/zakon-zastita-ukazuvaci-redakciski-tekst.pdf',
    pages: { 4: 2 },
    note: { mk: 'Редакциски пречистен текст (Службен весник 196/15, 35/18, 257/20), објавен од ФФОЗ. Подоцнежни измени не се проверени.', en: 'Editorial consolidated text (Official Gazette 196/15, 35/18, 257/20), hosted by FFOZ. Later amendments were not checked.' },
  },
  {
    id: 'zzlp',
    name: { mk: 'Закон за заштита на личните податоци', en: 'Law on Personal Data Protection' },
    short: { mk: 'Закон за лични податоци', en: 'Personal Data Law' },
    names: /Законот за заштита на личните податоци|Закон за заштита на личните податоци|Law on Personal Data Protection|Law on the Protection of Personal Data/g,
    url: 'https://gazibaba.gov.mk/wp-content/uploads/2026/08/zakon-za-zashtita-na-licnite-podatoci.pdf',
    pages: { 17: 12 },
    note: { mk: 'Редакциски пречистен текст (Службен весник 42/2020, 294/2021, 101/2025), објавен од Општина Гази Баба. Подоцнежни измени не се проверени.', en: 'Editorial consolidated text (Official Gazette 42/2020, 294/2021, 101/2025), hosted by the Municipality of Gazi Baba. Later amendments were not checked.' },
  },
  {
    id: 'access',
    name: { mk: 'Закон за пристапност на веб-страниците и мобилните апликации на институциите од јавниот сектор', en: 'Law on the Accessibility of Websites and Mobile Applications of Public Sector Institutions' },
    short: { mk: 'Закон за пристапност', en: 'Accessibility law' },
    names: /Законот за пристапност|Закон за пристапност|the accessibility law|Law on the Accessibility of Websites/g,
    url: 'https://portal.mdt.gov.mk/post-body-files/zakoni-mdt-file-YJSL.pdf',
    note: { mk: 'Службен весник 193/2025, на порталот на Министерството за дигитална трансформација. За веб-сајтовите што веќе постоеле важи од 1 јануари 2027.', en: 'Official Gazette 193/2025, on the portal of the Ministry of Digital Transformation. For websites already online it applies from 1 January 2027.' },
  },
  {
    id: 'budget',
    name: { mk: 'Закон за буџетите', en: 'Law on Budgets' },
    short: { mk: 'Закон за буџетите', en: 'Budget Law' },
    names: /Законот за буџетите|Закон за буџетите|Law on Budgets/g,
    url: 'https://portal.mdt.gov.mk/post-body-files/budzet-i-finansiranje-na-els-file-guwl.pdf',
    pages: { 91: 53, 96: 56 },
    note: { mk: 'Редакциски пречистен текст (Службен весник 203/22 и подоцнежни измени) на портал на министерство; се применува од 1.1.2026. Подоцнежни измени не се проверени.', en: 'Editorial consolidated text (Official Gazette 203/22 and later amendments) on a ministry portal; applies from 1 Jan 2026. Later amendments not checked.' },
  },
]

/** The laws, and the open town's own statute where its data names one. */
const allLaws = (): Law[] => (TOWN.statute ? [...LAWS, { id: 'statute', short: { mk: 'Статут', en: 'Statute' }, names: /Статутот на општината|Статут на општината|Статутот|Статут|Statute/g, ...TOWN.statute }] : LAWS)

const ART = /(чл\.|Art\.)\s*(\d+)((?:\(\d+\))*)/g

type Hit = { at: number; end: number; kind: 'law' | 'art'; law: Law; art?: number; label?: string }

/** Find law names and article references in a text and attribute each article to the nearest law named before it (else after it). */
export function legalHits(text: string): Hit[] {
  const laws: Hit[] = []
  const taken: [number, number][] = []
  for (const law of allLaws()) {
    for (const m of text.matchAll(law.names)) {
      const at = m.index ?? 0, end = at + m[0].length
      if (taken.some(([a, b]) => at < b && end > a)) continue
      taken.push([at, end]); laws.push({ at, end, kind: 'law', law })
    }
  }
  laws.sort((a, b) => a.at - b.at)
  const out: Hit[] = [...laws]
  for (const m of text.matchAll(ART)) {
    const at = m.index ?? 0
    const before = [...laws].reverse().find((l) => l.at < at)
    const after = laws.find((l) => l.at > at)
    const law = (before ?? after)?.law
    if (law) out.push({ at, end: at + m[0].length, kind: 'art', law, art: Number(m[2]), label: m[0] })
  }
  return out.sort((a, b) => a.at - b.at)
}

function articleUrl(law: Law, art?: number) {
  const page = art && law.pages?.[art]
  return page ? `${law.url}#page=${page}` : law.url
}

/** Renders a text with every named law and every article reference as a link to the source. Text it cannot attribute stays plain. */
export function Legal({ children }: { children: string }): ReactNode {
  const { lang } = useLang()
  const hits = legalHits(children)
  if (!hits.length) return <>{children}</>
  const parts: ReactNode[] = []
  let i = 0
  hits.forEach((h, k) => {
    if (h.at < i) return
    parts.push(children.slice(i, h.at))
    const page = h.art && h.law.pages?.[h.art]
    const label = children.slice(h.at, h.end)
    const title = `${h.law.name[lang]}${h.art ? `, ${label}` : ''}${page ? ` (${lang === 'mk' ? 'стр.' : 'p.'} ${page})` : ''}. ${h.law.note[lang]}`
    parts.push(<a key={k} className="legal" href={articleUrl(h.law, h.art)} target="_blank" rel="noreferrer" title={title} aria-label={`${label}, ${h.law.name[lang]}${page ? `, ${lang === 'mk' ? 'страница' : 'page'} ${page}` : ''}`}>{label}</a>)
    i = h.end
  })
  parts.push(children.slice(i))
  return <>{parts}</>
}
