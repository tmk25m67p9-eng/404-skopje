import type { Town } from '../../town/types'

/**
 * Why a substantial finding is serious: headline, why it matters, who it hits. Required for every finding the rule rates 1
 * (npm run check:severity). Consequences only, never motive; only what the finding's own source supports.
 * Drafted by an unattended run on 18 Dec 2026, NOT approved.
 */
export const SEVERITY: NonNullable<Town['severity']> = {
  1: {
    headline: { mk: 'Буџетот за 2026 и 2025 е скениран документ', en: 'The 2026 and 2025 budgets are scanned documents' },
    why: { mk: 'Кој сака да провери колку е планирано за некоја улица, училиште или услуга, мора да ги прелистува страниците една по една. Износ не може да се најде со пребарување, да се копира или да го прочита читач на екран.', en: 'Anyone who wants to check how much is planned for a street, a school or a service has to page through one page at a time. An amount cannot be found by search, copied, or read by a screen reader.' },
    who: { mk: 'Жителите, новинарите, советниците и слепите и слабовидните.', en: 'Residents, journalists, councillors, and blind and low-vision people.' },
  },
  2: {
    headline: { mk: 'Годишната сметка за 2025 е скениран документ', en: 'The 2025 annual account is a scanned document' },
    why: { mk: 'Годишната сметка покажува како се потрошени парите. Износ во неа не може да се најде со пребарување, да се копира или да го прочита читач на екран.', en: 'The annual account shows how the money was spent. An amount in it cannot be found by search, copied, or read by a screen reader.' },
    who: { mk: 'Даночните обврзници, новинарите, советниците и слепите и слабовидните.', en: 'Taxpayers, journalists, councillors, and blind and low-vision people.' },
  },
  6: {
    headline: { mk: 'Нема број 112 на насловната', en: 'No number 112 on the home page' },
    why: { mk: 'Кој бара помош при пожар, поплава или невреме, на насловната не наоѓа број 112 ни предупредување. Списокот „Поважни телефони“ има други броеви, но не и 112.', en: 'Someone looking for help in a fire, flood or storm finds no 112 and no warning on the home page. The “Important telephones” list has other numbers, but not 112.' },
    who: { mk: 'Сите жители и гости, особено тие што не ги знаат месните броеви.', en: 'All residents and visitors, above all those who do not know the local numbers.' },
  },
  7: {
    headline: { mk: 'Копчето „Пријави проблем“ на македонски не води никаде', en: 'The Macedonian “Report a problem” button leads nowhere' },
    why: { mk: 'Жител што чита на македонски и го притиска копчето „Пријави проблем“ не стигнува никаде: копчето не отвора ништо, а страницата за пријава не постои. Формуларот на македонски е на друго место и под друго име („Граѓанска иницијатива“ на дното на насловната).', en: 'A resident reading in Macedonian who presses “Report a problem” gets nowhere: the button opens nothing, and the reporting page does not exist. The Macedonian form is elsewhere, under another name (“Civic initiative” at the foot of the home page).' },
    who: { mk: 'Жителите што го користат сајтот на македонски.', en: 'Residents who use the site in Macedonian.' },
  },
  9: {
    headline: { mk: 'Копчето „Младинска картичка“ на насловната дава 404', en: 'The “Youth Card” button on the home page gives 404' },
    why: { mk: 'Младите што ја бараат картичката од насловната завршуваат на страница што не постои.', en: 'Young people who look for the card from the home page end up on a page that does not exist.' },
    who: { mk: 'Младите жители и нивните родители.', en: 'Young residents and their parents.' },
  },
  10: {
    headline: { mk: 'Слики, линкови и копче без име за читачите на екран', en: 'Pictures, links and a button with no name for screen readers' },
    why: { mk: 'Слеп човек што користи читач на екран слуша „линк“ или „слика“ без да знае каде води или што покажува, па не може да ги користи тие делови од насловната.', en: 'A blind person using a screen reader hears “link” or “image” without knowing where it leads or what it shows, and cannot use those parts of the home page.' },
    who: { mk: 'Слепите и слабовидните жители.', en: 'Blind and low-vision residents.' },
  },
  21: {
    headline: { mk: "Не најдовме кој одговара за барања за информации", en: "We did not find who answers information requests" },
    why: { mk: "Кој сака да побара информација од Градот не знае кому да му го испрати барањето.", en: "Someone who wants to request information from the City does not know whom to send the request to." },
    who: { mk: "Жителите и новинарите што бараат информации.", en: "Residents and journalists who ask for information." },
  },
  22: {
    headline: { mk: "Не пишува каде надвор од институцијата се пријавува корупција", en: "The site does not say where outside the institution to report corruption" },
    why: { mk: "Кој пријавува корупција во општината треба да знае и кому надвор од неа може да се обрати.", en: "Someone reporting corruption in the municipality needs to know whom outside it they can turn to." },
    who: { mk: "Вработените и жителите што сакаат да пријават злоупотреба.", en: "Employees and residents who want to report wrongdoing." },
  },
  23: {
    headline: { mk: "Во училишта не е објавено кому да се пријави злоупотреба", en: "Schools do not publish whom to report wrongdoing to" },
    why: { mk: "Вработен или родител што забележал злоупотреба во училиште треба да знае кому безбедно да му каже.", en: "An employee or parent who notices wrongdoing at a school needs to know whom to tell safely." },
    who: { mk: "Вработените во училиштата, учениците и родителите.", en: "School staff, pupils and parents." },
  },
}
