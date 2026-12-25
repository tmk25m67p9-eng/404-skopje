import type { Town } from '../../town/types'

/**
 * Why a substantial finding is serious: headline, why it matters, who it hits. Required for every finding rated 1 in register.ts
 * (npm run check:severity). Four Šuto Orizari findings are rated substantial by the written rule on 18 Dec 2026 (1, 2, 3, 7).
 * The texts are drafted by an unattended run and are NOT approved. Consequences only, never motive;
 * only what the finding's own source supports.
 */
export const SEVERITY: NonNullable<Town['severity']> = {
  1: {
    headline: { mk: 'Буџетите за 2026 и 2025 не може да се пребараат', en: 'The 2026 and 2025 budgets cannot be searched' },
    why: { mk: 'Кој сака да види колку е планирано за некоја улица, училиште или помош, не може да го најде зборот: буџетот за 2026 е скениран без текст, а оној за 2025 е запишан со латинични кодови од стар фонт. Пребарување со кирилица не наоѓа ништо, а читач на екран чита бесмислица или нема што да чита.', en: 'Anyone who wants to see how much is planned for a street, a school or a grant cannot find the word: the 2026 budget is a scan with no text, and the 2025 budget is stored as Latin codes from an old font. A Cyrillic search finds nothing, and a screen reader reads nonsense or has nothing to read.' },
    who: { mk: 'Жителите, новинарите, советниците и слепите и слабовидите.', en: 'Residents, journalists, councillors, and blind and low-vision people.' },
  },
  2: {
    headline: { mk: 'Завршната сметка за 2025 не се пребарува на кирилица', en: 'The 2025 final account cannot be searched in Cyrillic' },
    why: { mk: 'Завршната сметка покажува што е потрошено од планираното. Бидејќи текстот е запишан со латинични кодови од стар фонт, пребарување со кирилица не наоѓа ништо и читач на екран чита бесмислица, па споредба на планот со потрошеното не може да се направи без препишување.', en: 'The final account shows what was spent against what was planned. Because the text is stored as Latin codes from an old font, a Cyrillic search finds nothing and a screen reader reads nonsense, so planned and spent cannot be compared without retyping.' },
    who: { mk: 'Жителите, новинарите, советниците и слепите и слабовидите.', en: 'Residents, journalists, councillors, and blind and low-vision people.' },
  },
  3: {
    headline: { mk: 'Скоро половина од страниците во два гласника се слики', en: 'Nearly half the pages of two gazette issues are pictures' },
    why: { mk: 'Службениот гласник е местото каде што одлуките стануваат важечки. Кога 97 од 208 страници во две изданија се слики без текст, одлуката не може да се пребара по збор или број и не ја чита читач на екран.', en: 'The official gazette is where decisions take effect. When 97 of 208 pages in two issues are pictures with no text, a decision cannot be searched by word or number and a screen reader cannot read it.' },
    who: { mk: 'Жителите, правниците, новинарите и слепите и слабовидите.', en: 'Residents, lawyers, journalists, and blind and low-vision people.' },
  },
  7: {
    headline: { mk: 'Слики без опис; календарот и шемата се само слики', en: 'Pictures without a description; the calendar and the chart are only pictures' },
    why: { mk: 'Читач на екран не може да каже што има на слика без опис. Календарот на културни настани и организациската шема на општината постојат само како слики, а 9 линкови на насловната немаат име, па слепите и слабовидите не можат да ги користат.', en: 'A screen reader cannot say what is in a picture with no description. The calendar of cultural events and the municipality’s organisation chart exist only as pictures, and 9 links on the home page have no name, so blind and low-vision people cannot use them.' },
    who: { mk: 'Слепите и слабовидите и кој било што ги користи читачите на екран.', en: 'Blind and low-vision people and anyone who uses a screen reader.' },
  },
  31: {
    headline: { mk: "Советниците немаат објавена службена е-пошта", en: "Councillors have no published official e-mail" },
    why: { mk: "Советниците ги застапуваат жителите. Без службена адреса, жителот нема каде да им пише.", en: "Councillors represent residents. Without an official address, a resident has nowhere to write to them." },
    who: { mk: "Жителите што сакаат да му пишат на советник.", en: "Residents who want to write to a councillor." },
  },
  32: {
    headline: { mk: "Не пишува каде надвор од институцијата се пријавува корупција", en: "The site does not say where outside the institution to report corruption" },
    why: { mk: "Кој пријавува корупција во општината треба да знае и кому надвор од неа може да се обрати.", en: "Someone reporting corruption in the municipality needs to know whom outside it they can turn to." },
    who: { mk: "Вработените и жителите што сакаат да пријават злоупотреба.", en: "Employees and residents who want to report wrongdoing." },
  },
  33: {
    headline: { mk: "Нема список на информации од јавен карактер", en: "There is no list of public information" },
    why: { mk: "Без список, жителот не знае што може да побара.", en: "Without a list, a resident does not know what can be asked for." },
    who: { mk: "Жителите и новинарите што бараат информации.", en: "Residents and journalists who ask for information." },
  },
  34: {
    headline: { mk: "Во училишта не е објавено кому да се пријави злоупотреба", en: "Schools do not publish whom to report wrongdoing to" },
    why: { mk: "Вработен или родител што забележал злоупотреба во училиште треба да знае кому безбедно да му каже.", en: "An employee or parent who notices wrongdoing at a school needs to know whom to tell safely." },
    who: { mk: "Вработените во училиштата, учениците и родителите.", en: "School staff, pupils and parents." },
  },
  36: {
    headline: { mk: "Проблем не може да се пријави преку сајтот", en: "A problem cannot be reported through the site" },
    why: { mk: "За дупка, отпад или скршена светилка жителот мора сам да погоди кому да му се јави.", en: "For a pothole, waste or a broken light a resident has to guess whom to call." },
    who: { mk: "Жителите на Шуто Оризари.", en: "People who live in Šuto Orizari." },
  },
  38: {
    headline: { mk: "Ребалансот на буџетот не е објавен како вест", en: "The budget revision was not announced as news" },
    why: { mk: "Измената менува за што се трошат парите во годината. Кој чита само вести не дознава дека е сменет буџетот.", en: "A change alters what the year’s money is spent on. Someone who reads only the news does not learn that the budget changed." },
    who: { mk: "Сите жители на општината.", en: "Everyone who lives in the municipality." },
  },
}
