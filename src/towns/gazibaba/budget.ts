/**
 * Municipality of Gazi Baba, budget for 2026 (adopted by the Council at its 7th session on 24 Dec 2025).
 * Read by a script from the text layer of the budget PDF on business.gazibaba.gov.mk ("Budzet2026_Binder.pdf", 71 pages, whose detail tables are in
 * Latin transliteration): the table "Budžetski rashodi po funkcii na ELS", the column "VKUPNO" (own budget, self-funded activities, grants, donations).
 * The seven functions add up to 2,008,014,256 denars: the expenditure of 2,000,814,256 printed in the decision plus 7,200,000 of repayment of principal.
 * Revenue is 1,932,558,956, with a deficit of 68,255,300 financed from 75,455,300 of inflows. The grouping into areas and the plain names are ours.
 * Drafted by an unattended run on 18 Dec 2026; NOT reviewed by a person.
 */
import type { BudgetArea, T } from '../../town/types'

export const BUDGET_PDF = 'https://business.gazibaba.gov.mk/media/PDF/budzet/2026/01_Budzet2026_Binder.pdf'

export const BUDGET_TOTAL = 2_008_014_256

export const AREAS: BudgetArea[] = [
  { code: 'obrazovanie', total: 1_011_278_699, name: { mk: 'Образование', en: 'Education' }, plain: { mk: 'Основните училишта и градинките, главно со пари од државата.', en: 'The primary schools and kindergartens, mostly with money from the state.' },
    items: [{ code: '7091', total: 1_011_278_699, name: { mk: 'Педагошко и основно образование', en: 'Pre-school and primary education' } }] },
  { code: 'ekonomija', total: 376_417_725, name: { mk: 'Улици, градежно земјиште и економски работи', en: 'Streets, building land and economic affairs' }, plain: { mk: 'Нови улици и патишта, уредување на градежно земјиште и работи за економијата.', en: 'New streets and roads, preparing building land and economic affairs.' },
    items: [
      { code: '7044', total: 239_363_716, name: { mk: 'Градежништво и уредување на градежно земјиште', en: 'Building and preparing building land' } },
      { code: '7045', total: 126_677_338, name: { mk: 'Транспорт (улици и патишта)', en: 'Transport (streets and roads)' } },
      { code: '7041', total: 10_376_671, name: { mk: 'Општи економски работи', en: 'General economic affairs' } },
    ] },
  { code: 'sredina', total: 271_924_355, name: { mk: 'Животна средина', en: 'Environment' }, plain: { mk: 'Отпад, отпадни води и заштита на животната средина.', en: 'Waste, waste water and protection of the environment.' },
    items: [
      { code: '7052', total: 209_195_581, name: { mk: 'Отпадни води', en: 'Waste water' } },
      { code: '7051', total: 46_800_000, name: { mk: 'Управување со отпадот', en: 'Waste management' } },
      { code: '7056', total: 15_928_774, name: { mk: 'Заштита на животната средина', en: 'Environmental protection' } },
    ] },
  { code: 'uprava', total: 217_027_541, name: { mk: 'Совет, градоначалник и администрација', en: 'Council, mayor and administration' }, plain: { mk: 'Работата на советот, градоначалникот, општинските служби и изборите.', en: 'The work of the council, the mayor, the municipal offices and elections.' },
    items: [{ code: '7011', total: 217_027_541, name: { mk: 'Извршни и законодавни органи, финансиски работи', en: 'Executive and legislative bodies, financial affairs' } }] },
  { code: 'zaednica', total: 98_745_936, name: { mk: 'Станбени работи и развој на заедницата', en: 'Housing and community development' }, plain: { mk: 'Улично осветлување и други проекти во населбите.', en: 'Street lighting and other projects in the neighbourhoods.' },
    items: [
      { code: '7066', total: 44_514_440, name: { mk: 'Други станбени работи и развој на заедницата', en: 'Other housing and community development' } },
      { code: '7064', total: 40_300_000, name: { mk: 'Осветлување на улици', en: 'Street lighting' } },
      { code: '7062', total: 13_931_496, name: { mk: 'Развој на заедницата', en: 'Community development' } },
    ] },
  { code: 'kultura', total: 22_020_000, name: { mk: 'Спорт и култура', en: 'Sport and culture' }, plain: { mk: 'Спортски и културни услуги.', en: 'Sport and culture services.' },
    items: [
      { code: '7081', total: 12_000_000, name: { mk: 'Спортски и рекреативни услуги', en: 'Sport and recreation services' } },
      { code: '7082', total: 10_020_000, name: { mk: 'Услуги за култура', en: 'Culture services' } },
    ] },
  { code: 'zastita', total: 10_600_000, name: { mk: 'Цивилна одбрана', en: 'Civil defence' }, plain: { mk: 'Заштита и спасување.', en: 'Protection and rescue.' },
    items: [{ code: '7022', total: 10_600_000, name: { mk: 'Цивилна одбрана', en: 'Civil defence' } }] },
]

/** Revenue 2026, 1,932,558,956 in all, by kind (the decision's first article). */
export const INCOME: { total: number; name: T }[] = [
  { total: 1_282_986_873, name: { mk: 'Пари од државата (дотации и трансфери)', en: 'Money from the state (grants and transfers)' } },
  { total: 367_985_086, name: { mk: 'Даночни приходи', en: 'Tax revenue' } },
  { total: 214_500_000, name: { mk: 'Капитални приходи', en: 'Capital revenue' } },
  { total: 54_490_000, name: { mk: 'Неданочни приходи', en: 'Non-tax revenue' } },
  { total: 12_596_997, name: { mk: 'Донации', en: 'Donations' } },
]
