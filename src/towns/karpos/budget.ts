/**
 * Municipality of Karpoš, budget for 2026 after the third revision (the Council voted it on 6 Nov 2026).
 * Summed by a script from the two Excel tables of that revision on the municipality's Budget page (prihodi.xls and rashodi.xls),
 * all sources together (own budget, self-funded activities, earmarked grants, donations, loans). Income and spending both come to
 * 2,213,758,018 denars, the total printed in Official Gazette 19/2026. The grouping into areas and the plain names are ours.
 */
import type { BudgetArea, T } from '../../town/types'

export const BUDGET_PDF = 'https://karpos.gov.mk/wp-content/uploads/2017/08/Sluzben-glasnik-br-19.pdf'

export const BUDGET_TOTAL = 2_213_758_018

export const AREAS: BudgetArea[] = [
  { code: 'obrazovanie', total: 1_278_661_823, name: { mk: 'Училишта и градинки', en: 'Schools and kindergartens' }, plain: { mk: 'Основните училишта и општинските градинки, и градежните работи во нив.', en: 'The primary schools and the municipal kindergartens, and building work at them.' },
    items: [
      { code: 'N10', total: 573_421_000, name: { mk: 'Основно образование', en: 'Primary schools' } },
      { code: 'V10', total: 276_465_000, name: { mk: 'Детски градинки', en: 'Kindergartens' } },
      { code: 'VA0', total: 260_230_332, name: { mk: 'Градежни проекти во градинките', en: 'Building work at kindergartens' } },
      { code: 'NA0', total: 168_545_491, name: { mk: 'Градежни проекти во основните училишта', en: 'Building work at primary schools' } },
    ] },
  { code: 'uprava', total: 410_517_039, name: { mk: 'Совет, градоначалник и администрација', en: 'Council, mayor and administration' }, plain: { mk: 'Работата на советот, градоначалникот, општинските служби и изборите.', en: 'The work of the council, the mayor, the municipal offices and elections.' },
    items: [
      { code: 'E00', total: 351_296_039, name: { mk: 'Општинска администрација', en: 'Municipal administration' } },
      { code: 'EA0', total: 20_550_000, name: { mk: 'Капитални трошоци на општината', en: 'The municipality’s capital costs' } },
      { code: 'A00', total: 20_150_000, name: { mk: 'Совет на општината', en: 'Municipal council' } },
      { code: 'A10', total: 14_500_000, name: { mk: 'Изборни активности и референдуми', en: 'Elections and referendums' } },
      { code: 'D00', total: 2_506_000, name: { mk: 'Градоначалник', en: 'Mayor' } },
      { code: 'D10', total: 1_515_000, name: { mk: 'Месна самоуправа', en: 'Local communities' } },
    ] },
  { code: 'ulici', total: 241_568_518, name: { mk: 'Улици и патишта', en: 'Streets and roads' }, plain: { mk: 'Нови улици, реконструкции, одржување и сообраќај.', en: 'New streets, rebuilding, upkeep and traffic.' },
    items: [
      { code: 'JD0', total: 228_349_518, name: { mk: 'Изградба и реконструкција на улици и патишта', en: 'Building and rebuilding streets and roads' } },
      { code: 'J60', total: 13_219_000, name: { mk: 'Одржување на улици, патишта и сообраќај', en: 'Upkeep of streets, roads and traffic' } },
    ] },
  { code: 'komunalno', total: 137_450_000, name: { mk: 'Чистота, осветлување и паркови', en: 'Cleaning, lighting and parks' }, plain: { mk: 'Чистење, улично осветлување, паркови, зеленило и урбана опрема.', en: 'Cleaning, street lighting, parks, greenery and street furniture.' },
    items: [
      { code: 'J40', total: 71_700_000, name: { mk: 'Јавна чистота', en: 'Public cleaning' } },
      { code: 'J30', total: 21_500_000, name: { mk: 'Јавно осветлување', en: 'Street lighting' } },
      { code: 'JA0', total: 17_900_000, name: { mk: 'Изградба на јавно осветлување', en: 'Building new street lighting' } },
      { code: 'J00', total: 11_400_000, name: { mk: 'Одржување на урбана опрема', en: 'Upkeep of street furniture' } },
      { code: 'JN0', total: 8_300_000, name: { mk: 'Урбана опрема (капитални расходи)', en: 'Street furniture (capital spending)' } },
      { code: 'J70', total: 4_500_000, name: { mk: 'Одржување на паркови и зеленило', en: 'Upkeep of parks and greenery' } },
      { code: 'JM0', total: 2_000_000, name: { mk: 'Паркови и зеленило (капитални расходи)', en: 'Parks and greenery (capital spending)' } },
      { code: 'J80', total: 150_000, name: { mk: 'Други комунални услуги', en: 'Other communal services' } },
    ] },
  { code: 'zemjiste', total: 82_765_638, name: { mk: 'Градежно земјиште, канализација и урбанизам', en: 'Building land, sewerage and planning' }, plain: { mk: 'Планови, подготовка на земјиштето за градба и канализација.', en: 'Plans, preparing land for building, and sewerage.' },
    items: [
      { code: 'JI0', total: 42_765_638, name: { mk: 'Канализација и инфраструктура', en: 'Sewerage and infrastructure' } },
      { code: 'FA0', total: 32_000_000, name: { mk: 'Уредување на градежно земјиште (капитални трошоци)', en: 'Preparing building land (capital costs)' } },
      { code: 'F20', total: 4_700_000, name: { mk: 'Уредување на градежно земјиште', en: 'Preparing building land' } },
      { code: 'F10', total: 3_300_000, name: { mk: 'Урбанистичко планирање', en: 'Urban planning' } },
    ] },
  { code: 'sredina', total: 35_100_000, name: { mk: 'Животна средина и заштита', en: 'Environment and protection' }, plain: { mk: 'Животна средина, заштита и спасување, енергетска ефикасност.', en: 'The environment, protection and rescue, energy efficiency.' },
    items: [
      { code: 'GD0', total: 19_300_000, name: { mk: 'Проекти за енергетска ефикасност', en: 'Energy efficiency projects' } },
      { code: 'R10', total: 8_050_000, name: { mk: 'Заштита на животната средина и природата', en: 'Environment and nature' } },
      { code: 'Q00', total: 7_750_000, name: { mk: 'Заштита и спасување', en: 'Protection and rescue' } },
    ] },
  { code: 'kultura', total: 17_920_000, name: { mk: 'Спорт и култура', en: 'Sport and culture' }, plain: { mk: 'Спортски и културни програми и објекти.', en: 'Sport and culture programmes and buildings.' },
    items: [
      { code: 'L00', total: 8_270_000, name: { mk: 'Спорт и рекреација', en: 'Sport and recreation' } },
      { code: 'K40', total: 6_000_000, name: { mk: 'Културни манифестации и творештво', en: 'Cultural events and creative work' } },
      { code: 'LA0', total: 3_650_000, name: { mk: 'Спорт и рекреација (капитални трошоци)', en: 'Sport and recreation (capital costs)' } },
    ] },
  { code: 'drugo', total: 9_775_000, name: { mk: 'Локална економија и еднаквост', en: 'Local economy and equality' }, plain: { mk: 'Поддршка на локалната економија и програмата за родова еднаквост.', en: 'Support for the local economy and the gender equality programme.' },
    items: [
      { code: 'G10', total: 8_075_000, name: { mk: 'Поддршка на локалниот економски развој', en: 'Support for the local economy' } },
      { code: 'X10', total: 1_700_000, name: { mk: 'Родова еднаквост', en: 'Gender equality' } },
    ] },
]

export const INCOME: { total: number; name: T }[] = [
  { total: 1_485_411_233, name: { mk: 'Пари од државата и други нивоа на власт', en: 'Money from the state and other levels of government' } },
  { total: 569_500_000, name: { mk: 'Локални даноци и такси (имот, услуги, доход)', en: 'Local taxes and charges (property, services, income)' } },
  { total: 100_621_785, name: { mk: 'Надоместоци, самофинансирање и други неданочни приходи', en: 'Fees, self-funded activities and other non-tax income' } },
  { total: 35_575_000, name: { mk: 'Донации од странство', en: 'Donations from abroad' } },
  { total: 22_650_000, name: { mk: 'Продажба на земјиште и имот', en: 'Sale of land and property' } },
]
