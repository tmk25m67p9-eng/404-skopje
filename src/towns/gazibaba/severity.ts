import type { Town } from '../../town/types'

/**
 * Why a substantial finding is serious: headline, why it matters, who it hits. Required for every finding rated 1 in register.ts
 * (npm run check:severity). Consequences only, never motive; only what the finding's own source supports.
 * DRAFTED by an unattended run on 18 Dec 2026 from WRITING-GUIDE.mk.md; NOT reviewed by a person.
 */
export const SEVERITY: NonNullable<Town['severity']> = {
  1: {
    headline: { mk: "Скриени линкови за коцкање на секоја отворена страница", en: "Hidden gambling links on every page opened" },
    why: { mk: "Сајтот на општината носи линкови за коцкање што посетителот не ги гледа, а пребарувачите ги читаат како нејзина содржина.", en: "The municipality’s site carries gambling links that a visitor does not see, and search engines read them as the municipality’s own." },
    who: { mk: "Секој што го отвора сајтот.", en: "Anyone who opens the site." },
  },
  2: {
    headline: { mk: 'Три линка од менито водат до „404“', en: 'Three menu links lead to “404”' },
    why: { mk: 'Менито е главниот пат до страниците на општината. Кој ќе го кликне линкот „Секретар“, страницата на раководителот на секторот за комунални работи, градежништво и сообраќај или „Регулатива ОУ и ДГ“ добива порака дека страницата не постои, а не добива ни име, ни контакт, ни регулатива за училиштата и градинките.', en: 'The menu is the main way into the municipality’s pages. Someone who clicks “Secretary”, the page of the head of the sector for communal works, building and traffic, or “Regulations for schools and kindergartens” is told the page does not exist, and gets no name, no contact and no regulations for schools and kindergartens.' },
    who: { mk: 'Жителите што бараат кого да прашаат или кои правила важат, особено родителите на деца во училишта и градинки.', en: 'Residents looking for whom to ask or which rules apply, above all parents of children in schools and kindergartens.' },
  },
  9: {
    headline: { mk: 'Линкови и слики на сајтот немаат име или опис', en: 'Links and pictures on the site have no name or description' },
    why: { mk: 'Читач на екран чита линк без име како „линк“, па слепиот или слабовидниот не знае каде води. На насловната 39 линкови немаат име, а од прочитаните слики во библиотеката на сајтот 4.763 од 4.819 немаат опис.', en: 'A screen reader reads a link with no name as just “link”, so a blind or low-vision person does not know where it leads. On the home page 39 links have no name, and of the pictures read in the site’s library 4,763 of 4,819 have no description.' },
    who: { mk: 'Слепите и слабовидните жители што го користат сајтот со читач на екран.', en: 'Blind and low-vision residents who use the site with a screen reader.' },
  },
  15: {
    headline: { mk: 'Буџетот за 2026 главно не се пребарува на кирилица', en: 'Most of the 2026 budget cannot be searched in Cyrillic' },
    why: { mk: 'Табелите на буџетот на 48 од 71 страница се запишани со латинични кодови („SOVET NA OP{TINA“). Жител што пребарува „расходи“ или „плати“ на македонски не ги наоѓа во табелите, а читач на екран за македонски не ги чита правилно.', en: 'The budget tables on 48 of its 71 pages are stored as Latin codes (“SOVET NA OP{TINA”). A resident who searches for the Macedonian words for expenditure or salaries does not find them in the tables, and a Macedonian screen reader does not read them properly.' },
    who: { mk: 'Секој што сака да знае каде одат парите, особено слепите и слабовидните и новинарите.', en: 'Anyone who wants to know where the money goes, blind and low-vision residents and journalists above all.' },
  },
  20: {
    headline: { mk: 'Листата на информации е од 2014', en: 'The list of information is from 2014' },
    why: { mk: 'Листата кажува кои информации општината ги има и кои може да се побараат. Усвоена е во 2014 и се повикува на закон во верзии од 2006 до 2010, па жителот не може да знае дали ги покажува информациите што општината ги има денес.', en: 'The list says which information the municipality holds and which can be requested. It was adopted in 2014 and refers to the law in versions of 2006 to 2010, so a resident cannot tell whether it shows the information the municipality holds today.' },
    who: { mk: 'Секој што сака да побара информација од јавен карактер: новинарите, организациите и жителите.', en: 'Anyone who wants to request public information: journalists, organisations and residents.' },
  },
  22: {
    headline: { mk: 'Записниците запираат на 18-та седница', en: 'The minutes stop at the 18th session' },
    why: { mk: 'Записникот е местото каде се чита што е кажано и одлучено на седница. Страницата за записници запира на 18-та седница, а 19-та седница е во архивата од 3.11.2026, па за неа жителот не може да прочита што е кажано на седницата. Одлуките можеби се во Службениот гласник, кој не го прочитавме.', en: 'The minutes are where a resident reads what was said and decided at a session. The minutes page stops at the 18th session while the 19th has been in the archive since 3 Nov 2026, so a resident cannot read what was said at it. The decisions may be in the Official Gazette, which we did not read.' },
    who: { mk: 'Секој што сака да знае што одлучил Советот: жителите, новинарите и организациите.', en: 'Anyone who wants to know what the Council decided: residents, journalists and organisations.' },
  },
  57: {
    headline: { mk: "Не пишува каде надвор од институцијата се пријавува корупција", en: "The site does not say where outside the institution to report corruption" },
    why: { mk: "Кој пријавува корупција во општината треба да знае и кому надвор од неа може да се обрати.", en: "Someone reporting corruption in the municipality needs to know whom outside it they can turn to." },
    who: { mk: "Вработените и жителите што сакаат да пријават злоупотреба.", en: "Employees and residents who want to report wrongdoing." },
  },
  58: {
    headline: { mk: "На четири училишта не најдовме кому да се пријави злоупотреба", en: "Four schools: no contact for reporting wrongdoing was found" },
    why: { mk: "Вработен или родител што забележал злоупотреба во училиште треба да знае кому безбедно да му каже.", en: "An employee or parent who notices wrongdoing at a school needs to know whom to tell safely." },
    who: { mk: "Вработените во училиштата, учениците и родителите.", en: "School staff, pupils and parents." },
  },
}
