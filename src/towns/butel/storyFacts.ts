import type { StoryFacts } from '../../stories'

/**
 * Butel's own words for the shared stories (src/stories.ts). Every figure comes from a finding. Rules as for severity.ts:
 * the consequence for residents, never motive; nothing the sources do not support. Written 18 Dec 2026. NOT reviewed by a person.
 */
export const STORY_FACTS: Record<string, StoryFacts> = {
  nowhere: {
    headline: { mk: 'Линкови кон документи што не се отвораат', en: 'Links to documents that do not open' },
    gist: { mk: 'Од 458 проверени адреси на документи, 33 одговараат „не е пронајдено“.', en: 'Of 458 document addresses checked, 33 answer “not found”.' },
    hook: { big: { mk: '33 од 458', en: '33 of 458' }, line: { mk: 'адреси на документи (записници, дневни редови, гласник) не се отвораат', en: 'document addresses (gazette, minutes, agendas) do not open' } },
    why: {
      mk: 'Записниците, дневните редови и гласниците се местото каде жителот чита што е одлучено. Кога линкот одговара „не е пронајдено“, не се знае дали документот постои. Меѓу овие се 20 записници од седници и комисии и два броја на службениот гласник (проверено на 18.12.2026).',
      en: 'The minutes, agendas and gazettes are where a resident reads what was decided. When a link answers “not found”, there is no way to tell whether the document exists. Among these are 20 minutes of sessions and committees and two issues of the official gazette (checked on 18 Dec 2026).',
    },
  },
  documents: {
    headline: { mk: 'Дел од службениот гласник и од финансиските документи не се пребаруваат', en: 'Part of the official gazette and of the financial documents cannot be searched' },
    gist: { mk: 'Во гласникот за 2026, 505 од 1.025 страници немаат текст; кварталниот извештај е скениран, а Статутот не се пребарува на кирилица.', en: 'In the 2026 gazette, 505 of 1,025 pages have no text; the quarterly report is a scan, and the Statute cannot be searched in Cyrillic.' },
    hook: { big: { mk: '505 од 1.025', en: '505 of 1,025' }, line: { mk: 'страници од службениот гласник за 2026 немаат текст што се пребарува', en: 'pages of the 2026 official gazette have no searchable text' } },
    why: {
      mk: 'Од девет броја на гласникот за 2026, пет имаат голем дел страници без текст (на пример бр. 5: 68 од 76). Кварталниот извештај за првиот квартал од 2026 (7 страници) е скениран, Статутот (38 страници) и Деловникот (32) се со латинични кодови, а годишниот извештај за 2022 се пребарува на кирилица на 48 од 87 страници. Текстот не може да се пребарува, копира или чита со читач на екран.',
      en: 'Of nine issues of the 2026 gazette, five have a large share of pages with no text (for example no. 5: 68 of 76). The report for the first quarter of 2026 (7 pages) is a scan, the Statute (38 pages) and the Rules of Procedure (32) are stored as Latin codes, and the 2022 annual report can be searched in Cyrillic on 48 of 87 pages. The text cannot be searched, copied or read by a screen reader.',
    },
    lever: {
      text: { mk: 'Гласниците бр. 2, 6, 8 и 9 за 2026 се читливи (30 од 30, 20 од 24, 10 од 10 и 77 од 79 страници).', en: 'Gazette nos. 2, 6, 8 and 9 of 2026 are readable (30 of 30, 20 of 24, 10 of 10 and 77 of 79 pages).' },
      findings: [10],
    },
  },
}
