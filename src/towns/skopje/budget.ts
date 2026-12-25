/**
 * City of Skopje, budget for 2026 as adopted by the City Council at its 5th session on 25 December 2025 (66 scanned pages, no text layer: finding 1).
 * The figures were read by machine (OCR, kit/ocr.py with sideways pages turned) from the balances of revenue and expenditure, then checked by adding up:
 * the eight groups of spending add to 8,805,472,370 denars, the income groups add to the same total, and the sub-items of each group add to the group.
 * The total is the one of the balance: Article 1 prints spending of 8,633,472,370 plus 172,000,000 for repaying loan principal. The income of 7,636,872,370
 * in Article 1 is completed by 46,000,000 of domestic borrowing and 1,122,600,000 taken from deposits. The three amendments of 2026 (March, 31 August and
 * 5 November) are not entered. The grouping into plain names is ours. Entered on 20 Dec 2026. NOT reviewed.
 */
import type { BudgetArea, T } from '../../town/types'

export const BUDGET_PDF = 'https://skopje.gov.mk/media/11802/budzet-2026-g.pdf'

export const BUDGET_TOTAL = 8_805_472_370

const n = (mk: string, en: string): T => ({ mk, en })

export const AREAS: BudgetArea[] = [
  { code: 'plati', total: 3_038_221_000, name: n('Плати и надоместоци', 'Pay and allowances'), plain: n('Платите, придонесите и надоместоците за вработените.', 'Pay, contributions and allowances of staff.'),
    items: [
      { code: '401', total: 2_072_477_000, name: n('Основни плати', 'Basic pay') },
      { code: '402', total: 875_522_000, name: n('Придонеси за социјално осигурување', 'Social insurance contributions') },
      { code: '404', total: 90_222_000, name: n('Надоместоци', 'Allowances') },
    ] },
  { code: 'rezervi', total: 12_000_000, name: n('Резерви', 'Reserves'), plain: n('Пари за непредвидени и разни расходи.', 'Money for unforeseen and various costs.') },
  { code: 'stoki', total: 2_026_011_500, name: n('Стоки и услуги', 'Goods and services'), plain: n('Струја, греење, материјали, поправки, договорни услуги и привремени вработувања.', 'Electricity, heating, materials, repairs, contracted services and temporary hires.'),
    items: [
      { code: '420', total: 44_071_000, name: n('Патни и дневни расходи', 'Travel') },
      { code: '421', total: 386_324_260, name: n('Комунални услуги, греење, комуникација и транспорт', 'Utilities, heating, communication and transport') },
      { code: '423', total: 210_089_000, name: n('Ситен инвентар, алат и материјали', 'Small stock, tools and materials') },
      { code: '424', total: 598_490_500, name: n('Поправки и тековно одржување', 'Repairs and upkeep') },
      { code: '425', total: 579_361_740, name: n('Договорни услуги', 'Contracted services') },
      { code: '426', total: 183_460_000, name: n('Други тековни расходи', 'Other running costs') },
      { code: '427', total: 24_215_000, name: n('Привремени вработувања', 'Temporary employment') },
    ] },
  { code: 'kamati', total: 10_000_000, name: n('Камати', 'Interest'), plain: n('Камата на домашни кредитори.', 'Interest paid to domestic lenders.') },
  { code: 'transferi', total: 1_558_333_870, name: n('Субвенции и трансфери', 'Subsidies and transfers'), plain: n('Пари за јавните претпријатија на Градот, здруженија и други трансфери.', 'Money for the City’s public enterprises, associations and other transfers.'),
    items: [
      { code: '461', total: 1_177_500_000, name: n('Субвенции за јавни претпријатија', 'Subsidies for public enterprises') },
      { code: '463', total: 56_100_000, name: n('Трансфери до невладини организации', 'Transfers to non-governmental organisations') },
      { code: '464', total: 254_733_870, name: n('Разни трансфери', 'Various transfers') },
      { code: '465', total: 70_000_000, name: n('Исплата по извршни исправи', 'Payments under court enforcement orders') },
    ] },
  { code: 'kapital', total: 1_988_906_000, name: n('Капитални расходи', 'Capital spending'), plain: n('Градба и реконструкција на улици и други објекти, опрема и возила.', 'Building and rebuilding streets and other facilities, equipment and vehicles.'),
    items: [
      { code: '480', total: 354_102_000, name: n('Опрема и машини', 'Equipment and machines') },
      { code: '481', total: 129_840_000, name: n('Градежни објекти', 'Buildings') },
      { code: '482', total: 1_201_800_000, name: n('Други градежни објекти', 'Other construction works') },
      { code: '483', total: 15_518_000, name: n('Мебел', 'Furniture') },
      { code: '485', total: 208_746_000, name: n('Вложувања и нефинансиски средства', 'Investments and non-financial assets') },
      { code: '486', total: 10_700_000, name: n('Возила', 'Vehicles') },
      { code: '489', total: 68_200_000, name: n('Капитални субвенции за претпријатија и организации', 'Capital subsidies for enterprises and organisations') },
    ] },
  { code: 'otplata', total: 172_000_000, name: n('Отплата на главница', 'Loan repayment'), plain: n('Отплата на кредити кај домашни институции.', 'Repayment of loans to domestic institutions.') },
]

export const INCOME: { total: number; name: T }[] = [
  { total: 3_289_862_000, name: n('Даноци (имот, специфични услуги, доход)', 'Taxes (property, specific services, income)') },
  { total: 514_421_000, name: n('Неданочни приходи (такси, надоместоци)', 'Non-tax income (fees and charges)') },
  { total: 166_530_000, name: n('Капитални приходи (земјиште)', 'Capital income (land)') },
  { total: 3_666_059_370, name: n('Дотации, трансфери и донации', 'Grants, transfers and donations') },
  { total: 1_122_600_000, name: n('Средства од депозити (пренесени од претходни години)', 'Money taken from deposits (carried over from earlier years)') },
  { total: 46_000_000, name: n('Домашно задолжување', 'Domestic borrowing') },
]
