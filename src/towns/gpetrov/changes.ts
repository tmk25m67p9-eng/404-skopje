import type { Changes } from '../../town/types'

/**
 * What changed in Gjorče Petrov's findings since publication. One finding (37) was corrected by us; none has been marked fixed or disputed. The findings were written on 18 Dec 2026.
 * `launched`: the day the site is published (ISO). Until it is set, the pages say “since publication” without a date.
 */
export const CHANGES: Changes = { findings: [], method: [
    { date: '2026-12-26', text: { mk: 'На страницата „Договори за сајтовите“ точките и запирките во износите беа заменети (1,770,000 наместо 1.770.000). Износите се исти, сега се напишани правилно.', en: 'On the page “Website contracts” the points and commas in the amounts were swapped (1.770.000 instead of 1,770,000). The amounts are the same and are now written correctly.' } },
    { date: '2026-12-26', text: { mk: 'Наод 35 повеќе не наведува процент: анексот само исправа износ што бил погрешно објавен.', en: 'Finding 35 no longer gives a percentage: the annex only corrects an amount that was published wrongly.' }, findings: [35] },
    { date: '2026-12-25', text: { mk: 'Кај 8 наоди е додадено што тие не значат или што не е проверено.', en: '8 findings now say what they do not mean, or what was not checked.' }, findings: [2, 4, 5, 10, 17, 20, 22, 23] },
    { date: '2026-12-24', text: { mk: 'Наод 37 е исправен: беше припишан на градинката „Росица“, а договорот е на општината и известувањето не именува градинка. Додаден е и новиот рок на договорот.', en: 'Finding 37 is corrected: it was assigned to the “Rosica” kindergarten, but the contract is the municipality’s and the notice names no kindergarten. The contract’s new duration is added.' }, findings: [37], wrong: { findings: [37], as: 'corrected', by: 'us' } },
    { date: '2026-12-23', text: { mk: 'Наод 1 е дополнет: датумот на листата, 3.11.2023, сега е прочитан од скенираната датотека. Порано староста се судеше по датумот на поставување.', en: 'Finding 1 is extended: the date of the list, 3 Nov 2023, has now been read from the scanned file. Before, its age rested on the upload date.' }, findings: [1] },
    { date: '2026-12-03', text: { mk: "За доцнење се смета само она чиј рок е запишан во наведен извор.", en: "Something counts as late only when its deadline is written in a cited source." } },
  ] }
