import type { Recheck } from '../../town/types'

/**
 * Weekly re-check, 28 December 2026 (unattended run). The findings flagged by the script, every Substantial one and the fourth quarter of the rest were
 * opened at their source; a finding is “same” only where the source was seen to show what it says. All others are “not”, with the earlier result named.
 * Texts drafted, not reviewed.
 */
const t = (mk: string, en: string) => ({ mk, en })

export const RECHECK: Recheck = {
  date: '2026-12-28',
  results: {
    1: { state: 'same', note: t("Проверено на 28.12.2026: буџетот за 2026 (72 страници) нема текст на ниту една; во вториот ребаланс 78 од 83 страници немаат текст; буџетот за 2025 има 3 слики и 29 страници со латинични кодови.", "Checked on 28 Dec 2026: the 2026 budget (72 pages) has no text on any page; 78 of 83 pages of the second revision have none; the 2025 budget has 3 pictures and 29 pages of Latin codes.") },
    2: { state: 'same', note: t("Проверено на 28.12.2026: завршната сметка за 2025 има 73 страници; речиси сиот текст е латинични кодови, а само неколку страници се читливи на кирилица.", "Checked on 28 Dec 2026: the 2025 final account has 73 pages; almost all its text is Latin codes, and only a few pages are readable in Cyrillic.") },
    3: { state: 'same', note: t("Проверено на 28.12.2026: во гласникот за октомври 96 од 202 страници се без текст, а во бројот 09 една од 6.", "Checked on 28 Dec 2026: in the October gazette 96 of 202 pages have no text, and in issue 09 one of 6.") },
    4: { state: 'not', note: t("Оваа недела не беше на ред. Претходно (18.12.2026): исто.", "Not this week’s turn. Earlier (18.12.2026): same.") },
    5: { state: 'not', note: t("Оваа недела не беше на ред. Претходно (18.12.2026): исто.", "Not this week’s turn. Earlier (18.12.2026): same.") },
    6: { state: 'not', note: t("Оваа недела не беше на ред. Претходно (18.12.2026): не е проверено.", "Not this week’s turn. Earlier (18.12.2026): not checked.") },
    7: { state: 'changed', note: t("Проверено на 28.12.2026: на насловната 9 од 15 слики немаат опис, а 9 линкови немаат име; во библиотеката сега 687 од 688 слики имаат празен опис. Календарот и структурата се и понатаму слики без опис.", "Checked on 28 Dec 2026: 9 of 15 home-page pictures have no description and 9 links no name; in the library 687 of 688 pictures now have an empty description. The calendar and the structure are still pictures without one.") },
    8: { state: 'same', note: t("Проверено на 28.12.2026: на насловната не поминуваат 7 правила, од кои 3 сериозни (контраст на 14 места).", "Checked on 28 Dec 2026: the home page fails 7 rules, 3 of them serious (contrast in 14 places).") },
    9: { state: 'not', note: t("Оваа недела не беше на ред. Претходно (18.12.2026): променето.", "Not this week’s turn. Earlier (18.12.2026): changed.") },
    10: { state: 'not', note: t("Оваа недела не беше на ред. Претходно (18.12.2026): исто.", "Not this week’s turn. Earlier (18.12.2026): same.") },
    11: { state: 'same', note: t("Проверено на 28.12.2026: http:// ја отвора насловната без пренасочување; на насловната има три линка со http://.", "Checked on 28 Dec 2026: http:// opens the home page with no redirect; the home page has three http:// links.") },
    12: { state: 'same', note: t("Проверено на 28.12.2026: нема Strict-Transport-Security, X-Frame-Options, X-Content-Type-Options и Referrer-Policy; Content-Security-Policy постои.", "Checked on 28 Dec 2026: no Strict-Transport-Security, X-Frame-Options, X-Content-Type-Options or Referrer-Policy; a Content-Security-Policy is present.") },
    13: { state: 'same', note: t("Проверено на 28.12.2026: насловната пренесе околу 3,6 MB во околу 100 барања.", "Checked on 28 Dec 2026: the home page transferred about 3.6 MB in about 100 requests.") },
    14: { state: 'not', note: t("Проверено на 28.12.2026: насловната и понатаму се поврзува со надворешни адреси, меѓу кои Facebook. Бројот на адреси и барања се разликува за еден и може да зависи од посетата, затоа текстот не е менуван. Претходно (21.12.2026): не е проверено.", "Checked on 28 Dec 2026: the home page still connects to outside hosts, among them Facebook. The number of hosts and requests differs by one and may depend on the visit, so the text is not changed. Earlier (21.12.2026): not checked.") },
    15: { state: 'same', note: t("Проверено на 28.12.2026: на „Контакт“ има една адреса на yahoo.com и две на gmail.com, меѓу нив на службеното лице за информации од јавен карактер.", "Checked on 28 Dec 2026: “Contact” has one yahoo.com address and two gmail.com ones, among them the free-access officer’s.") },
    16: { state: 'not', note: t("Оваа недела не беше на ред. Претходно (18.12.2026): исто.", "Not this week’s turn. Earlier (18.12.2026): same.") },
    17: { state: 'same', note: t("Проверено на 28.12.2026: паѓачките менија не се отвораат со Enter, празно место или стрелка; линкот до буџетски документ не покажува фокус; пребарување и формулар нема.", "Checked on 28 Dec 2026: the drop-down menus do not open with Enter, space or the arrow; a link to a budget document shows no focus; there is no search and no form.") },
    18: { state: 'same', note: t("Проверено на 28.12.2026: изјава за пристапност не најдовме на насловната ни со пребарување на содржината на сајтот.", "Checked on 28 Dec 2026: we found no accessibility statement on the home page or by searching the site’s content.") },
    19: { state: 'same', note: t("Проверено на 28.12.2026: известувањата на порталот за јавни набавки се отворени и износите и датумите се исти како во наодот. Пребарувањето на сајтот sutoorizari.gov.mk за „анекс“ и денес не ја покажува оваа измена.", "Checked on 28 Dec 2026: the notices on the procurement portal were opened and the amounts and dates are as the finding says. The site search on sutoorizari.gov.mk for “annex” still does not show this amendment today.") },
    20: { state: 'not', note: t("Оваа недела не беше на ред.", "Not this week’s turn.") },
    21: { state: 'not', note: t("Оваа недела не беше на ред.", "Not this week’s turn.") },
    22: { state: 'not', note: t("Оваа недела не беше на ред.", "Not this week’s turn.") },
    23: { state: 'same', note: t("Проверено на 28.12.2026: известувањата на порталот за јавни набавки се отворени и износите и датумите се исти како во наодот. Пребарувањето на сајтот sutoorizari.gov.mk за „анекс“ и денес не ја покажува оваа измена.", "Checked on 28 Dec 2026: the notices on the procurement portal were opened and the amounts and dates are as the finding says. The site search on sutoorizari.gov.mk for “annex” still does not show this amendment today.") },
    24: { state: 'not', note: t("Оваа недела не беше на ред.", "Not this week’s turn.") },
    25: { state: 'not', note: t("Оваа недела не беше на ред.", "Not this week’s turn.") },
    26: { state: 'not', note: t("Оваа недела не беше на ред.", "Not this week’s turn.") },
    27: { state: 'same', note: t("Проверено на 28.12.2026: известувањата на порталот за јавни набавки се отворени и износите и датумите се исти како во наодот. Анексот и денес е објавен на сајтот на општината како PDF; датотеката не е прочитана за износите.", "Checked on 28 Dec 2026: the notices on the procurement portal were opened and the amounts and dates are as the finding says. The annex is still published on the municipality's website today as a PDF; the file was not read for the amounts.") },
    28: { state: 'not', note: t("Оваа недела не беше на ред.", "Not this week’s turn.") },
    29: { state: 'not', note: t("Оваа недела не беше на ред. Претходно (21.12.2026): не е проверено.", "Not this week’s turn. Earlier (21.12.2026): not checked.") },
    30: { state: 'same', note: t("Проверено на 28.12.2026: веста од 21.10.2026 ја најавува 10-тата седница за 22.10.2026, свикана на 15.10.2026.", "Checked on 28 Dec 2026: the post of 21 Oct 2026 announces the 10th session for 22 Oct 2026, called on 15 Oct 2026.") },
    31: { state: 'same', note: t("Проверено на 28.12.2026: страницата на советниците дава само имиња и фотографии, без контакт.", "Checked on 28 Dec 2026: the councillors’ page gives names and photos only, no contact.") },
    32: { state: 'same', note: t("Проверено на 28.12.2026: страниците за интегритет даваат лице во општината и обрасци, без надворешно тело; сликата со бројот 080052222 нема линк.", "Checked on 28 Dec 2026: the integrity pages give a person at the municipality and forms, no outside body; the picture with 080052222 has no link.") },
    33: { state: 'same', note: t("Проверено на 28.12.2026: на страницата се годишните извештаи до 2025 и обрасци, но нема листа на информации.", "Checked on 28 Dec 2026: the page has yearly reports up to 2025 and forms, but no list of information.") },
    34: { state: 'same', note: t("Проверено на 28.12.2026: на 25 страници од сајтот на „Шаип Јусуф“ нема таков контакт; страниците за другите училишта не водат до нивни сајтови.", "Checked on 28 Dec 2026: 25 pages of the Shaip Jusuf site show no such contact; the pages about the other schools link to no sites of theirs.") },
    35: { state: 'same', note: t("Проверено на 28.12.2026: на страницата има 13 Word датотеки за преземање.", "Checked on 28 Dec 2026: the page has 13 Word files to download.") },
    36: { state: 'same', note: t("Проверено на 28.12.2026: во менито и на насловната нема страница ни формулар за пријавување проблем.", "Checked on 28 Dec 2026: there is no page or form for reporting a problem in the menu or on the home page.") },
    37: { state: 'same', note: t("Проверено на 28.12.2026: бројот 112 не е на насловната, ни во текстот ни на сликите.", "Checked on 28 Dec 2026: 112 is not on the home page, in the text or the pictures.") },
    38: { state: 'same', note: t("Проверено на 28.12.2026: за буџетот за 2026 има вест од 26.12.2025; за вториот ребаланс, кој е на сајтот како датотека, вест не најдовме.", "Checked on 28 Dec 2026: there is a post of 26 Dec 2025 about the 2026 budget; we found none about the second revision, which is on the site as a file.") },
  },
}
