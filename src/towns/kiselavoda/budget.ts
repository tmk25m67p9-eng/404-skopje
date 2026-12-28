/**
 * Municipality of Kisela Voda, the budget for 2026 as it stands after the Council's 15th session of 10 Sep 2026 ("Измена и дополнување на Буџетот", printed in
 * official gazette no. 10 of 2026, pages 34 onward; the "Ребаланс" column). The same budget was adopted on 30 Dec 2025 (1,578,271,060 denars) and changed a
 * first time at the 11th session on 22 May 2026 (file reb20261.pdf, 1,608,399,973 in Article 1); the figures of those two earlier versions are not entered.
 * The digits were taken from the text layer of the gazette file saved on 21 Dec 2026 (the letters are in an old font) and from an OCR reading of the same pages, and
 * checked by adding up: items add to their group in every group; the seven groups add to 1,722,555,384, which is the total the spending balance prints.
 * Article 1 prints total spending as 1,709,615,384: that is the same without the 12,940,000 of loan repayment, which Article 1 lists under financing. The original
 * Article 1 included the repayment; the two versions are not counted the same way in the file itself.
 * Income in Article 1 is 1,552,662,219; with financing of 169,893,165 (domestic borrowing 6,428,741, deposit 163,464,424) it adds to the same 1,722,555,384.
 * The grouping into plain names is ours. Entered on 21 Dec 2026. Compared line by line with the pictures of pages 34, 35 and 37 to 43 on 28 Dec 2026: no difference.
 */
import type { BudgetArea, T } from '../../town/types'

export const BUDGET_PDF = 'https://opstinakiselavoda.gov.mk/wp-content/uploads/2026/12/Sluzben-glasnik-na-Opstina-Kisela-Voda-br.-10-2026.pdf'

export const BUDGET_TOTAL = 1_722_555_384

const n = (mk: string, en: string): T => ({ mk, en })

export const AREAS: BudgetArea[] = [
  { code: 'plati', total: 682_531_905, name: n('Плати и надоместоци', 'Pay and allowances'), plain: n('Платите, придонесите и надоместоците за вработените.', 'Pay, contributions and allowances of staff.'),
    items: [
      { code: '401', total: 479_476_089, name: n('Основни плати', 'Basic pay') },
      { code: '402', total: 185_536_017, name: n('Придонеси за социјално осигурување', 'Social insurance contributions') },
      { code: '404', total: 17_519_799, name: n('Надоместоци', 'Allowances') },
    ] },
  { code: 'rezervi', total: 4_000_000, name: n('Резерви', 'Reserves'), plain: n('Пари за непредвидени и разни расходи.', 'Money for unforeseen and various costs.'),
    items: [
      { code: '412', total: 2_000_000, name: n('Постојана резерва', 'Permanent reserve') },
      { code: '413', total: 2_000_000, name: n('Тековни резерви', 'Current reserves') },
    ] },
  { code: 'stoki', total: 314_402_535, name: n('Стоки и услуги', 'Goods and services'), plain: n('Струја, греење, материјали, поправки, договорни услуги и привремени вработувања.', 'Electricity, heating, materials, repairs, contracted services and temporary staff.'),
    items: [
      { code: '420', total: 4_257_000, name: n('Патни и дневни расходи', 'Travel') },
      { code: '421', total: 82_764_816, name: n('Комунални услуги, греење, комуникација и транспорт', 'Utilities, heating, communication and transport') },
      { code: '423', total: 52_666_555, name: n('Материјали и ситен инвентар', 'Materials and small stock') },
      { code: '424', total: 48_007_405, name: n('Поправки и тековно одржување', 'Repairs and upkeep') },
      { code: '425', total: 37_372_154, name: n('Договорни услуги', 'Contracted services') },
      { code: '426', total: 30_334_605, name: n('Други тековни расходи', 'Other running costs') },
      { code: '427', total: 59_000_000, name: n('Привремени вработувања', 'Temporary employment') },
    ] },
  { code: 'kamati', total: 2_500_000, name: n('Каматни плаќања', 'Interest'), plain: n('Камата на домашни кредити.', 'Interest on domestic loans.'),
    items: [{ code: '452', total: 2_500_000, name: n('Каматни плаќања кон домашни кредитори', 'Interest to domestic creditors') }] },
  { code: 'transferi', total: 60_386_500, name: n('Субвенции и трансфери', 'Subsidies and transfers'), plain: n('Пари за јавни претпријатија, здруженија и други трансфери.', 'Money for public enterprises, associations and other transfers.'),
    items: [
      { code: '461', total: 13_331_000, name: n('Субвенции за јавни претпријатија', 'Subsidies for public enterprises') },
      { code: '463', total: 6_074_000, name: n('Трансфери до невладини организации', 'Transfers to non-governmental organisations') },
      { code: '464', total: 40_081_500, name: n('Разни трансфери', 'Various transfers') },
      { code: '465', total: 900_000, name: n('Исплата по извршни исправи', 'Payments under court enforcement orders') },
    ] },
  { code: 'kapital', total: 645_794_444, name: n('Капитални расходи', 'Capital spending'), plain: n('Градба и реконструкција на улици и други објекти, и опрема.', 'Building and rebuilding streets and other works, and equipment.'),
    items: [
      { code: '480', total: 23_798_695, name: n('Опрема и машини', 'Equipment and machines') },
      { code: '481', total: 50_245_848, name: n('Градежни објекти', 'Buildings') },
      { code: '482', total: 564_377_901, name: n('Други градежни објекти', 'Other construction works') },
      { code: '483', total: 5_152_000, name: n('Мебел', 'Furniture') },
      { code: '485', total: 2_220_000, name: n('Вложувања и нефинансиски средства', 'Investments and non-financial assets') },
    ] },
  { code: 'glavnina', total: 12_940_000, name: n('Отплата на главница', 'Repayment of loans'), plain: n('Враќање на главницата на домашни кредити.', 'Repaying the principal of domestic loans.'),
    items: [{ code: '492', total: 12_940_000, name: n('Отплата на главница кон домашни институции', 'Repayment of principal to domestic institutions') }] },
]

export const INCOME: { total: number; name: T }[] = [
  { total: 407_088_439, name: n('Даночни приходи', 'Tax income') },
  { total: 93_761_600, name: n('Неданочни приходи (такси, надоместоци, закупнини)', 'Non-tax income (fees, charges, rents)') },
  { total: 46_175_000, name: n('Капитални приходи (земјиште, правен статус на објекти)', 'Capital income (land, legal status of buildings)') },
  { total: 611_060_272, name: n('Блок дотации', 'Block grants') },
  { total: 384_389_118, name: n('Трансфери од други нивоа на власт', 'Transfers from other levels of government') },
  { total: 10_187_790, name: n('Донации', 'Donations') },
  { total: 6_428_741, name: n('Домашно задолжување', 'Domestic borrowing') },
  { total: 163_464_424, name: n('Депозит (пренесени средства)', 'Deposit (carried-over funds)') },
]
