/**
 * Municipality of Gjorče Petrov, budget for 2026 as it is on the site (the file is dated 9 Mar 2026; the first and second rebalances in Official Gazette 10/2026 and 13/2026 are NOT included).
 * Read from the budget file's table "Bilans na rashodi po potprogrami" (text layer in Latin letters, 18 Dec 2026): the programme totals for all sources together
 * (own budget 979,850,733; self-funded activities 58,575,000; grants 384,219,224; donations 15,299,726) come to 1,437,944,683, and the 72 programme lines add to the same figure.
 * Income is the total of Article 1: 1,389,825,615; the difference of 48,119,068 is the deposits drawn down (financing). The grouping into areas and the plain names are ours.
 * Drafted by an unattended run; not approved.
 */
import type { BudgetArea, T } from '../../town/types'

export const BUDGET_PDF = 'https://opstinagpetrov.gov.mk/wp-content/uploads/budzeti_godini/budzet_2026.pdf'

export const BUDGET_TOTAL = 1_437_944_683

export const AREAS: BudgetArea[] = [
  { code: 'uprava', total: 195_568_317, name: { mk: 'Совет, градоначалник и администрација', en: 'Council, mayor and administration' }, plain: { mk: 'Работата на советот, градоначалникот и општинските служби, месната самоуправа и изборите.', en: 'The work of the council, the mayor and the municipal offices, local self-government and elections.' },
    items: [
      { code: 'E00', total: 146_547_245, name: { mk: 'Општинска администрација', en: 'Municipal administration' } },
      { code: 'D00', total: 16_273_072, name: { mk: 'Градоначалник', en: 'Mayor' } },
      { code: 'A00', total: 11_089_610, name: { mk: 'Совет на општината', en: 'Municipal council' } },
      { code: 'A10', total: 9_320_000, name: { mk: 'Избори и референдуми', en: 'Elections and referendums' } },
      { code: 'D10', total: 4_400_390, name: { mk: 'Месна самоуправа', en: 'Local communities' } },
      { code: 'EA0', total: 7_938_000, name: { mk: 'Капитални трошоци на општината', en: 'The municipality’s capital costs' } },
    ] },
  { code: 'obrazovanie', total: 442_475_485, name: { mk: 'Основни училишта', en: 'Primary schools' }, plain: { mk: 'Основните училишта и градежните работи во нив.', en: 'The primary schools and building work at them.' },
    items: [
      { code: 'N10', total: 342_572_959, name: { mk: 'Основно образование', en: 'Primary education' } },
      { code: 'NA0', total: 32_443_000, name: { mk: 'Капитални расходи за основно образование', en: 'Capital spending on primary education' } },
      { code: 'NAB', total: 20_775_000, name: { mk: 'Доградба на училиштето „Димитар Беровски“', en: 'Extension of the “Dimitar Berovski” school' } },
      { code: 'NAV', total: 26_049_750, name: { mk: 'Доградба на училиштето „Јоаким Крчовски“', en: 'Extension of the “Joakim Krčovski” school' } },
      { code: 'NAA', total: 20_634_776, name: { mk: 'Изградба и реконструкција на објекти за основно образование', en: 'Building and rebuilding primary-education buildings' } },
    ] },
  { code: 'gradinki', total: 284_202_253, name: { mk: 'Детски градинки', en: 'Kindergartens' }, plain: { mk: 'Општинската градинка и изградба на нови градинки.', en: 'The municipal kindergarten and building new kindergartens.' },
    items: [
      { code: 'V10', total: 153_533_259, name: { mk: 'Детски градинки', en: 'Kindergartens' } },
      { code: 'VAB', total: 65_600_000, name: { mk: 'Изградба на градинка „Дексион“', en: 'Building the “Deksion” kindergarten' } },
      { code: 'VA0', total: 55_268_994, name: { mk: 'Капитални расходи за детски градинки', en: 'Capital spending on kindergartens' } },
      { code: 'VAV', total: 6_000_000, name: { mk: 'Градинка во Ново Село, втора фаза', en: 'Kindergarten in Novo Selo, second stage' } },
      { code: 'VAA', total: 3_800_000, name: { mk: 'Изградба и реконструкција на градинки', en: 'Building and rebuilding kindergartens' } },
    ] },
  { code: 'ulici', total: 233_722_657, name: { mk: 'Улици, патишта и сообраќај', en: 'Streets, roads and traffic' }, plain: { mk: 'Нови улици и реконструкции, одржување на патишта, паркинг и сообраќајна сигнализација.', en: 'New streets and rebuilding, upkeep of roads, parking and traffic signs.' },
    items: [
      { code: 'JDA', total: 42_726_902, name: { mk: 'Изградба и реконструкција на сервисни и станбени улици', en: 'Building and rebuilding service and residential streets' } },
      { code: 'JD*', total: 165_687_372, name: { mk: 'Поединечни улици и локални патишта (JDB до JDZ)', en: 'Individual streets and local roads (JDB to JDZ)' } },
      { code: 'J60', total: 9_651_814, name: { mk: 'Одржување на улици и патишта', en: 'Upkeep of streets and roads' } },
      { code: 'JF0', total: 6_801_569, name: { mk: 'Сообраќајна сигнализација', en: 'Traffic signs' } },
      { code: 'JEA', total: 5_320_000, name: { mk: 'Платформи за паркирање', en: 'Parking platforms' } },
      { code: 'JE0', total: 3_535_000, name: { mk: 'Простор за паркирање', en: 'Parking space' } },
    ] },
  { code: 'komunalno', total: 146_044_762, name: { mk: 'Чистота, осветлување, паркови и урбана опрема', en: 'Cleaning, lighting, parks and street furniture' }, plain: { mk: 'Чистење, улично осветлување, паркови, зеленило и урбана опрема.', en: 'Cleaning, street lighting, parks, greenery and street furniture.' },
    items: [
      { code: 'J40', total: 30_978_025, name: { mk: 'Јавна чистота', en: 'Public cleaning' } },
      { code: 'J30', total: 29_500_000, name: { mk: 'Јавно осветлување', en: 'Street lighting' } },
      { code: 'JA0', total: 27_256_411, name: { mk: 'Изградба на јавно осветлување', en: 'Building new street lighting' } },
      { code: 'JMB', total: 26_403_851, name: { mk: 'Изградба на јавна површина (плоштад)', en: 'A new public space (square)' } },
      { code: 'JMA', total: 7_791_578, name: { mk: 'Зелени површини', en: 'Green areas' } },
      { code: 'J70', total: 6_068_841, name: { mk: 'Одржување на паркови и зеленило', en: 'Upkeep of parks and greenery' } },
      { code: 'JAA', total: 6_215_060, name: { mk: 'Пат до Никиштани, електрика', en: 'Road to Nikištani, electricity' } },
      { code: 'J80', total: 5_330_996, name: { mk: 'Други комунални услуги', en: 'Other communal services' } },
      { code: 'J00', total: 4_000_000, name: { mk: 'Одржување на урбана опрема', en: 'Upkeep of street furniture' } },
      { code: 'JN0', total: 2_500_000, name: { mk: 'Урбана опрема (капитални расходи)', en: 'Street furniture (capital spending)' } },
    ] },
  { code: 'voda', total: 17_983_698, name: { mk: 'Водовод и канализација', en: 'Water and sewerage' }, plain: { mk: 'Водоводна мрежа и фекална канализација во руралниот дел.', en: 'The water network and the sewer in the rural part.' },
    items: [
      { code: 'JIA', total: 13_863_698, name: { mk: 'Фекална канализација со пречистителна станица', en: 'Sewer with a treatment plant' } },
      { code: 'JGA', total: 4_120_000, name: { mk: 'Водоводна мрежа во руралното подрачје', en: 'Water network in the rural area' } },
    ] },
  { code: 'zemjiste', total: 77_027_472, name: { mk: 'Градежно земјиште, планирање и локален развој', en: 'Building land, planning and local development' }, plain: { mk: 'Подготовка на земјиштето, урбанистички планови, рурални подрачја и поддршка на локалната економија.', en: 'Preparing land, urban plans, rural areas and support for the local economy.' },
    items: [
      { code: 'FA0', total: 34_405_715, name: { mk: 'Уредување на градежно земјиште (капитални трошоци)', en: 'Preparing building land (capital costs)' } },
      { code: 'F20', total: 11_600_000, name: { mk: 'Уредување на градежно земјиште', en: 'Preparing building land' } },
      { code: 'FD0', total: 10_510_382, name: { mk: 'Рурални подрачја (капитални трошоци)', en: 'Rural areas (capital costs)' } },
      { code: 'F10', total: 7_807_835, name: { mk: 'Урбанистичко планирање', en: 'Urban planning' } },
      { code: 'F30', total: 6_602_000, name: { mk: 'Уредување на простор во рурални подрачја', en: 'Land use in rural areas' } },
      { code: 'G10', total: 6_101_540, name: { mk: 'Поддршка на локалниот економски развој', en: 'Support for the local economy' } },
    ] },
  { code: 'kultura', total: 31_649_839, name: { mk: 'Спорт и култура', en: 'Sport and culture' }, plain: { mk: 'Спортски и културни програми и објекти.', en: 'Sport and culture programmes and buildings.' },
    items: [
      { code: 'L00', total: 11_253_444, name: { mk: 'Спорт и рекреација', en: 'Sport and recreation' } },
      { code: 'LA0', total: 8_863_395, name: { mk: 'Спорт и рекреација (капитални трошоци)', en: 'Sport and recreation (capital costs)' } },
      { code: 'K20', total: 4_638_000, name: { mk: 'Музичка и сценско-уметничка дејност', en: 'Music and the performing arts' } },
      { code: 'LAA', total: 4_375_000, name: { mk: 'Објекти за спорт и рекреација', en: 'Sport and recreation buildings' } },
      { code: 'KAA', total: 2_520_000, name: { mk: 'Реконструкција на дом на култура', en: 'Rebuilding a culture hall' } },
    ] },
  { code: 'zastita', total: 9_270_200, name: { mk: 'Заштита, животна средина и родова еднаквост', en: 'Protection, environment and gender equality' }, plain: { mk: 'Заштита и спасување, животна средина и родова еднаквост.', en: 'Protection and rescue, the environment and gender equality.' },
    items: [
      { code: 'R10', total: 5_572_000, name: { mk: 'Заштита на животната средина и природата', en: 'Environment and nature' } },
      { code: 'Q00', total: 2_938_200, name: { mk: 'Заштита и спасување', en: 'Protection and rescue' } },
      { code: 'X10', total: 760_000, name: { mk: 'Родова еднаквост', en: 'Gender equality' } },
    ] },
]

export const INCOME: { total: number; name: T }[] = [
  { total: 545_173_536, name: { mk: 'Даночни приходи (имот, доход, услуги)', en: 'Tax income (property, income, services)' } },
  { total: 384_219_224, name: { mk: 'Дотации од државата', en: 'Grants from the state' } },
  { total: 358_098_129, name: { mk: 'Трансфери од други нивоа на власт', en: 'Transfers from other levels of government' } },
  { total: 69_915_000, name: { mk: 'Неданочни приходи (надоместоци, такси)', en: 'Non-tax income (fees, charges)' } },
  { total: 17_120_000, name: { mk: 'Капитални приходи (продажба на имот)', en: 'Capital income (sale of property)' } },
  { total: 15_299_726, name: { mk: 'Донации', en: 'Donations' } },
]
