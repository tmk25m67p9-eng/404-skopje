import type { Town } from '../../town/types'

/**
 * Why a substantial finding is serious: headline, why it matters, who it hits. Required for every finding rated 1 in register.ts
 * (npm run check:severity). One Aerodrom finding is rated substantial by the written rule on 18 Dec 2026 (6). The text is drafted by an unattended run and is NOT approved.
 * Consequences only, never motive; only what the finding's own source supports.
 */
export const SEVERITY: NonNullable<Town['severity']> = {
  19: {
    headline: { mk: "Слика-линк на насловната нема име за читачите на екран", en: "A picture link on the home page has no name for a screen reader" },
    why: { mk: "Кој користи читач на екран слуша само „линк“, без да дознае каде води, па мора да ја отвори за да провери.", en: "Someone using a screen reader hears only “link”, without learning where it leads, and has to open it to find out." },
    who: { mk: "Слепи и слабовидни жители.", en: "Blind and low-vision residents." },
  },
  6: {
    headline: { mk: 'Табелите од буџетот за 2026 не се пребаруваат на кирилица', en: 'The tables of the 2026 budget cannot be searched in Cyrillic' },
    why: { mk: 'Кој сака да провери колку е планирано за некоја улица, училиште или помош, не може да го најде зборот во посебниот дел на буџетот, каде што се трошоците по програми: текстот е запишан со латинични кодови од стар фонт, па пребарување со кирилица не наоѓа ништо, а читач на екран чита бесмислица.', en: 'Anyone who wants to check how much is planned for a street, a school or a grant cannot find the word in the budget’s special part, where spending is set out by programme: the text is stored as Latin codes from an old font, so a Cyrillic search finds nothing and a screen reader reads nonsense.' },
    who: { mk: 'Жителите, новинарите, советниците и слепите и слабовидите.', en: 'Residents, journalists, councillors, and blind and low-vision people.' },
  },
  33: {
    headline: { mk: "Ребалансот на буџетот не е објавен како вест", en: "The budget revision was not announced as news" },
    why: { mk: "Ребалансот менува за што се трошат парите во годината. Кој чита само вести не дознава дека е сменет.", en: "A revision changes what the year’s money is spent on. Someone who reads only the news does not learn that it changed." },
    who: { mk: "Сите жители на Аеродром.", en: "Everyone who lives in Aerodrom." },
  },
  34: {
    headline: { mk: "Во училишта не е објавено кому да се пријави злоупотреба", en: "Schools do not publish whom to report wrongdoing to" },
    why: { mk: "Вработен или родител што забележал злоупотреба во училиште треба да знае кому безбедно да му каже.", en: "An employee or parent who notices wrongdoing at a school needs to know whom to tell safely." },
    who: { mk: "Вработените во училиштата, учениците и родителите.", en: "School staff, pupils and parents." },
  },
  38: {
    headline: { mk: "Линк од насловната не води до страница што работи", en: "A home-page link does not lead to a working page" },
    why: { mk: "Насловната нуди материјали за седниците, но жителот не може да ги прочита пред да се гласа.", en: "The home page offers the session materials, but a resident cannot read them before the vote." },
    who: { mk: "Жителите што сакаат да знаат за што гласа Советот.", en: "Residents who want to know what the Council votes on." },
  },
}
