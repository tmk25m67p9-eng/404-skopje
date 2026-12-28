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
    1: { state: 'same', note: t("Проверено на 28.12.2026: во кодот на насловната има скриен текст за коцкање (десет блокови надвор од екранот, првиот на 9.278 пиксели) со линкови кон 10 други сајтови.", "Checked on 28 Dec 2026: the home page code holds hidden gambling text (ten blocks off the screen, the first at 9,278 pixels) with links to 10 other sites.") },
    2: { state: 'changed', note: t("Проверено на 28.12.2026: од 10.823 објави 9.627 се датирани во декември 2026; најмалку 5.118 од нив имаат збор за коцкање. Такви зборови имаат и 124 од другите 1.196 објави, датирани пред декември.", "Checked on 28 Dec 2026: of 10,823 posts, 9,627 are dated December 2026; at least 5,118 of them have a gambling word. 124 of the other 1,196, dated before December, have one too.") },
    3: { state: 'same', note: t("Проверено на 28.12.2026: шесте страници од продавница и понатаму се отвораат.", "Checked on 28 Dec 2026: the six shop pages still open.") },
    4: { state: 'not', note: t("Оваа недела не беше на ред. Претходно (21.12.2026): исто.", "Not this week’s turn. Earlier (21.12.2026): same.") },
    5: { state: 'fixed', note: t("Проверено на 28.12.2026: сите 17 линкови од насловната до страниците на советниците се отвораат.", "Checked on 28 Dec 2026: all 17 home-page links to the councillors’ pages open.") },
    6: { state: 'changed', note: t("Проверено на 28.12.2026: во кодот на насловната сега има една ознака за скрипта од надворешна адреса и скриени рамки од друга; 104 од 158 страници и понатаму го носат блокот код за iPhone и iPad. Ништо од надворешните адреси не е преземено.", "Checked on 28 Dec 2026: the home page code now has one script tag loading from an outside address and hidden frames from another; 104 of 158 pages still carry the block of code for iPhone and iPad. Nothing was fetched from the outside addresses.") },
    7: { state: 'changed', note: t("Проверено на 28.12.2026: на сајтот сега има 458 различни адреси на документи (претходно 456). Истите 33 и понатаму одговараат „не е пронајдено“.", "Checked on 28 Dec 2026: the site now has 458 different document addresses (456 before). The same 33 still answer “not found”.") },
    9: { state: 'same', note: t("Проверено на 28.12.2026: на списокот за 2025 недостасуваат бр. 15 и 16, бр. 9, 13 и 18 отвораат друг број, а „бр. 10“ за 2026 е иста датотека како бр. 9; линкот за бр. 2 не се отвора.", "Checked on 28 Dec 2026: nos. 15 and 16 are missing from 2025, nos. 9, 13 and 18 open another issue, “no. 10” of 2026 is the same file as no. 9, and the link for no. 2 does not open.") },
    10: { state: 'same', note: t("Проверено на 28.12.2026: 505 од 1.025 страници немаат текст, а 16 се во латинични кодови; по броеви како во наодот.", "Checked on 28 Dec 2026: 505 of 1,025 pages have no text and 16 are in Latin codes; per issue as in the finding.") },
    11: { state: 'same', note: t("Проверено на 28.12.2026: во Статутот (38 страници) и Деловникот (32 страници) ниту една страница не може да се пребарува на кирилица.", "Checked on 28 Dec 2026: in the Statute (38 pages) and Rules of Procedure (32 pages) no page can be searched in Cyrillic.") },
    12: { state: 'not', note: t("Оваа недела не беше на ред. Претходно (18.12.2026): исто.", "Not this week’s turn. Earlier (18.12.2026): same.") },
    13: { state: 'same', note: t("Проверено на 28.12.2026: буџет 2026: 2 од 32 страници на кирилица, 30 во латинични кодови; годишен извештај 2025: 49 од 108, 58 во кодови, 1 без текст. Исто и за буџетот 2025 и извештајот 2022. На насловната на буџетот пишува „Предлог“.", "Checked on 28 Dec 2026: 2026 budget: 2 of 32 pages in Cyrillic, 30 in Latin codes; 2025 annual report: 49 of 108, 58 in codes, 1 without text. Same problem in the 2025 budget and 2022 report. The cover says “Proposed”.") },
    14: { state: 'not', note: t("Оваа недела не беше на ред. Претходно (18.12.2026): исто.", "Not this week’s turn. Earlier (18.12.2026): same.") },
    15: { state: 'not', note: t("Проверено на 28.12.2026: менито, пребарувањето и копчето за испраќање се однесуваат како во наодот, а првите десет притискања на Tab одат на невидливи линкови за коцкање. До линкот за датотека и паѓачкото мени не стигнавме со тастатура, затоа не е означено „исто“. Претходно (21.12.2026): не е прочитано одново.", "Checked on 28 Dec 2026: the menu, search and send button behave as in the finding, and the first ten Tab presses go to invisible gambling links. Our script did not reach the file link and the drop-down, so it is not marked “same”. Earlier (21 Dec 2026): not read again.") },
    16: { state: 'not', note: t("Оваа недела не беше на ред. Претходно (18.12.2026): не е проверено.", "Not this week’s turn. Earlier (18.12.2026): not checked.") },
    17: { state: 'same', note: t("Проверено на 28.12.2026: логото-линк без опис води кон demo.ovathemes.com.", "Checked on 28 Dec 2026: the logo link has no description and leads to demo.ovathemes.com.") },
    18: { state: 'not', note: t("Оваа недела не беше на ред. Претходно (18.12.2026): не е проверено.", "Not this week’s turn. Earlier (18.12.2026): not checked.") },
    19: { state: 'same', note: t("Проверено на 28.12.2026: известувањата на порталот за јавни набавки се отворени и износите и датумите се исти како во наодот. Во страниците, вестите и имињата на датотеките на opstinabutel.gov.mk и денес не најдовме спомнување на измената.", "Checked on 28 Dec 2026: the notices on the procurement portal were opened and the amounts and dates are as the finding says. We again found no mention of the amendment today in the pages, news or file names on opstinabutel.gov.mk.") },
    20: { state: 'not', note: t("Оваа недела не беше на ред. Претходно (21.12.2026): променето.", "Not this week’s turn. Earlier (21.12.2026): changed.") },
    21: { state: 'not', note: t("Оваа недела не беше на ред.", "Not this week’s turn.") },
    22: { state: 'not', note: t("Оваа недела не беше на ред.", "Not this week’s turn.") },
    23: { state: 'same', note: t("Проверено на 28.12.2026: известувањата на порталот за јавни набавки се отворени и износите и датумите се исти како во наодот. Во страниците, вестите и имињата на датотеките на opstinabutel.gov.mk и денес не најдовме спомнување на измената.", "Checked on 28 Dec 2026: the notices on the procurement portal were opened and the amounts and dates are as the finding says. We again found no mention of the amendment today in the pages, news or file names on opstinabutel.gov.mk.") },
    24: { state: 'not', note: t("Оваа недела не беше на ред.", "Not this week’s turn.") },
    25: { state: 'not', note: t("Оваа недела не беше на ред.", "Not this week’s turn.") },
    26: { state: 'not', note: t("Оваа недела не беше на ред.", "Not this week’s turn.") },
    27: { state: 'same', note: t("Проверено на 28.12.2026: известувањата на порталот за јавни набавки се отворени и износите и датумите се исти како во наодот. Во страниците, вестите и имињата на датотеките на opstinabutel.gov.mk и денес не најдовме спомнување на измената.", "Checked on 28 Dec 2026: the notices on the procurement portal were opened and the amounts and dates are as the finding says. We again found no mention of the amendment today in the pages, news or file names on opstinabutel.gov.mk.") },
    28: { state: 'not', note: t("Оваа недела не беше на ред.", "Not this week’s turn.") },
    29: { state: 'same', note: t("Проверено на 28.12.2026: веста вели 63%; во предлогот капиталните расходи се 144.804.089 од 847.342.000 денари (17%), а платите и надоместоците 514.673.000 (61%).", "Checked on 28 Dec 2026: the post says 63%; in the proposal capital spending is 144,804,089 of 847,342,000 denars (17%) and pay and allowances 514,673,000 (61%).") },
    30: { state: 'not', note: t("Оваа недела не беше на ред. Претходно (21.12.2026): не е проверено.", "Not this week’s turn. Earlier (21.12.2026): not checked.") },
    31: { state: 'same', note: t("Проверено на 28.12.2026: записниците од 2., 3. и 4. седница недостасуваат; најнов е од 16. седница (30.10.2026).", "Checked on 28 Dec 2026: minutes of the 2nd, 3rd and 4th sessions are missing; the newest is of the 16th (30 Oct 2026).") },
    32: { state: 'same', note: t("Проверено на 28.12.2026: сите адреси на советниците на насловната се кај приватни даватели.", "Checked on 28 Dec 2026: all councillor e-mail addresses on the home page are with private providers.") },
    33: { state: 'not', note: t("Оваа недела не беше на ред. Претходно (21.12.2026): не е проверено.", "Not this week’s turn. Earlier (21.12.2026): not checked.") },
    34: { state: 'changed', note: t("Проверено на 28.12.2026: Поправен: три општински основни училишта без пронајден контакт; три сајта не се отворија.", "Checked on 28 Dec 2026: Corrected: no contact found at three municipal primary schools; three sites did not open.") },
    35: { state: 'same', note: t("Проверено на 28.12.2026: страницата „Формулари“ има линкови до 29 датотеки и нема барање што се испраќа преку интернет. Еден линк завршува на „.pfd“.", "Checked on 28 Dec 2026: the “Forms” page links 29 files and has no request sent online. One link ends in “.pfd”.") },
    36: { state: 'not', note: t("Оваа недела не беше на ред. Претходно (21.12.2026): не е проверено.", "Not this week’s turn. Earlier (21.12.2026): not checked.") },
    37: { state: 'not', note: t("Оваа недела не беше на ред. Претходно (21.12.2026): не е проверено.", "Not this week’s turn. Earlier (21.12.2026): not checked.") },
  },
}
