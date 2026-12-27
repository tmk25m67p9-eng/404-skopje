/**
 * What the council tool adds to decisions.ts: what the list rests on, why votes are or are not shown, and the questions a visitor votes on.
 * Each question asks about an item of decisions.ts, neutrally, without saying how it ended. Accepted on 27 December 2026.
 * whyNot: read on 27 December 2026 in the minutes of the 18th session (pages 17 to 19 and 57 to 71) and in article 41 of the law.
 */
import type { CouncilTool } from '../../town/types'

export const COUNCIL_TOOL: CouncilTool = {
  from: { mk: '18. седница на Советот, почната на 28 септември 2026', en: 'the council’s 18th session, begun on 28 September 2026' },
  ask: [
    { n: 23, q: { mk: 'Дали да се преземат итни мерки за да се запишат децата што не одат на училиште, прво во Злокуќани и Момин Поток?', en: 'Should urgent measures be taken to enrol children who are not in school, starting in Zlokukani and Momin Potok?' } },
    { n: 24, q: { mk: 'Дали општината да воспостави систем за излегување на терен при загадување на воздухот и палење отпад?', en: 'Should the municipality set up a system of on-the-spot response to air pollution and waste burning?' } },
    { n: 8, q: { mk: 'Дали да се измени буџетот на општината за 2026?', en: 'Should the municipality’s 2026 budget be changed?' } },
    { n: 21, q: { mk: 'Дали да се измени одлуката за соработка со Град Скопје за уредување и озеленување на просторот меѓу Вардар и бул. Илинден?', en: 'Should the decision on working with the City of Skopje to landscape the area between the Vardar and Ilinden Boulevard be changed?' } },
    { n: 6, q: { mk: 'Дали да се измени програмата за одбележување на 50-годишнината од општината?', en: 'Should the programme for the municipality’s 50th anniversary be changed?' } },
  ],
  alike: [{ ns: [10, 11, 12, 13, 14, 15, 16, 17, 18, 19], name: { mk: 'Годишни извештаи на 10 основни училишта', en: 'Annual reports of 10 primary schools' } }],
  rule: { label: { mk: 'Закон за локалната самоуправа, член 41 (пречистен текст, мај 2025)', en: 'Law on Local Self-Government, article 41 (consolidated text, May 2025)' }, href: 'https://gazibaba.gov.mk/wp-content/uploads/2025/05/zakon-za-lokalnata-samouprava-konsolidirana-verzija-maj-2025.pdf#page=10' },
  whyNot: {
    23: { present: 22, page: 62, said: [
      { page: 57, t: { mk: 'Предлагачот: има деца што сакаат да одат на училиште, но не одат, бидејќи личната карта на родителот е од друга општина, а семејството живее во Карпош.', en: 'The proposer: there are children who want to go to school but do not, because the parent’s ID card is from another municipality while the family lives in Karpoš.' } },
      { page: 59, t: { mk: 'Директорката на училиштето „Аврам Писевски“: сите што побарале упис се примени според условите на училиштето. За уписот одговара родителот или старателот.', en: 'The principal of the “Avram Pisevski” school: everyone who asked to enrol was admitted, within the school’s conditions. The parent or guardian is responsible for enrolment.' } },
      { page: 60, t: { mk: 'Претседателот на Советот: Советот треба да внимава да не навлезе во надлежностите на други институции.', en: 'The president of the council: the council should take care not to step into the powers of other institutions.' } },
      { page: 61, t: { mk: 'Советници што зборуваа во прилог на предлогот: ако одлуката не е законска, има кој да ја запре. Важно е да се почне.', en: 'Councillors who spoke in favour: if the decision is not lawful, there are others who can stop it. What matters is to start.' } },
    ] },
    24: { present: 20, page: 71, said: [
      { page: 64, t: { mk: 'Предлагачот: инспекторите треба да бидат на терен кога загадувањето е најголемо. Опрема без инспектори не е доволна.', en: 'The proposer: inspectors should be out when pollution is at its highest. Equipment without inspectors is not enough.' } },
      { page: 64, t: { mk: 'Раководителот на инспекцијата: општината има само еден инспектор за животна средина, а дежурства веќе има.', en: 'The head of inspection: the municipality has only one environment inspector, and there are on-call shifts already.' } },
      { page: 67, t: { mk: 'Од истата расправа: голем дел од мерките веќе се спроведуваат, а дежурство од 24 часа во моментов не е можно.', en: 'From the same debate: many of the measures are already being carried out, and a 24-hour service is not possible at the moment.' } },
      { page: 71, t: { mk: 'Советник што го поддржа предлогот: одлуката би била дополнителна помош за службите, а не против нив.', en: 'A councillor who supported it: the decision would be extra support for the services, not something against them.' } },
    ] },
    6: { present: 24, page: 19,
      still: { mk: 'Зошто, не пишува. Но во записникот од 7. седница стои дека се потребни 14 гласа „за“. Тоа е повеќе од половина од сите 27 советници, а не од присутните. За некои прашања, на пример за прописи за културата, законот бара и друго мнозинство; не пишува дали тоа важело овде.', en: 'They do not say why. But the minutes of the 7th session say that 14 votes for are needed. That is more than half of all 27 councillors, not of those present. For some matters, such as regulations on culture, the law asks for another majority as well; the minutes do not say whether that applied here.' },
      stillAt: { label: { mk: 'Записник од 7. седница, стр. 8', en: 'Minutes of the 7th session, p. 8' }, href: 'https://karpos.gov.mk/wp-content/uploads/2017/08/%D0%97%D0%B0%D0%BF%D0%B8%D1%81%D0%BD%D0%B8%D0%BA-7-%D1%81%D0%B5%D0%B4%D0%BD%D0%B8%D1%86%D0%B0-1.pdf#page=8' },
      said: [
        { page: 18, t: { mk: 'Советници: зошто трошокот расте толку многу? Побараа поскромно одбележување.', en: 'Councillors: why does the cost rise so much? They asked for a more modest celebration.' } },
        { page: 18, t: { mk: 'Градоначалникот: 50 години се јубилеј што заслужува поголем акцент, а парите нема да се потрошат целосно.', en: 'The mayor: 50 years is an anniversary that deserves more emphasis, and the money will not all be spent.' } },
      ] },
  },
}
