import type { T } from '../i18n'
import { byBody } from '../town/words'

/**
 * Procurement and spending indicators, the standard ones used by open-contracting and anti-corruption groups.
 * Each is a question to put to public data, never a verdict. Every entry lists the innocent explanations,
 * because a question without them would be an accusation.
 */
export type Indicator = { id: string; name: T; question: T; why: T; innocent: T; evidence: T }

export const INDICATORS: Indicator[] = [
  {
    id: 'single-bidder',
    name: { mk: 'Само еден понудувач', en: 'Single bidder' },
    question: { mk: 'Колку јавни набавки добиле само една понуда?', en: 'How many tenders got only one offer?' },
    why: { mk: 'Без конкуренција цената нема со што да се спореди.', en: 'With no competition there is nothing to compare the price with.' },
    innocent: { mk: 'Специјализирана опрема или услуга што ја нуди само еден добавувач; мал пазар.', en: 'Specialised equipment or services only one supplier offers; a small market.' },
    evidence: { mk: 'Бројот на понуди по набавка, во електронскиот систем за јавни набавки.', en: 'Number of offers per tender, in the e-procurement system.' },
  },
  {
    id: 'direct-award',
    name: { mk: 'Директно доделување', en: 'Direct awards' },
    question: { mk: 'Колкав дел од вредноста е доделен без јавен повик?', en: 'What share of the value was awarded without an open call?' },
    why: { mk: 'Кога нема објава, не можат сите да поднесат понуда.', en: 'Procedures without a public notice reduce everyone’s chance to bid.' },
    innocent: { mk: 'Итни случаи (на пример, по невреме), мали вредности што законот ги дозволува.', en: 'Emergencies (for example after a storm); small values the law allows.' },
    evidence: { mk: 'Вид на постапка и износ, по набавка.', en: 'Type of procedure and amount, per contract.' },
  },
  {
    id: 'splitting',
    name: { mk: 'Делење на набавки', en: 'Contract splitting' },
    question: { mk: 'Има ли повеќе договори со ист добавувач во ист период, а секој со износ малку под прагот за построга постапка?', en: 'Are there several contracts with the same supplier in the same period, each just under the threshold for a stricter procedure?' },
    why: { mk: 'Така може да се избегне построга постапка.', en: 'Splitting can be a way around a stricter procedure.' },
    innocent: { mk: 'Вистински одделни потреби во различно време.', en: 'Genuinely separate needs at different times.' },
    evidence: { mk: 'Датуми, износи и добавувач, по договор.', en: 'Dates, amounts and supplier, per contract.' },
  },
  {
    id: 'repeat-winner',
    name: { mk: 'Ист победник', en: 'Repeat winner' },
    question: { mk: 'Дали еден добавувач добива голем дел од вредноста во една област?', en: 'Does one supplier take a large share of the value in one area?' },
    why: { mk: 'Ако премногу оди кај еден, треба да се види како се пишуваат условите.', en: 'Strong concentration is a cue to look at how the conditions are written.' },
    innocent: { mk: 'Единствен локален добавувач или постојано најдобра цена.', en: 'The only local supplier; the best price again and again.' },
    evidence: { mk: 'Добавувач и вредност по година и област.', en: 'Supplier and value per year and category.' },
  },
  {
    id: 'short-deadline',
    name: { mk: 'Краток рок за понуди', en: 'Short deadline for offers' },
    question: { mk: 'Колку дена имале понудувачите да подготват понуда?', en: 'How many days did bidders have to prepare an offer?' },
    why: { mk: 'Краткиот рок му оди в прилог на оној што однапред знае за набавката.', en: 'A short deadline favours whoever knew about the tender in advance.' },
    innocent: { mk: 'Законски минимум за таа постапка; итност.', en: 'The legal minimum for that procedure; urgency.' },
    evidence: { mk: 'Датум на објава и краен рок.', en: 'Publication date and deadline.' },
  },
  {
    id: 'amendments',
    name: { mk: 'Промени по доделувањето', en: 'Changes after award' },
    question: { mk: 'Дали цената или обемот растат по потпишувањето?', en: 'Do the price or the scope grow after signing?' },
    why: { mk: 'Ако по ниска понуда следат анекси, натпреварот губи смисла.', en: 'A low bid followed by annexes changes what the competition meant.' },
    innocent: { mk: 'Непредвидени работи, на пример скриени проблеми на терен.', en: 'Unforeseen work, such as hidden problems on site.' },
    evidence: { mk: 'Договор и анекси, ако се објавени.', en: 'The contract and its annexes, where published.' },
  },
  {
    id: 'missing-documents',
    name: { mk: 'Недостасуваат документи', en: 'Missing documents' },
    question: { mk: 'Дали договорите, одлуките и евалуациите се објавени и може да се отворат?', en: 'Are contracts, decisions and evaluations published, and can they be opened?' },
    why: { mk: 'Она што не може да се види, не може ни да се провери.', en: 'What can’t be seen can’t be checked.' },
    innocent: { mk: 'Слаби системи и недоволна обука, без никаква намера.', en: 'Weak systems and a lack of training, not intent.' },
    evidence: byBody({ mk: 'Страницата на општината и порталот: што постои, во каков формат.', en: 'The municipality’s page and the portal: what exists, in what format.' }, { mk: 'Страницата на градот и порталот: што постои, во каков формат.', en: 'The City’s page and the portal: what exists, in what format.' }),
  },
  {
    id: 'related-parties',
    name: { mk: 'Поврзани лица', en: 'Related parties' },
    question: { mk: 'Дали сопственик на добавувачот е лице блиско до оние што одлучуваат?', en: 'Is a supplier owned by someone close to the decision?' },
    why: { mk: 'Најсериозниот знак, но и оној што бара највисок степен на докази.', en: 'The most serious signal, and the one needing the highest standard of evidence.' },
    innocent: { mk: 'Совпаѓање на имиња; законски дозволени односи.', en: 'Name coincidences; relationships the law allows.' },
    evidence: { mk: 'Регистар на компании и изјави за имот: само преку правник и само по независна проверка. Регистарот на сопственици не е отворен: податоците се добиваат само по барање и со надомест.', en: 'Company register and asset declarations: only through a lawyer and only after independent verification. The beneficial-ownership register is not open: its data is available only on request and for a fee.' },
  },
]

export const DKSK = 'https://dksk.mk'
