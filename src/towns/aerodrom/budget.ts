/**
 * Municipality of Aerodrom, budget for 2026 as adopted (balances dated 26 Dec 2025, published as PDFs on the “Budget” page; read on 18 Dec 2026).
 * The tables are in a Latin-letter text layer from an old font (finding 6), so every figure was read from the extracted text and checked by adding up:
 * the five groups of spending add to 2,107,393,000 denars, and the four groups of income add to the same total. The first revision (adopted July 2026)
 * and the proposal for the second (November 2026) are not entered here: they are published as PDFs and Excel files that were not worked into this table.
 * The grouping into plain names is ours. Written by an unattended run on 18 Dec 2026, NOT reviewed.
 */
import type { BudgetArea, T } from '../../town/types'

export const BUDGET_PDF = 'https://aerodrom.gov.mk/wp-content/uploads/2026/03/02-Bilans-Rash_B26-Potst_-26_12_2025.pdf'

export const BUDGET_TOTAL = 2_107_393_000

const n = (mk: string, en: string): T => ({ mk, en })

export const AREAS: BudgetArea[] = [
  { code: 'plati', total: 794_103_000, name: n('Плати и надоместоци', 'Pay and allowances'), plain: n('Платите, придонесите и надоместоците за вработените во општината, училиштата и градинките.', 'Pay, contributions and allowances of staff in the municipality, schools and kindergartens.'),
    items: [
      { code: '401', total: 562_810_000, name: n('Основни плати', 'Basic pay') },
      { code: '402', total: 215_263_000, name: n('Придонеси за социјално осигурување', 'Social insurance contributions') },
      { code: '404', total: 16_030_000, name: n('Надоместоци', 'Allowances') },
    ] },
  { code: 'rezervi', total: 2_300_000, name: n('Резерви', 'Reserves'), plain: n('Пари за непредвидени и разни расходи.', 'Money for unforeseen and various costs.') },
  { code: 'stoki', total: 274_994_000, name: n('Стоки и услуги', 'Goods and services'), plain: n('Струја, греење, материјали, поправки, договорни услуги и привремени вработувања.', 'Electricity, heating, materials, repairs, contracted services and temporary hires.'),
    items: [
      { code: '420', total: 1_107_000, name: n('Патни и дневни расходи', 'Travel') },
      { code: '421', total: 66_970_000, name: n('Комунални услуги, греење, комуникација и транспорт', 'Utilities, heating, communication and transport') },
      { code: '423', total: 72_631_000, name: n('Материјали и ситен инвентар', 'Materials and small stock') },
      { code: '424', total: 73_220_000, name: n('Поправки и тековно одржување', 'Repairs and upkeep') },
      { code: '425', total: 29_554_000, name: n('Договорни услуги', 'Contracted services') },
      { code: '426', total: 14_412_000, name: n('Други тековни расходи', 'Other running costs') },
      { code: '427', total: 17_100_000, name: n('Привремени вработувања', 'Temporary employment') },
    ] },
  { code: 'transferi', total: 144_531_000, name: n('Субвенции и трансфери', 'Subsidies and transfers'), plain: n('Пари за здруженија, спортски клубови и други трансфери.', 'Money for associations, sports clubs and other transfers.'),
    items: [
      { code: '463', total: 15_150_000, name: n('Трансфери до невладини организации', 'Transfers to non-governmental organisations') },
      { code: '464', total: 129_381_000, name: n('Разни трансфери', 'Various transfers') },
    ] },
  { code: 'kapital', total: 891_465_000, name: n('Капитални расходи', 'Capital spending'), plain: n('Градба и реконструкција на улици, училишта, градинки и други објекти, и опрема.', 'Building and rebuilding streets, schools, kindergartens and other facilities, and equipment.'),
    items: [
      { code: '480', total: 12_040_000, name: n('Опрема и машини', 'Equipment and machines') },
      { code: '482', total: 873_157_000, name: n('Други градежни објекти', 'Other construction works') },
      { code: '483', total: 2_770_000, name: n('Мебел', 'Furniture') },
      { code: '485', total: 3_498_000, name: n('Вложувања и нефинансиски средства', 'Investments and non-financial assets') },
    ] },
]

export const INCOME: { total: number; name: T }[] = [
  { total: 509_187_000, name: n('Даноци (имот, доход, такси за услуги)', 'Taxes (property, income, service charges)') },
  { total: 108_426_000, name: n('Неданочни приходи (такси, надоместоци, закупнини)', 'Non-tax income (fees, charges, rents)') },
  { total: 16_834_000, name: n('Капитални приходи (земјиште)', 'Capital income (land)') },
  { total: 1_472_946_000, name: n('Трансфери од други нивоа на власт и донации', 'Transfers from other levels of government and donations') },
]
