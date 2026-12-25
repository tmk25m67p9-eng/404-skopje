/**
 * Municipality of Šuto Orizari, budget for 2025 (the file is dated April 2025 on the site; a 2026 budget is listed on the site but was not read here).
 * The tables are in Latin codes from an old font, so the figures were read from the converted text of the revenue and expenditure balances and checked
 * by adding up: the eight groups of spending add to 434,004,949 denars, and the four groups of income add to the same total.
 * The grouping into plain names is ours. Entered on 20 Dec 2026 from the file saved on 20 Dec 2026. NOT reviewed.
 */
import type { BudgetArea, T } from '../../town/types'

export const BUDGET_PDF = 'https://sutoorizari.gov.mk/wp-content/uploads/2025/04/%D0%91%D1%83%D1%9F%D0%B5%D1%82-%D0%BD%D0%B0-%D0%BE%D0%BF%D1%88%D1%82%D0%B8%D0%BD%D0%B0-%D0%A8%D1%83%D1%82%D0%BE-%D0%9E%D1%80%D0%B8%D0%B7%D0%B0%D1%80%D0%B8-2025.pdf'

export const BUDGET_TOTAL = 434_004_949

const n = (mk: string, en: string): T => ({ mk, en })

export const AREAS: BudgetArea[] = [
  { code: 'plati', total: 245_494_823, name: n('Плати и надоместоци', 'Pay and allowances'), plain: n('Платите, придонесите и надоместоците за вработените.', 'Pay, contributions and allowances of staff.'),
    items: [
      { code: '401', total: 167_860_823, name: n('Основни плати', 'Basic pay') },
      { code: '402', total: 66_196_000, name: n('Придонеси за социјално осигурување', 'Social insurance contributions') },
      { code: '404', total: 11_438_000, name: n('Надоместоци', 'Allowances') },
    ] },
  { code: 'rezervi', total: 130_000, name: n('Резерви', 'Reserves'), plain: n('Пари за непредвидени и разни расходи.', 'Money for unforeseen and various costs.') },
  { code: 'stoki', total: 84_763_789, name: n('Стоки и услуги', 'Goods and services'), plain: n('Струја, греење, материјали, поправки, договорни услуги и привремени вработувања.', 'Electricity, heating, materials, repairs, contracted services and temporary hires.'),
    items: [
      { code: '421', total: 23_430_000, name: n('Комунални услуги, греење, комуникација и транспорт', 'Utilities, heating, communication and transport') },
      { code: '423', total: 8_215_000, name: n('Материјали и ситен инвентар', 'Materials and small stock') },
      { code: '424', total: 23_302_294, name: n('Поправки и тековно одржување', 'Repairs and upkeep') },
      { code: '425', total: 12_100_000, name: n('Договорни услуги', 'Contracted services') },
      { code: '426', total: 3_716_495, name: n('Други тековни расходи', 'Other running costs') },
      { code: '427', total: 14_000_000, name: n('Привремени вработувања', 'Temporary employment') },
    ] },
  { code: 'kamati', total: 1_200_000, name: n('Камати', 'Interest'), plain: n('Камата на домашни кредитори.', 'Interest paid to domestic lenders.') },
  { code: 'transferi', total: 7_420_742, name: n('Субвенции и трансфери', 'Subsidies and transfers'), plain: n('Пари за здруженија и други трансфери.', 'Money for associations and other transfers.'),
    items: [
      { code: '463', total: 600_000, name: n('Трансфери до невладини организации', 'Transfers to non-governmental organisations') },
      { code: '464', total: 6_820_742, name: n('Разни трансфери', 'Various transfers') },
    ] },
  { code: 'socijalno', total: 700_000, name: n('Социјални бенефиции', 'Social benefits'), plain: n('Социјални надоместоци и помош.', 'Social allowances and help.') },
  { code: 'kapital', total: 87_095_595, name: n('Капитални расходи', 'Capital spending'), plain: n('Градба и реконструкција на улици и други објекти, опрема и возила.', 'Building and rebuilding streets and other facilities, equipment and vehicles.'),
    items: [
      { code: '480', total: 5_593_000, name: n('Опрема и машини', 'Equipment and machines') },
      { code: '482', total: 80_462_595, name: n('Други градежни објекти', 'Other construction works') },
      { code: '483', total: 300_000, name: n('Мебел', 'Furniture') },
      { code: '485', total: 40_000, name: n('Вложувања и нефинансиски средства', 'Investments and non-financial assets') },
      { code: '486', total: 700_000, name: n('Возила', 'Vehicles') },
    ] },
  { code: 'otplata', total: 7_200_000, name: n('Отплата на главница', 'Loan repayment'), plain: n('Отплата на кредити.', 'Repayment of loans.') },
]

export const INCOME: { total: number; name: T }[] = [
  { total: 44_156_878, name: n('Даноци (доход, имот, такси за услуги)', 'Taxes (income, property, service charges)') },
  { total: 6_947_000, name: n('Неданочни приходи (такси и надоместоци)', 'Non-tax income (fees and charges)') },
  { total: 4_040_000, name: n('Капитални приходи (земјиште и правен статус на објекти)', 'Capital income (land and legal status of buildings)') },
  { total: 378_861_071, name: n('Дотации, трансфери и донации', 'Grants, transfers and donations') },
]
