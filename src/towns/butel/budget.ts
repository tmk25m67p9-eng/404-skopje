/**
 * Municipality of Butel, the PROPOSED budget for 2026 (the cover reads “Proposed budget”, dated December 2025; the council session number is blank).
 * Whether an adopted version is published was not checked. The tables are in Latin codes from an old font (finding 13); the figures were read from the
 * converted text of the expenditure balance (page 5 onward) and the general part (Article 1), and checked by adding up:
 * the six groups of spending add to 847,342,000 denars, and the four groups of income add to the same total (income of 830,341,458 in Article 1 plus
 * 17,000,542 carried over from the previous year, which the income balance lists as a transfer). The grouping into plain names is ours.
 * Entered on 20 Dec 2026 from the file saved on 20 Dec 2026. NOT reviewed.
 */
import type { BudgetArea, T } from '../../town/types'

export const BUDGET_PDF = 'https://opstinabutel.gov.mk/wp-content/uploads/2026/01/Budzet2026.pdf'

export const BUDGET_TOTAL = 847_342_000

const n = (mk: string, en: string): T => ({ mk, en })

export const AREAS: BudgetArea[] = [
  { code: 'plati', total: 514_673_000, name: n('Плати и надоместоци', 'Pay and allowances'), plain: n('Платите, придонесите и надоместоците за вработените.', 'Pay, contributions and allowances of staff.'),
    items: [
      { code: '401', total: 359_417_000, name: n('Основни плати', 'Basic pay') },
      { code: '402', total: 139_255_000, name: n('Придонеси за социјално осигурување', 'Social insurance contributions') },
      { code: '404', total: 16_001_000, name: n('Надоместоци', 'Allowances') },
    ] },
  { code: 'rezervi', total: 2_000_000, name: n('Резерви', 'Reserves'), plain: n('Пари за непредвидени и разни расходи.', 'Money for unforeseen and various costs.') },
  { code: 'stoki', total: 160_793_911, name: n('Стоки и услуги', 'Goods and services'), plain: n('Струја, греење, материјали, поправки, договорни услуги и привремени вработувања.', 'Electricity, heating, materials, repairs, contracted services and temporary hires.'),
    items: [
      { code: '420', total: 100_000, name: n('Патни и дневни расходи', 'Travel') },
      { code: '421', total: 57_183_000, name: n('Комунални услуги, греење, комуникација и транспорт', 'Utilities, heating, communication and transport') },
      { code: '423', total: 14_683_411, name: n('Материјали и ситен инвентар', 'Materials and small stock') },
      { code: '424', total: 23_800_500, name: n('Поправки и тековно одржување', 'Repairs and upkeep') },
      { code: '425', total: 35_144_000, name: n('Договорни услуги', 'Contracted services') },
      { code: '426', total: 3_783_000, name: n('Други тековни расходи', 'Other running costs') },
      { code: '427', total: 26_100_000, name: n('Привремени вработувања', 'Temporary employment') },
    ] },
  { code: 'transferi', total: 22_071_000, name: n('Субвенции и трансфери', 'Subsidies and transfers'), plain: n('Пари за јавни претпријатија, здруженија и други трансфери.', 'Money for public enterprises, associations and other transfers.'),
    items: [
      { code: '461', total: 1_600_000, name: n('Субвенции за јавни претпријатија', 'Subsidies for public enterprises') },
      { code: '463', total: 5_950_000, name: n('Трансфери до невладини организации', 'Transfers to non-governmental organisations') },
      { code: '464', total: 14_521_000, name: n('Разни трансфери', 'Various transfers') },
    ] },
  { code: 'socijalno', total: 3_000_000, name: n('Социјални бенефиции', 'Social benefits'), plain: n('Социјални надоместоци и помош.', 'Social allowances and help.') },
  { code: 'kapital', total: 144_804_089, name: n('Капитални расходи', 'Capital spending'), plain: n('Градба и реконструкција на улици и други објекти, и опрема.', 'Building and rebuilding streets and other facilities, and equipment.'),
    items: [
      { code: '480', total: 5_263_500, name: n('Опрема и машини', 'Equipment and machines') },
      { code: '481', total: 10_000_000, name: n('Градежни објекти', 'Buildings') },
      { code: '482', total: 127_571_089, name: n('Други градежни објекти', 'Other construction works') },
      { code: '483', total: 659_500, name: n('Мебел', 'Furniture') },
      { code: '485', total: 110_000, name: n('Вложувања и нефинансиски средства', 'Investments and non-financial assets') },
      { code: '486', total: 1_200_000, name: n('Возила', 'Vehicles') },
    ] },
]

export const INCOME: { total: number; name: T }[] = [
  { total: 184_682_295, name: n('Даноци (доход, имот, такси за услуги)', 'Taxes (income, property, service charges)') },
  { total: 23_990_000, name: n('Неданочни приходи (такси, надоместоци, закупнини)', 'Non-tax income (fees, charges, rents)') },
  { total: 4_250_000, name: n('Капитални приходи (земјиште и правен статус на објекти)', 'Capital income (land and legal status of buildings)') },
  { total: 617_419_163, name: n('Дотации и трансфери од други нивоа на власт', 'Grants and transfers from other levels of government') },
  { total: 17_000_542, name: n('Пренесен вишок од претходната година', 'Surplus carried over from the previous year') },
]
