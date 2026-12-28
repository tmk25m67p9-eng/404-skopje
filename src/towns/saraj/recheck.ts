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
    1: { state: 'same', note: t("Проверено на 28.12.2026: буџетот за 2024 (19 страници) и буџетскиот календар (1 страница) немаат текст; од нацртот за 2026 (6 страници) буквите излегуваат расипани („T~“).", "Checked on 28 Dec 2026: the 2024 budget (19 pages) and the calendar (1 page) have no text; text copied from the 2026 draft (6 pages) comes out broken (“T~”).") },
    2: { state: 'same', note: t("Проверено на 28.12.2026: завршната сметка за 2024 (6 страници) нема текст; на албанскиот список е најнова, на македонскиот најнова е за 2021.", "Checked on 28 Dec 2026: the 2024 final account (6 pages) has no text; newest on the Albanian list, the Macedonian list ends at 2021.") },
    3: { state: 'same', note: t("Проверено на 28.12.2026: списокот „Буџет“ завршува со 2024; не најдовме усвоен буџет за 2025 или 2026. Страницата „Финансии“ нема содржина, а службениот гласник бр. 33 од 19.2.2025 во содржината нема буџет.", "Checked on 28 Dec 2026: the “Budget” list ends with 2024; no adopted budget for 2025 or 2026 found. The “Finance” page has no content and gazette no. 33 of 19 Feb 2025 lists no budget in its contents.") },
    4: { state: 'not', note: t("Оваа недела не беше на ред. Претходно (18.12.2026): исто.", "Not this week’s turn. Earlier (18.12.2026): same.") },
    5: { state: 'not', note: t("Оваа недела не беше на ред. Претходно (18.12.2026): исто.", "Not this week’s turn. Earlier (18.12.2026): same.") },
    6: { state: 'not', note: t("Оваа недела не беше на ред. Претходно (18.12.2026): променето.", "Not this week’s turn. Earlier (18.12.2026): changed.") },
    7: { state: 'same', note: t("Проверено на 28.12.2026: не најдовме дневен ред, записник или снимка од седница; седниците се само како кратки вести.", "Checked on 28 Dec 2026: no agenda, minutes or recording of a session found; sessions appear only as short news.") },
    8: { state: 'not', note: t("Оваа недела не беше на ред. Претходно (18.12.2026): исто.", "Not this week’s turn. Earlier (18.12.2026): same.") },
    9: { state: 'not', note: t("Оваа недела не беше на ред. Претходно (18.12.2026): променето.", "Not this week’s turn. Earlier (18.12.2026): changed.") },
    10: { state: 'not', note: t("Оваа недела не беше на ред. Претходно (18.12.2026): променето.", "Not this week’s turn. Earlier (18.12.2026): changed.") },
    11: { state: 'same', note: t("Проверено на 28.12.2026: насловната прекршува 10 правила (2 критични), внатрешните страници по 13; 17 линкови без име, поле за пребарување без ознака, нема h1, зумирањето е оневозможено.", "Checked on 28 Dec 2026: the home page fails 10 rules (2 critical), the inner pages 13 each; 17 nameless links, unlabelled search box, no h1, zoom blocked.") },
    12: { state: 'not', note: t("Оваа недела не беше на ред. Претходно (18.12.2026): исто.", "Not this week’s turn. Earlier (18.12.2026): same.") },
    13: { state: 'not', note: t("Оваа недела не беше на ред. Претходно (18.12.2026): променето.", "Not this week’s turn. Earlier (18.12.2026): changed.") },
    14: { state: 'not', note: t("Оваа недела не беше на ред. Претходно (18.12.2026): исто.", "Not this week’s turn. Earlier (18.12.2026): same.") },
    15: { state: 'same', note: t("Проверено на 28.12.2026: „Home“ и „July 10, 2024“ и понатаму стојат на внатрешните македонски страници, а на насловната ги нема.", "Checked on 28 Dec 2026: “Home” and “July 10, 2024” still stand on the inner Macedonian pages, not on the home page.") },
    16: { state: 'not', note: t("Оваа недела не беше на ред. Претходно (21.12.2026): исто.", "Not this week’s turn. Earlier (21.12.2026): same.") },
    17: { state: 'not', note: t("Оваа недела не беше на ред. Претходно (18.12.2026): исто.", "Not this week’s turn. Earlier (18.12.2026): same.") },
    18: { state: 'not', note: t("Оваа недела не беше на ред. Претходно (18.12.2026): исто.", "Not this week’s turn. Earlier (18.12.2026): same.") },
    19: { state: 'same', note: t("Проверено на 28.12.2026: на насловната 17 линкови без име, на внатрешните страници по 4 линкови и копчето за пребарување; двата јазични линка се „Switch to“.", "Checked on 28 Dec 2026: 17 nameless links on the home page, 4 links and the search button on inner pages; both language links read “Switch to”.") },
    20: { state: 'not', note: t("Оваа недела не беше на ред. Претходно (18.12.2026): не е проверено.", "Not this week’s turn. Earlier (18.12.2026): not checked.") },
    21: { state: 'not', note: t("Оваа недела не беше на ред. Претходно (21.12.2026): променето.", "Not this week’s turn. Earlier (21.12.2026): changed.") },
    22: { state: 'not', note: t("Оваа недела не беше на ред.", "Not this week’s turn.") },
    23: { state: 'same', note: t("Проверено на 28.12.2026: известувањата на порталот за јавни набавки се отворени и износите и датумите се исти како во наодот. Во страниците, вестите и имињата на датотеките на saraj.gov.mk и денес не најдовме спомнување на измената.", "Checked on 28 Dec 2026: the notices on the procurement portal were opened and the amounts and dates are as the finding says. We again found no mention of the amendment today in the pages, news or file names on saraj.gov.mk.") },
    24: { state: 'not', note: t("Оваа недела не беше на ред.", "Not this week’s turn.") },
    25: { state: 'not', note: t("Оваа недела не беше на ред.", "Not this week’s turn.") },
    27: { state: 'same', note: t("Проверено на 28.12.2026: известувањата на порталот за јавни набавки се отворени и износите и датумите се исти како во наодот. Во страниците, вестите и имињата на датотеките на saraj.gov.mk и денес не најдовме спомнување на измената.", "Checked on 28 Dec 2026: the notices on the procurement portal were opened and the amounts and dates are as the finding says. We again found no mention of the amendment today in the pages, news or file names on saraj.gov.mk.") },
    28: { state: 'not', note: t("Оваа недела не беше на ред.", "Not this week’s turn.") },
    29: { state: 'not', note: t("Оваа недела не беше на ред.", "Not this week’s turn.") },
    30: { state: 'not', note: t("Оваа недела не беше на ред. Претходно (21.12.2026): не е проверено.", "Not this week’s turn. Earlier (21.12.2026): not checked.") },
    31: { state: 'changed', note: t("Проверено на 28.12.2026: Поправен: општината е на data.gov.mk, без ниту една збирка.", "Checked on 28 Dec 2026: Corrected: listed on data.gov.mk with no dataset.") },
    32: { state: 'same', note: t("Проверено на 28.12.2026: не најдовме страница за пријавување корупција; објавите за лицето што прима пријави од укажувачи не наведуваат тело надвор од општината.", "Checked on 28 Dec 2026: no page for reporting corruption found; the posts on the person receiving whistleblower reports name no body outside the municipality.") },
    33: { state: 'same', note: t("Проверено на 28.12.2026: на сајтовите на шест училишта не најдовме контакт; адресите на другите три и понатаму не се отвораат (доменот не се наоѓа).", "Checked on 28 Dec 2026: no contact found on six school sites; the other three addresses still do not open (domain not found).") },
    34: { state: 'not', note: t("Оваа недела не беше на ред. Претходно (21.12.2026): не е проверено.", "Not this week’s turn. Earlier (21.12.2026): not checked.") },
    35: { state: 'same', note: t("Проверено на 28.12.2026: страницата со формулари нуди барања како PDF и Word датотеки; формулар за испраќање барање нема.", "Checked on 28 Dec 2026: the forms page offers requests as PDF and Word files; there is no form to send a request.") },
    36: { state: 'not', note: t("Оваа недела не беше на ред. Претходно (21.12.2026): не е проверено.", "Not this week’s turn. Earlier (21.12.2026): not checked.") },
  },
}
