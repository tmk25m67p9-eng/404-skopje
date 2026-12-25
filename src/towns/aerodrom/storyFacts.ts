import type { StoryFacts } from '../../stories'

/**
 * Aerodrom's own words for the shared stories (src/stories.ts). Every figure comes from a finding. Rules as for severity.ts:
 * the consequence for residents, never motive; nothing the sources do not support. Written 18 Dec 2026. NOT reviewed by a person.
 */
export const STORY_FACTS: Record<string, StoryFacts> = {
  nowhere: {
    headline: { mk: 'Линкови во листата на информации што водат никаде', en: 'Links in the list of information that lead nowhere' },
    gist: { mk: 'Во листата на информации од јавен карактер притискате на линк, а не се отвора ништо. Така е со 35 од 90 линкови.', en: 'In the list of public information you press a link and nothing opens. That is so for 35 of 90 links.' },
    hook: { big: { mk: '35 од 90', en: '35 of 90' }, line: { mk: 'линкови во листата на информации од јавен карактер водат никаде', en: 'links in the list of public information lead nowhere' } },
    why: {
      mk: 'Листата на информации е местото од каде се бара документ. Кога линкот не отвора ништо, не се знае дали документот постои. Меѓу овие се сите осум плана за јавни набавки што се наведени.',
      en: 'The list of information is where a resident starts to look for a document. When a link opens nothing, there is no way to tell whether the document exists. Among these are all eight procurement plans that are named (checked on 18 Dec 2026).',
    },
  },
  documents: {
    headline: { mk: 'Дел од финансиските документи се скенирани', en: 'Some of the financial documents are scans' },
    gist: { mk: 'Табелите од буџетот за 2026 и првата измена не се пребаруваат на кирилица, а годишните сметки за 2025 и 2024 се скенирани.', en: 'The tables of the 2026 budget and its first revision cannot be searched in Cyrillic, and the 2025 and 2024 annual accounts are scans.' },
    hook: { big: { mk: '0 од 62', en: '0 of 62' }, line: { mk: 'страници од табелите на буџетот за 2026 и првата измена се пребаруваат на кирилица', en: 'pages of the 2026 budget tables and first revision can be searched in Cyrillic' } },
    why: {
      mk: 'Табелите од буџетот за 2026 (27 страници) и посебниот дел на првата измена (35) имаат текст со латинични кодови од стар фонт, годишната сметка за 2025 (четири прочитани датотеки, 79 страници) и онаа за 2024 (189) се скенирани, а ниту една од 20 страници од кварталниот извештај за 2025 не се пребарува. Бројките не може да се пребараат, да се копираат или да ги прочита читач на екран.',
      en: 'The tables of the 2026 budget (27 pages) and the special part of the first revision (35) hold text as Latin codes from an old font, the 2025 annual account (four files read, 79 pages) and the 2024 one (189) are scans, and none of the 20 pages of the 2025 quarterly report can be searched. The figures cannot be searched, copied or read by a screen reader.',
    },
    lever: {
      text: { mk: 'Образложението на буџетот за 2026 (19 страници), годишниот извештај за 2025 (30 од 31) и граѓанскиот буџет за 2026 (22 од 22) се читливи.', en: 'The explanation of the 2026 budget (19 pages), the 2025 annual report (30 of 31) and the 2026 citizens’ budget (22 of 22) are readable.' },
      findings: [2],
    },
  },
}
