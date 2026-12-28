import type { Changes } from '../../town/types'

/**
 * What changed since the findings were first written. Nothing has changed yet: the findings were written and looked at a second time on 18 Dec 2026.
 * Written by an unattended run; NOT approved.
 */
export const CHANGES: Changes = {
  findings: [
  ],
  method: [
    { date: '2026-12-28', text: { mk: "Наод 14 е променет: насловната сега праќа 20 барања до Facebook пред каков било избор (претходно 19).", en: "Finding 14 is changed: the home page now sends 20 requests to Facebook before any choice (19 before)." }, findings: [14] },
    { date: '2026-12-28', text: { mk: "Во библиотеката на сајтот сега 687 од 688 слики имаат празен опис (претходно 672 од 673).", en: "In the site’s library 687 of 688 pictures now have an empty description (before 672 of 673)." }, findings: [7] },
    { date: '2026-12-26', text: { mk: 'Во алатката „Каде оди денарот“ лентите кај приходите се исправени: секоја сега е споредена со најголемиот извор. Износите беа точни.', en: 'In the tool “Where the denar goes” the bars for income are corrected: each is now compared with the largest source. The amounts were right.' } },
    { date: '2026-12-26', text: { mk: 'Наод 23 повеќе не наведува процент: анексот само исправа износ што бил погрешно објавен.', en: 'Finding 23 no longer gives a percentage: the annex only corrects an amount that was published wrongly.' }, findings: [23] },
    { date: '2026-12-25', text: { mk: 'Кај 3 наоди е додадено што тие не значат или што не е проверено.', en: '3 findings now say what they do not mean, or what was not checked.' }, findings: [6, 9, 12] },
    { date: '2026-12-24', text: { mk: 'Наод 27 е исправен: измената е само за еден дел од набавката (изработка на планот), а проценетата вредност е за сите делови заедно. Тоа не пишуваше.', en: 'Finding 27 is corrected: the amendment is for one part of the procurement only (drawing up the plan), and the estimated value is for all the parts together. The finding did not say so.' }, findings: [27], wrong: { findings: [27], as: 'corrected', by: 'us' } },
    { date: '2026-12-24', text: { mk: 'Наод 6 сега кажува и дека порталот еден договор го означува како раскинат.', en: 'Finding 6 now also says that the portal marks one contract as terminated.' }, findings: [6] },
    { date: '2026-12-18', text: { mk: 'Првите 16 наоди се напишани и проверени повторно истиот ден (14 од нив: исти; 1 сменет, 1 непроверен повторно).', en: 'The first 16 findings were written and looked at again the same day (14 of them: same; 1 changed; 1 not re-checked).' } },
  ],
}
