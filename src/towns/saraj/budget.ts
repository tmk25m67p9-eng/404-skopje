/**
 * Municipality of Saraj, the DRAFT budget for 2026 (“Propozim buxheti”, the Albanian file of 6 pages, 34 KB, on the site as buxhet-2026.pdf).
 * No adopted budget for 2026 was found (finding 3), so this is the draft and the page says so. The file is in Albanian, with letters from an old font;
 * the figures were read from its text layer (revenue balance and expenditure balance) and checked by adding up:
 * the seven groups of spending add to 885,481,945 denars (the total the file prints), and the four groups of income add to 890,952,436 (also as printed).
 * The file’s income is 5,470,491 above its spending; the six pages do not say why. A few lines of the expenditure balance are missing from the file’s text
 * (items 427, 462 and 481: 10,070,000, 10,000 and 1,000,000 denars), so those groups list fewer items than their total. The names are translated by us.
 * Entered on 20 Dec 2026 from the file saved on 20 Dec 2026. NOT reviewed.
 */
import type { BudgetArea, T } from '../../town/types'

export const BUDGET_PDF = 'https://saraj.gov.mk/wp-content/uploads/2024/12/buxhet-2026.pdf'

export const BUDGET_TOTAL = 885_481_945

const n = (mk: string, en: string): T => ({ mk, en })

export const AREAS: BudgetArea[] = [
  { code: 'plati', total: 479_608_253, name: n('Плати и надоместоци', 'Pay and allowances'), plain: n('Платите, придонесите и надоместоците за вработените.', 'Pay, contributions and allowances of staff.'),
    items: [
      { code: '401', total: 334_478_295, name: n('Основни плати', 'Basic pay') },
      { code: '402', total: 129_791_958, name: n('Придонеси за социјално осигурување', 'Social insurance contributions') },
      { code: '404', total: 15_338_000, name: n('Надоместоци', 'Allowances') },
    ] },
  { code: 'rezervi', total: 2_300_000, name: n('Резерви', 'Reserves'), plain: n('Пари за непредвидени и разни расходи.', 'Money for unforeseen and various costs.') },
  { code: 'stoki', total: 92_845_428, name: n('Стоки и услуги', 'Goods and services'), plain: n('Струја, греење, материјали, поправки и договорни услуги.', 'Electricity, heating, materials, repairs and contracted services.'),
    items: [
      { code: '420', total: 1_370_000, name: n('Патни и дневни расходи', 'Travel') },
      { code: '421', total: 24_893_000, name: n('Комунални услуги, греење, комуникација и транспорт', 'Utilities, heating, communication and transport') },
      { code: '423', total: 2_210_000, name: n('Материјали и ситен инвентар', 'Materials and small stock') },
      { code: '424', total: 19_322_428, name: n('Поправки и тековно одржување', 'Repairs and upkeep') },
      { code: '425', total: 28_770_000, name: n('Договорни услуги', 'Contracted services') },
      { code: '426', total: 6_210_000, name: n('Други тековни расходи', 'Other running costs') },
    ] },
  { code: 'transferi', total: 81_973_000, name: n('Субвенции и трансфери', 'Subsidies and transfers'), plain: n('Пари за јавни претпријатија, здруженија и други трансфери.', 'Money for public enterprises, associations and other transfers.'),
    items: [
      { code: '461', total: 45_593_000, name: n('Субвенции за јавни претпријатија', 'Subsidies for public enterprises') },
      { code: '463', total: 2_650_000, name: n('Трансфери до невладини организации', 'Transfers to non-governmental organisations') },
      { code: '464', total: 33_720_000, name: n('Разни трансфери', 'Various transfers') },
    ] },
  { code: 'socijalno', total: 1_800_000, name: n('Социјални бенефиции', 'Social benefits'), plain: n('Социјални надоместоци и помош.', 'Social allowances and help.') },
  { code: 'kapital', total: 225_155_264, name: n('Капитални расходи', 'Capital spending'), plain: n('Градба на улици, канализација, водовод и други објекти, и опрема.', 'Building streets, sewers, water supply and other facilities, and equipment.'),
    items: [
      { code: '480', total: 852_825, name: n('Опрема и машини', 'Equipment and machines') },
      { code: '482', total: 222_362_439, name: n('Други градежни објекти', 'Other construction works') },
      { code: '483', total: 940_000, name: n('Мебел', 'Furniture') },
    ] },
  { code: 'otplata', total: 1_800_000, name: n('Отплата на главница', 'Loan repayment'), plain: n('Отплата на долгорочен кредит од Светска банка.', 'Repayment of a long-term World Bank loan.') },
]

export const INCOME: { total: number; name: T }[] = [
  { total: 112_460_000, name: n('Даноци (доход, имот, такси за услуги)', 'Taxes (income, property, service charges)') },
  { total: 12_680_000, name: n('Неданочни приходи (такси и надоместоци)', 'Non-tax income (fees and charges)') },
  { total: 34_735_364, name: n('Капитални приходи (земјиште и концесии)', 'Capital income (land and concessions)') },
  { total: 731_077_072, name: n('Дотации, трансфери и донации', 'Grants, transfers and donations') },
]
