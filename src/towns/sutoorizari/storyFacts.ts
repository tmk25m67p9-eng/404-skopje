import type { StoryFacts } from '../../stories'

/**
 * Šuto Orizari's own words for the shared stories (src/stories.ts). Every figure comes from a finding or its severity text.
 * Rules as for severity.ts: describe the consequence for residents, never motive; nothing the sources do not support.
 * Written 18 Dec 2026 from the findings of that day. NOT reviewed by a person.
 */
export const STORY_FACTS: Record<string, StoryFacts> = {
  documents: {
    headline: { mk: 'Буџетите и завршната сметка не може да се пребараат', en: 'The budgets and the final account cannot be searched' },
    gist: { mk: 'Буџетот за 2026 е скениран, а буџетот и завршната сметка за 2025 не се пребаруваат на кирилица.', en: 'The 2026 budget is a scan, and the 2025 budget and final account cannot be searched in Cyrillic.' },
    hook: { big: { mk: '0 од 72', en: '0 of 72' }, line: { mk: 'страници од буџетот за 2026 имаат текст што се пребарува', en: 'pages of the 2026 budget have text that can be searched' } },
    why: {
      mk: 'Ниту на една од 72-те страници на буџетот за 2026 нема текст. Од 73-те страници на завршната сметка за 2025, 70 се со латинични кодови од стар фонт. Скоро половина од страниците во два прочитани гласника (97 од 208) се слики.',
      en: 'Not one of the 72 pages of the 2026 budget has text. Of the 73 pages of the 2025 final account, 70 are stored as Latin codes from an old font. Nearly half the pages in two gazette issues read (97 of 208) are pictures.',
    },
  },
  template: {
    headline: { mk: 'Страници од шаблонот и празни страници', en: 'Template pages and empty pages' },
    why: {
      mk: 'Тринаесет страници од шаблонот на сајтот се јавно отворени, меѓу нив „Contact us“ со адреса во Лос Анџелес, а англиската насловна е празна, а „Средби со граѓаните“ нема текст (само галерија од слики).',
      en: 'Thirteen pages left from the site’s template are publicly open, among them “Contact us” with a Los Angeles address, the English home page is empty, and “Meetings with citizens” has no text (only a gallery of pictures).',
    },
  },
}
