import type { Town } from '../../town/types'

/**
 * Why a substantial finding is serious: headline, why it matters, who it hits. Required for every finding the rule rates 1
 * (npm run check:severity). Consequences only, never motive; only what the finding's own source supports.
 * Drafted by an unattended run on 18 Dec 2026, NOT approved.
 */
export const SEVERITY: NonNullable<Town['severity']> = {
  1: {
    headline: { mk: 'Буџетот за 2024 е скениран документ', en: 'The 2024 budget is a scanned document' },
    why: { mk: 'Кој сака да провери колку е планирано за некоја улица, училиште или помош, мора да ги прелистува страниците една по една. Износ не може да се најде со пребарување, да се копира или да го прочита читач на екран.', en: 'Someone who wants to check how much is planned for a street, a school or support has to leaf through the pages one by one. An amount cannot be found by searching, copied, or read by a screen reader.' },
    who: { mk: 'Жителите, новинарите, советниците и слепите и слабовидните.', en: 'Residents, journalists, councillors, and blind and low-vision people.' },
  },
  2: {
    headline: { mk: 'Завршната сметка за 2024 е скениран документ', en: 'The 2024 final account is a scanned document' },
    why: { mk: 'Во завршната сметка пишува како се потрошени парите. Износ во неа не може да се најде со пребарување, да се копира или да го прочита читач на екран.', en: 'The final account says how the money was spent. An amount in it cannot be found by searching, copied, or read by a screen reader.' },
    who: { mk: 'Даночните обврзници, новинарите, советниците и слепите и слабовидните.', en: 'Taxpayers, journalists, councillors, and blind and low-vision people.' },
  },
  3: {
    headline: { mk: 'Не најдовме донесен буџет за 2025 и 2026', en: 'No adopted budget for 2025 or 2026 was found' },
    why: { mk: 'Списокот „Буџет“ завршува со 2024. Жител што сака да знае што е одобрено за оваа година наоѓа во вестите само предлози и едно решение за доделување пари од буџетот за 2026, но не и самиот буџет.', en: 'The “Budget” list ends with 2024. A resident who wants to know what is approved for this year finds among the news only drafts and one decision granting money from the 2026 budget, not the budget itself.' },
    who: { mk: 'Жителите, новинарите и советниците.', en: 'Residents, journalists and councillors.' },
  },
  19: {
    headline: { mk: 'Линкови и копче без име за читачите на екран', en: 'Links and a button with no name for screen readers' },
    why: { mk: 'Слеп човек што користи читач на екран слуша „линк“ без да знае каде води. Такви се и сликите што водат до е-услугите, иако покрај нив има текстуални линкови. Двата линка за јазик звучат исто, „Switch to“, без да кажат кој јазик, а полето за пребарување нема ознака.', en: 'A blind person using a screen reader hears “link” without knowing where it leads, the pictures that lead to e-services among them, though text links stand beside those. The two language links sound the same, “Switch to”, without naming the language, and the search box has no label.' },
    who: { mk: 'Слепите и слабовидните жители.', en: 'Blind and low-vision residents.' },
  },
  16: {
    headline: { mk: 'Нема број 112 на насловната', en: 'No number 112 on the home page' },
    why: { mk: 'Кој бара помош при поплава, пожар или невреме, на насловната на општината не наоѓа број за итни случаи.', en: 'Someone looking for help in a flood, fire or storm finds no emergency number on the municipality’s home page.' },
    who: { mk: 'Сите жители, особено тие што не го знаат бројот.', en: 'All residents, above all those who do not know the number.' },
  },
  32: {
    headline: { mk: "Не пишува каде надвор од институцијата се пријавува корупција", en: "The site does not say where outside the institution to report corruption" },
    why: { mk: "Кој пријавува корупција во општината треба да знае и кому надвор од неа може да се обрати.", en: "Someone reporting corruption in the municipality needs to know whom outside it they can turn to." },
    who: { mk: "Вработените и жителите што сакаат да пријават злоупотреба.", en: "Employees and residents who want to report wrongdoing." },
  },
  33: {
    headline: { mk: "Во училишта не е објавено кому да се пријави злоупотреба", en: "Schools do not publish whom to report wrongdoing to" },
    why: { mk: "Вработен или родител што забележал злоупотреба во училиште треба да знае кому безбедно да му каже.", en: "An employee or parent who notices wrongdoing at a school needs to know whom to tell safely." },
    who: { mk: "Вработените во училиштата, учениците и родителите.", en: "School staff, pupils and parents." },
  },
}
