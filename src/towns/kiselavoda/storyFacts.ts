import type { StoryFacts } from '../../stories'

/**
 * Kisela Voda's own words for the shared stories (src/stories.ts). Every figure comes from a finding. Rules as for severity.ts:
 * the consequence for residents, never motive; nothing the sources do not support. Written 20 Dec 2026. NOT reviewed by a person.
 */
export const STORY_FACTS: Record<string, StoryFacts> = {
  nowhere: {
    headline: { mk: 'Не најдовме записници, а дневните редови завршуваат во 2024', en: 'No minutes were found, and the agendas end in 2024' },
    gist: { mk: 'Страницата за дневни редови има шест ставки од мај 2024; страницата за одлуки има една датотека за 2024.', en: 'The agendas page has six items from May 2024; the decisions page has one file for 2024.' },
    hook: { big: { mk: '0', en: '0' }, line: { mk: 'записници од седници на Советот пронајдени на сајтот', en: 'minutes of Council sessions found on the site' } },
    why: {
      mk: 'Записниците и дневните редови се местото каде жителот чита што се рекло и што е одлучено. Новиот совет е конституиран на 6.11.2025; на страницата за дневни редови нема негов дневен ред, а една објава за „16-та седница“ е од 14.10.2026 (проверено на 20.12.2026).',
      en: 'The minutes and agendas are where a resident reads what was said and decided. The new council was constituted on 6 Nov 2025; the agendas page holds none of its agendas, and one post about the “16th session” is dated 14 Oct 2026 (checked on 20 Dec 2026).',
    },
  },
}
