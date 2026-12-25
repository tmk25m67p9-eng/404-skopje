import type { StoryFacts } from '../../stories'

/**
 * Saraj's own words for the shared stories (src/stories.ts). Every figure comes from a finding or its severity text.
 * Rules as for severity.ts: describe the consequence for residents, never motive; nothing the sources do not support.
 * Written 18 Dec 2026 from the findings of that day. NOT reviewed by a person.
 */
export const STORY_FACTS: Record<string, StoryFacts> = {
  documents: {
    headline: { mk: 'Буџетот и завршната сметка се скенирани, а донесен буџет за 2025 и 2026 не најдовме', en: 'The budget and final account are scans, and we found no adopted budget for 2025 or 2026' },
    gist: { mk: 'Буџетот и завршната сметка за 2024 не се пребаруваат, а понови на списокот нема.', en: 'The 2024 budget and final account can’t be searched, and the list has none newer.' },
    hook: { big: { mk: '0 од 25', en: '0 of 25' }, line: { mk: 'страници од буџетот и завршната сметка за 2024 имаат текст што се пребарува', en: 'pages of the 2024 budget and final account have text that can be searched' } },
    why: {
      mk: 'Ниту на една од 19-те страници на буџетот за 2024 ни од 6-те на завршната сметка за 2024 нема текст што се пребарува. Најновиот службен гласник на сајтот е од февруари 2025, а записници од седниците не најдовме.',
      en: 'Not one of the 19 pages of the 2024 budget or the 6 of the 2024 final account has searchable text. The newest official gazette on the site is from February 2025, and we found no minutes of sessions.',
    },
  },
  emergency: {
    headline: { mk: 'Нема број 112 на насловната', en: 'No number 112 on the home page' },
    gist: { mk: 'Бројот 112 не е пронајден во текстот на насловната на општината.', en: 'The number 112 was not found in the text of the municipality’s home page.' },
    hook: { big: { mk: '0', en: '0' }, line: { mk: 'пати се споменува 112 или предупредување во текстот на насловната', en: 'mentions of 112 or a warning in the home page text' } },
    why: {
      mk: 'Во текстот на насловната на saraj.gov.mk не е пронајден бројот 112, ниту предупредување за итни случаи. Сликите не се читани.',
      en: 'The number 112 and any emergency warning were not found in the text of the home page of saraj.gov.mk. The pictures were not read.',
    },
  },
  template: {
    headline: { mk: 'Празни страници и страници од шаблонот', en: 'Empty pages and theme pages' },
    why: {
      mk: 'Пет објавени страници немаат текст, седум страници од темата на сајтот се јавни, а на дното на секоја страница стои порака од додаток на англиски.',
      en: 'Five published pages have no text, seven pages of the site’s theme are public, and an English plugin message stands at the foot of every page.',
    },
  },
}
