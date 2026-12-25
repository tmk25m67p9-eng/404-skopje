import type { StoryFacts } from '../../stories'

/**
 * Gazi Baba's own words for the shared stories (src/stories.ts). Every figure comes from a finding or its severity text.
 * Rules as for severity.ts: describe the consequence for residents, never motive; nothing the sources do not support.
 * Drafted by an unattended run on 18 Dec 2026 from the findings of that day. NOT reviewed by a person.
 */
export const STORY_FACTS: Record<string, StoryFacts> = {
  nowhere: {
    gist: { mk: 'Три линка од менито на насловната водат до страници што не постојат.', en: 'Three links in the home-page menu lead to pages that do not exist.' },
    hook: { big: { mk: '3', en: '3' }, line: { mk: 'линка од менито водат до „404“', en: 'menu links lead to “404”' } },
    why: {
      mk: 'Линковите „Секретар“, една страница „Раководител“ и „Регулатива ОУ и ДГ“ од менито на насловната не се отвораат и покажуваат „404“ (проверено на 18.12.2026; од 80 проверени линка до истиот сајт, 3 не се отвораат).',
      en: 'The links “Secretary”, one “Head” page and “Regulations for schools and kindergartens” in the home-page menu do not open and show “404” (checked on 18 Dec 2026; of 80 links to the same site that were checked, 3 do not open).',
    },
  },
  documents: {
    gist: { mk: 'Повеќето табели на буџетот за 2026 не се пребаруваат на кирилица, а извештаите за барањата за информации се скенирани.', en: 'Most of the 2026 budget’s tables cannot be searched in Cyrillic, and the reports on requests for information are scans.' },
    hook: { big: { mk: '48 / 71', en: '48 / 71' }, line: { mk: 'страници од буџетот за 2026 се со латинични кодови', en: 'pages of the 2026 budget are stored as Latin codes' } },
    why: {
      mk: 'На 48 од 71 страница на буџетот за 2026 текстот е запишан со латинични кодови, а сите четири годишни извештаи за барањата за информации (2022 до 2025) се скенирани без текст што може да се пребара (проверено на 18.12.2026).',
      en: 'On 48 of the 71 pages of the 2026 budget the text is stored as Latin codes, and all four annual reports on requests for information (2022 to 2025) are scans with no text that can be searched (checked on 18 Dec 2026).',
    },
  },
  say: {
    gist: { mk: 'Страницата за записници запира на 18-та седница.', en: 'The minutes page stops at the 18th session.' },
    hook: { big: { mk: '18', en: '18' }, line: { mk: 'е последната седница со записник на страницата', en: 'is the last session with minutes on the page' } },
    why: {
      mk: 'Записниците за мандатот 2025-2029 запираат на 18-та седница, а 19-та седница е во архивата од 3.11.2026 (проверено на 18.12.2026).',
      en: 'The minutes for the 2025-2029 term stop at the 18th session, while the 19th has been in the archive since 3 Nov 2026 (checked on 18 Dec 2026).',
    },
  },
  screenreader: {
    gist: { mk: '39 линкови на насловната немаат име за читач на екран.', en: '39 links on the home page have no name for a screen reader.' },
    hook: { big: { mk: '39', en: '39' }, line: { mk: 'линкови на насловната без име', en: 'home-page links without a name' } },
    why: {
      mk: 'Автоматската проверка (axe-core) на насловната наоѓа 39 линкови без име и осум сериозни или критични нарушувања; во библиотеката на сајтот 4.738 од 4.794 слики немаат опис (проверено на 18.12.2026).',
      en: 'The automatic check (axe-core) of the home page finds 39 links without a name and eight serious or critical violations; in the site’s library 4,738 of 4,794 pictures have no description (checked on 18 Dec 2026).',
    },
  },
  template: {
    gist: { mk: 'Четири празни страници од менито и скриен блок со линкови на секоја страница.', en: 'Four empty pages in the menu and a hidden block of links on every page.' },
    hook: { big: { mk: '4', en: '4' }, line: { mk: 'страници од менито се празни', en: 'menu pages are empty' } },
    why: {
      mk: 'Страниците „Органограм“, „Јавни набавки“ (од секторот за финансиски прашања), „Спорт“ и „Млади/НВО“ покажуваат само долниот дел на сајтот, а на секоја прочитана страница има скриен блок со 19 линкови до непознати сајтови (проверено на 18.12.2026).',
      en: 'The pages “Organogram”, “Public procurement” (under the finance sector), “Sport” and “Youth/NGOs” show only the footer of the site, and every page we read carries a hidden block of 19 links to unknown sites (checked on 18 Dec 2026).',
    },
  },
}
