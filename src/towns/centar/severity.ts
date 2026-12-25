import type { Town } from '../../town/types'

/**
 * Why a substantial finding is serious: headline, why it matters, who it hits. Required for every finding rated 1 in register.ts
 * (npm run check:severity). Consequences only, never motive; only what the finding's own source supports. Shown with the findings approved on 1 Dec 2026.
 */
export const SEVERITY: NonNullable<Town['severity']> = {
  1: {
    headline: { mk: 'Буџетите се скенирани што не се пребаруваат', en: 'The budgets are scans that cannot be searched' },
    why: { mk: 'Кој сака да провери колку е планирано за некоја улица, училиште или помош, мора да прелистува десетици скенирани страници. Читач на екран не може да прочита ништо.', en: 'Anyone who wants to check what is planned for a street, a school or a grant has to leaf through dozens of scanned pages. A screen reader can read nothing.' },
    who: { mk: 'Жителите, новинарите, советниците и слепите и слабовидите.', en: 'Residents, journalists, councillors, and blind and low-vision people.' },
  },
  2: {
    headline: { mk: 'Завршната сметка за 2025 не се пребарува', en: 'The 2025 final account cannot be searched' },
    why: { mk: 'Во завршната сметка пишува како навистина се потрошени парите. Износ во неа не може да се најде, да се копира или да го прочита читач на екран.', en: 'The final account says how the money was actually spent. No amount in it can be found, copied or read by a screen reader.' },
    who: { mk: 'Даночните обврзници, новинарите, советниците и слепите и слабовидите.', en: 'Taxpayers, journalists, councillors, and blind and low-vision people.' },
  },
  4: {
    headline: { mk: 'Петтина од страниците во гласниците се скенирани', en: 'A fifth of the gazette pages are scans' },
    why: { mk: 'Службениот гласник е местото каде одлуките стануваат важечки. Измените на буџетот и завршната сметка во него не може да се пребараат, да се копираат или да ги прочита читач на екран.', en: 'The official gazette is where decisions take legal effect. The budget revisions and the final account in it cannot be searched, copied or read by a screen reader.' },
    who: { mk: 'Секој што сака да знае што е одлучено, особено слепите и слабовидите.', en: 'Everyone who wants to know what was decided, blind and low-vision people above all.' },
  },
  15: {
    headline: { mk: 'Не најдовме записници од седниците на Советот', en: 'No minutes of Council sessions were found' },
    why: { mk: 'Без записник или резиме, жителот мора да гледа часови снимка за да дознае што се зборувало, како се гласало и што е одбиено.', en: 'Without minutes or a summary, a resident has to watch hours of video to learn what was said, how the votes went and what was turned down.' },
    who: { mk: 'Жителите и новинарите што ја следат работата на Советот.', en: 'Residents and journalists who follow the Council’s work.' },
  },
  32: {
    headline: { mk: 'Страницата „Пријави корупција“ е празна', en: 'The “Report corruption” page is empty' },
    why: { mk: 'Кој сака да пријави неправилност доаѓа на страницата со тоа име и не наоѓа како, ниту кому надвор од општината може да се обрати.', en: 'Someone who wants to report wrongdoing comes to the page with that name and finds neither how, nor whom outside the municipality to turn to.' },
    who: { mk: 'Жителите и вработените што сакаат да пријават неправилност.', en: 'Residents and staff who want to report wrongdoing.' },
  },
  33: {
    headline: { mk: 'Нема број 112 на насловната', en: 'No number 112 on the home page' },
    why: { mk: 'Кој бара помош при поплава, пожар или невреме, на насловната на општината не наоѓа број за итни случаи.', en: 'Someone looking for help in a flood, fire or storm finds no emergency number on the municipality’s home page.' },
    who: { mk: 'Сите жители, особено тие што не го знаат бројот.', en: 'All residents, above all those who do not know the number.' },
  },
  // second stage, not reviewed
  39: {
    headline: { mk: 'Намалувањето на буџетот нема своја објава', en: 'The budget cut has no announcement of its own' },
    why: { mk: 'Расходите се намалени за околу 252 милиони денари. Жител што ги следи вестите на општината не дознава дека буџетот е сменет, а одлуката е во гласникот како скенирана слика.', en: 'Spending was cut by about 252 million denars. A resident who follows the municipality’s news does not learn that the budget changed, and the decision is in the gazette as a scan.' },
    who: { mk: 'Жителите, новинарите и тие што чекаат проект од буџетот.', en: 'Residents, journalists and people waiting for a project in the budget.' },
  },
  // second stage, not reviewed
  52: {
    headline: { mk: 'Копчето за резервација води никаде', en: 'The booking button leads nowhere' },
    why: { mk: 'Кој ќе го притисне копчето „Резервирај простор“ или линкот „Програми“ на насловната на „Јадро“, стигнува на страница што не постои. Ставката „Резервирај простор“ во менито се отвора.', en: 'Someone who presses the “Reserve a space” button or the “Programmes” link on the Jadro home page lands on a page that does not exist. The “Reserve a space” item in the menu opens.' },
    who: { mk: 'Корисниците на просторот и родителите и учениците на едно училиште.', en: 'People who use the space, and one school’s parents and pupils.' },
  },
  // second stage, not reviewed
  68: {
    headline: { mk: 'Нема 112 на училишните и градинечките насловни', en: 'No 112 on school and kindergarten home pages' },
    why: { mk: 'Родител или ученик што бара помош во пожар, поплава или земјотрес не наоѓа број за итни случаи на насловната.', en: 'A parent or pupil looking for help in a fire, flood or earthquake finds no emergency number on the home page.' },
    who: { mk: 'Учениците, децата во градинките и нивните родители.', en: 'Pupils, kindergarten children and their parents.' },
  },
  // second stage, not reviewed
  70: {
    headline: { mk: 'Кај повеќето не се знае кого да прашате', en: 'Most do not say whom to ask' },
    why: { mk: 'Законот бара службено лице за информации со контакт. Без него родител не знае кому да му поднесе барање.', en: 'The law asks for an information officer with a contact. Without one, a parent does not know whom to send a request to.' },
    who: { mk: 'Родителите, учениците, новинарите и секој што бара информација.', en: 'Parents, pupils, journalists and anyone who asks for information.' },
  },
  // second stage, not reviewed
  71: {
    headline: { mk: 'Нема листа што информации постојат', en: 'No list of what information exists' },
    why: { mk: 'Без листа жителот не знае што може да побара.', en: 'Without a list a resident does not know what can be asked for.' },
    who: { mk: 'Родителите, новинарите и истражувачите.', en: 'Parents, journalists and researchers.' },
  },
  // second stage, not reviewed
  72: {
    headline: { mk: 'Кај 13 тела не се знае како да пријавите неправилност', en: 'At 13 bodies there is no way shown to report wrongdoing' },
    why: { mk: 'Вработен, родител или ученик што сака заштитено да пријави не наоѓа кому.', en: 'A member of staff, parent or pupil who wants to report with protection finds nobody to turn to.' },
    who: { mk: 'Вработените, родителите и учениците.', en: 'Staff, parents and pupils.' },
  },
  // second stage, not reviewed
  73: {
    headline: { mk: 'Училиштата и градинките не покажуваат финансиски план', en: 'Schools and kindergartens show no financial plan' },
    why: { mk: 'Без план не се гледа колку пари се предвидени за училиштето или градинката.', en: 'Without a plan nobody can see how much money is set aside for a school or kindergarten.' },
    who: { mk: 'Родителите, советниците и даночните обврзници.', en: 'Parents, councillors and taxpayers.' },
  },
  // second stage, not reviewed
  81: {
    headline: { mk: 'Две училишта имаат нечитливи завршни сметки', en: 'Two schools’ final accounts cannot be searched' },
    why: { mk: 'Износ во нив не може да се најде, да се копира или да го прочита читач на екран.', en: 'No amount in them can be found, copied or read by a screen reader.' },
    who: { mk: 'Родителите, советниците, новинарите и слепите и слабовидите.', en: 'Parents, councillors, journalists, and blind and low-vision people.' },
  },
  // second stage, not reviewed
  82: {
    headline: { mk: 'Планот на паркинг претпријатието не се пребарува', en: 'The parking company’s plan cannot be searched' },
    why: { mk: 'Жител не може да најде што планира да заработи и потроши претпријатието што го наплаќа паркирањето.', en: 'A resident cannot search what the company that charges for parking plans to earn and spend.' },
    who: { mk: 'Жителите, новинарите, советниците и слепите и слабовидите.', en: 'Residents, journalists, councillors, and blind and low-vision people.' },
  },
  // second stage, not reviewed
  83: {
    headline: { mk: 'Сметката на паркинг претпријатието не се пребарува', en: 'The parking company’s accounts cannot be searched' },
    why: { mk: 'Не може да се пребара како се потрошени парите од паркирањето.', en: 'How the money from parking was spent cannot be searched.' },
    who: { mk: 'Даночните обврзници, новинарите и слепите и слабовидите.', en: 'Taxpayers, journalists, and blind and low-vision people.' },
  },
  99: {
    headline: { mk: "Сликите до вестите имаат опис „1“", en: "The pictures leading to news have the description “1”" },
    why: { mk: "Кој не гледа, на насловната слуша низа линкови „1“ и не знае која вест ќе ја отвори.", en: "Someone who cannot see hears a row of links called “1” on the home page and does not know which post will open." },
    who: { mk: "Слепите и слабовидите жители што користат читач на екран.", en: "Blind and partially sighted residents who use a screen reader." },
  },
}
