/**
 * Municipality of Čair, budget for 2026, adopted on 25 December 2025. The file is a scan with no text, so the figures were read from the pages by eye
 * (pages 1, 3 and 15 of the Macedonian file) and checked by adding up: the six functions add to 1,604,144,521 denars, which is Article 1’s spending
 * (1,600,144,521) plus the loan repayment (4,000,000), and the income (1,584,871,313) plus deposits (19,273,208). The plain names are ours.
 * Entered 22 December 2026. NOT reviewed.
 */
import type { BudgetArea, T } from '../../town/types'

export const BUDGET_PDF = 'https://cair.gov.mk/wp-content/uploads/2026/04/%D0%91%D0%A3%D0%8F%D0%95%D0%A2-%D0%9D%D0%90-%D0%9E%D0%9F%D0%A8%D0%A2%D0%98%D0%9D%D0%90-%D0%A7%D0%90%D0%98%D0%A0-%D0%97%D0%90-2026-%D0%93%D0%9E%D0%94%D0%98%D0%9D%D0%90.pdf'

export const BUDGET_TOTAL = 1_604_144_521

const n = (mk: string, en: string): T => ({ mk, en })

export const AREAS: BudgetArea[] = [
  { code: '709', total: 952_450_870, name: n('Образование', 'Education'), plain: n('Основните училишта. Најголемиот дел се дотации од државата.', 'The primary schools. Most of it is grants from the state.') },
  { code: '706', total: 230_288_154, name: n('Живеалишта и развој на заедницата', 'Housing and community development'), plain: n('Водоснабдување, улично осветлување и развој на населбите.', 'Water supply, street lighting and neighbourhood development.'),
    items: [
      { code: '7062', total: 11_000_000, name: n('Развој на заедницата', 'Community development') },
      { code: '7063', total: 194_996_568, name: n('Водоснабдување', 'Water supply') },
      { code: '7064', total: 23_891_586, name: n('Осветлување на улици', 'Street lighting') },
      { code: '7066', total: 400_000, name: n('Друго', 'Other') },
    ] },
  { code: '701', total: 221_124_117, name: n('Општи јавни служби', 'General public services'), plain: n('Советот, градоначалникот, администрацијата и финансиите.', 'The council, the mayor, the administration and finance.') },
  { code: '704', total: 160_799_208, name: n('Економски работи', 'Economic affairs'), plain: n('Улици и сообраќај, градежништво.', 'Streets and transport, construction.'),
    items: [
      { code: '7044', total: 14_500_000, name: n('Занаетчиство и градежништво', 'Crafts and construction') },
      { code: '7045', total: 146_299_208, name: n('Транспорт', 'Transport') },
    ] },
  { code: '708', total: 33_482_172, name: n('Рекреација, култура и религија', 'Recreation, culture and religion'), plain: n('Спорт и култура.', 'Sport and culture.'),
    items: [
      { code: '7081', total: 6_440_359, name: n('Спортски и рекреативни услуги', 'Sport and recreation') },
      { code: '7082', total: 27_041_813, name: n('Услуги за култура', 'Culture') },
    ] },
  { code: '705', total: 6_000_000, name: n('Заштита на животната средина', 'Environmental protection'), plain: n('Отпадни води и животна средина.', 'Waste water and the environment.'),
    items: [
      { code: '7052', total: 2_000_000, name: n('Управување со отпадни води', 'Waste water') },
      { code: '7056', total: 4_000_000, name: n('Заштита на животна средина', 'Environment') },
    ] },
]

export const INCOME: { total: number; name: T }[] = [
  { total: 239_540_428, name: n('Даночни приходи', 'Tax income') },
  { total: 48_990_200, name: n('Неданочни приходи', 'Non-tax income') },
  { total: 36_664_028, name: n('Капитални приходи', 'Capital income') },
  { total: 1_259_676_657, name: n('Дотации, трансфери и донации', 'Grants, transfers and donations') },
  { total: 19_273_208, name: n('Депозити (пренесени пари)', 'Deposits (money carried over)') },
]
