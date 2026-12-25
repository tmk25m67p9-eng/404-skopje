/**
 * Municipality of Centar, budget for 2026 after the revision the Council adopted on 13 November 2026 (15th session).
 * The revision is published only as a scan (Official Gazette 13/2026, file pages 58 to 69), so every figure was read from the page
 * pictures on 1 Dec 2026 and checked by adding up: the lines give each programme total in the table, and all lines together give
 * 1,674,375,140 denars (spending 1,631,875,140 plus 42,500,000 repaid on loans). Income and the money brought in from deposits and
 * borrowing give the same total. Lines with nothing planned are left out. The grouping into areas and the plain names are ours.
 * Added in the second stage, NOT yet reviewed.
 */
import type { BudgetArea, T } from '../../town/types'

export const BUDGET_PDF = 'https://www.centar.gov.mk/dokumenti/dokumenti-opstina/sluzben-glasnik'

export const BUDGET_TOTAL = 1_674_375_140

export const AREAS: BudgetArea[] = [
  { code: 'obrazovanie', total: 823_723_140, name: { mk: 'Училишта и градинки', en: 'Schools and kindergartens' }, plain: { mk: 'Основните училишта и општинските градинки, и градежните работи во нив.', en: 'The primary schools and the municipal kindergartens, and building work at them.' },
    items: [
      { code: 'N10', total: 481_180_000, name: { mk: 'Основно образование', en: 'Primary schools' } },
      { code: 'V10', total: 269_352_000, name: { mk: 'Детски градинки', en: 'Kindergartens' } },
      { code: 'NA0', total: 59_196_140, name: { mk: 'Капитални расходи за основните училишта', en: 'Building work and equipment at primary schools' } },
      { code: 'VA0', total: 13_995_000, name: { mk: 'Капитални расходи за детските градинки', en: 'Building work and equipment at kindergartens' } },
    ] },
  { code: 'uprava', total: 326_035_000, name: { mk: 'Совет, градоначалник и администрација', en: 'Council, mayor and administration' }, plain: { mk: 'Работата на советот, градоначалникот и општинските служби.', en: 'The work of the council, the mayor and the municipal departments.' },
    items: [
      { code: 'E00', total: 242_115_000, name: { mk: 'Општинска администрација', en: 'Municipal administration' } },
      { code: 'A00', total: 56_940_000, name: { mk: 'Совет на општината', en: 'Municipal council' } },
      { code: 'D00', total: 16_000_000, name: { mk: 'Градоначалник', en: 'Mayor' } },
      { code: 'EA0', total: 10_480_000, name: { mk: 'Капитални трошоци на општината', en: 'The municipality’s capital costs' } },
      { code: 'EAA', total: 500_000, name: { mk: 'Изградба на нова општинска зграда', en: 'A new municipal building' } },
    ] },
  { code: 'komunalno', total: 159_750_000, name: { mk: 'Чистота, осветлување и паркови', en: 'Cleaning, lighting and parks' }, plain: { mk: 'Чистење, улично осветлување, паркови, зеленило и урбана опрема.', en: 'Cleaning, street lighting, parks, greenery and street furniture.' },
    items: [
      { code: 'J40', total: 53_200_000, name: { mk: 'Јавна чистота', en: 'Public cleaning' } },
      { code: 'J30', total: 36_400_000, name: { mk: 'Јавно осветлување', en: 'Street lighting' } },
      { code: 'JAA', total: 34_100_000, name: { mk: 'Реконструкција и модернизација на јавното осветлување', en: 'Rebuilding and modernising street lighting' } },
      { code: 'JM0', total: 15_700_000, name: { mk: 'Паркови и зеленило (капитални расходи)', en: 'Parks and greenery (capital spending)' } },
      { code: 'JN0', total: 8_050_000, name: { mk: 'Урбана опрема (капитални расходи)', en: 'Street furniture (capital spending)' } },
      { code: 'J70', total: 6_600_000, name: { mk: 'Одржување на паркови и зеленило', en: 'Upkeep of parks and greenery' } },
      { code: 'J00', total: 5_000_000, name: { mk: 'Одржување на урбана опрема', en: 'Upkeep of street furniture' } },
      { code: 'J80', total: 700_000, name: { mk: 'Други комунални услуги', en: 'Other communal services' } },
    ] },
  { code: 'zemjiste', total: 131_757_000, name: { mk: 'Градежно земјиште, инфраструктура и урбанизам', en: 'Building land, infrastructure and planning' }, plain: { mk: 'Планови и подготовка на земјиштето за градба.', en: 'Plans and preparing land for building.' },
    items: [
      { code: 'FA0', total: 90_500_000, name: { mk: 'Уредување на градежно земјиште (капитални трошоци)', en: 'Preparing building land (capital costs)' } },
      { code: 'F10', total: 22_497_000, name: { mk: 'Урбанистичко планирање', en: 'Urban planning' } },
      { code: 'F20', total: 15_760_000, name: { mk: 'Уредување на градежно земјиште', en: 'Preparing building land' } },
      { code: 'FAA', total: 3_000_000, name: { mk: 'Реконструкција и изградба на инфраструктура', en: 'Rebuilding and building infrastructure' } },
    ] },
  { code: 'kultura', total: 107_800_000, name: { mk: 'Спорт и култура', en: 'Sport and culture' }, plain: { mk: 'Спортски и културни програми и објекти.', en: 'Sport and culture programmes and buildings.' },
    items: [
      { code: 'L00', total: 44_000_000, name: { mk: 'Спорт и рекреација', en: 'Sport and recreation' } },
      { code: 'K40', total: 29_100_000, name: { mk: 'Културни манифестации и творештво', en: 'Cultural events and creative work' } },
      { code: 'LAA', total: 23_000_000, name: { mk: 'Реконструкција на спортска сала „Работнички“, втора фаза', en: 'Rebuilding the Rabotnički sports hall, second phase' } },
      { code: 'LA0', total: 11_700_000, name: { mk: 'Спорт и рекреација (капитални трошоци)', en: 'Sport and recreation (capital costs)' } },
    ] },
  { code: 'ulici', total: 95_800_000, name: { mk: 'Улици, патишта и паркирање', en: 'Streets, roads and parking' }, plain: { mk: 'Нови и реконструирани улици, одржување, сообраќај и паркирање.', en: 'New and rebuilt streets, upkeep, traffic and parking.' },
    items: [
      { code: 'JD0', total: 43_500_000, name: { mk: 'Изградба и реконструкција на улици и патишта', en: 'Building and rebuilding streets and roads' } },
      { code: 'J60', total: 25_000_000, name: { mk: 'Одржување на улици, патишта, мостови и сообраќај', en: 'Upkeep of streets, roads, bridges and traffic' } },
      { code: 'J90', total: 10_000_000, name: { mk: 'Одржување на простори за паркирање', en: 'Upkeep of parking areas' } },
      { code: 'JDH', total: 8_000_000, name: { mk: 'Уредување во Градски ѕид блок 1 и Зелено пазарче', en: 'Paving and planting at Gradski Zid block 1 and Zeleno Pazarče' } },
      { code: 'JDD', total: 7_300_000, name: { mk: 'Реконструкција на ул. „Ленинова“', en: 'Rebuilding Leninova street' } },
      { code: 'JDA', total: 1_500_000, name: { mk: 'Реконструкција на ул. „50-та Дивизија“, Клинички блок', en: 'Rebuilding 50-ta Divizija street, Klinički blok' } },
      { code: 'JDM', total: 500_000, name: { mk: 'Реконструкција на улици во Долно Водно', en: 'Rebuilding streets in Dolno Vodno' } },
    ] },
  { code: 'sredina', total: 19_800_000, name: { mk: 'Животна средина и енергија', en: 'Environment and energy' }, plain: { mk: 'Заштита на животната средина и енергетска ефикасност.', en: 'Protecting the environment and energy efficiency.' },
    items: [
      { code: 'R10', total: 10_300_000, name: { mk: 'Заштита на животната средина и природата', en: 'Environment and nature' } },
      { code: 'GD0', total: 9_500_000, name: { mk: 'Проекти за енергетска ефикасност', en: 'Energy efficiency projects' } },
    ] },
  { code: 'drugo', total: 9_710_000, name: { mk: 'Локална економија и еднаквост', en: 'Local economy and equality' }, plain: { mk: 'Поддршка на локалната економија и програмата за родова еднаквост.', en: 'Support for the local economy and the gender equality programme.' },
    items: [
      { code: 'G10', total: 9_360_000, name: { mk: 'Поддршка на локалниот економски развој', en: 'Support for the local economy' } },
      { code: 'X10', total: 350_000, name: { mk: 'Родова еднаквост', en: 'Gender equality' } },
    ] },
]

export const INCOME: { total: number; name: T }[] = [
  { total: 658_361_000, name: { mk: 'Локални даноци и такси (имот, услуги, доход)', en: 'Local taxes and charges (property, services, income)' } },
  { total: 641_440_952, name: { mk: 'Пари од државата и други нивоа на власт', en: 'Money from the state and other levels of government' } },
  { total: 104_100_000, name: { mk: 'Надоместоци, самофинансирање и други неданочни приходи', en: 'Fees, self-funded activities and other non-tax income' } },
  { total: 21_303_628, name: { mk: 'Донации', en: 'Donations' } },
  { total: 20_010_000, name: { mk: 'Продажба на земјиште и имот', en: 'Sale of land and property' } },
]
