import type { Changes } from '../../town/types'

/**
 * What changed in Centar's findings since publication, for #/centar/za-proektot/promeni and each finding's history.
 * No Centar finding has been marked fixed or disputed; five were extended with one more school. `launched`: the day the site is published (ISO). Until it is set, the pages say “since publication”.
 */
export const CHANGES: Changes = { findings: [], method: [
    { date: '2026-12-25', text: { mk: 'Наодите 90, 92, 94 и 95 се дополнети: кај 90 и 95 известувањето спомнува анекс што порталот не го наведува посебно, кај 92 е додадена причината за втората измена, а кај 94 измената што го менува само рокот.', en: 'Findings 90, 92, 94 and 95 are extended: for 90 and 95 the notice mentions an annex that the portal does not list separately, 92 has the reason for the second amendment, and 94 the amendment that changes only the duration.' }, findings: [90, 92, 94, 95] },
    { date: '2026-12-25', text: { mk: 'Кај 32 наоди е додадено што тие не значат или што не е проверено.', en: '32 findings now say what they do not mean, or what was not checked.' }, findings: [3, 5, 9, 10, 11, 16, 17, 18, 20, 25, 27, 28, 29, 31, 38, 42, 43, 44, 45, 46, 47, 49, 51, 55, 58, 59, 60, 66, 76, 77, 78, 79] },
    { date: '2026-12-24', text: { mk: 'Наод 87 е исправен: измената е само за еден дел од набавката (огласи во весник на македонски јазик), а проценетата вредност е за сите делови заедно. Тоа не пишуваше.', en: 'Finding 87 is corrected: the amendment is for one part of the procurement only (notices in a Macedonian-language newspaper), and the estimated value is for all the parts together. The finding did not say so.' }, findings: [87], wrong: { findings: [87], as: 'corrected', by: 'us' } },
    { date: '2026-12-22', text: { mk: 'Наодите 54, 68, 70, 71 и 72 сега го опфаќаат и ООУ „Св. Кирил и Методиј“, чиј сајт тој ден е прочитан.', en: 'Findings 54, 68, 70, 71 and 72 now also cover the Sv. Kiril i Metodij school, whose site was read that day.' }, findings: [54, 68, 70, 71, 72] },
    { date: '2026-12-03', text: { mk: "За доцнење се смета само она чиј рок е запишан во наведен извор.", en: "Something counts as late only when its deadline is written in a cited source." } },
  ] }
