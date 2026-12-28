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
    1: { state: 'same', note: t("Проверено на 28.12.2026: и понатаму е така.", "Checked on 28 Dec 2026: still the case.") },
    2: { state: 'not', note: t("Оваа недела не беше на ред. Претходно (18.12.2026): исто.", "Not this week’s turn. Earlier (18.12.2026): same.") },
    3: { state: 'not', note: t("Проверено на 28.12.2026: петте наведени документи се и понатаму такви. Другите 20 од 25-те не се проверени, затоа не е означено „исто“. Претходно (18.12.2026): same.", "Checked on 28 Dec 2026: the five documents named are still so. The other 20 of the 25 were not checked, so it is not marked “same”. Earlier (18.12.2026): same.") },
    4: { state: 'not', note: t("Оваа недела не беше на ред. Претходно (18.12.2026): исто.", "Not this week’s turn. Earlier (18.12.2026): same.") },
    5: { state: 'not', note: t("Оваа недела не беше на ред. Претходно (18.12.2026): исто.", "Not this week’s turn. Earlier (18.12.2026): same.") },
    6: { state: 'not', note: t("Оваа недела не беше на ред. Претходно (18.12.2026): исто.", "Not this week’s turn. Earlier (18.12.2026): same.") },
    7: { state: 'same', note: t("Проверено на 28.12.2026: и понатаму е така.", "Checked on 28 Dec 2026: still the case.") },
    8: { state: 'same', note: t("Проверено на 28.12.2026: и понатаму е така.", "Checked on 28 Dec 2026: still the case.") },
    9: { state: 'same', note: t("Проверено на 28.12.2026: и понатаму е така.", "Checked on 28 Dec 2026: still the case.") },
    10: { state: 'not', note: t("Оваа недела не беше на ред. Претходно (18.12.2026): исто.", "Not this week’s turn. Earlier (18.12.2026): same.") },
    11: { state: 'same', note: t("Проверено на 28.12.2026: и понатаму е така.", "Checked on 28 Dec 2026: still the case.") },
    12: { state: 'changed', note: t("Проверено на 28.12.2026: Поправен: 13 од 15 слики-линкови немаат опис; библиотека 4.585.", "Checked on 28 Dec 2026: Corrected: 13 of 15 picture links have no description; library 4,585.") },
    13: { state: 'same', note: t("Проверено на 28.12.2026: и понатаму е така.", "Checked on 28 Dec 2026: still the case.") },
    14: { state: 'same', note: t("Проверено на 28.12.2026: и понатаму е така.", "Checked on 28 Dec 2026: still the case.") },
    15: { state: 'same', note: t("Проверено на 28.12.2026: и понатаму е така.", "Checked on 28 Dec 2026: still the case.") },
    16: { state: 'changed', note: t("Проверено на 28.12.2026: Поправен: 22 различни зборови во страниците и во 600-те најнови објави.", "Checked on 28 Dec 2026: Corrected: 22 different words in the pages and the newest 600 posts.") },
    17: { state: 'same', note: t("Проверено на 28.12.2026: и понатаму е така.", "Checked on 28 Dec 2026: still the case.") },
    18: { state: 'same', note: t("Проверено на 28.12.2026: и понатаму е така.", "Checked on 28 Dec 2026: still the case.") },
    19: { state: 'same', note: t("Проверено на 28.12.2026: и понатаму е така.", "Checked on 28 Dec 2026: still the case.") },
    20: { state: 'not', note: t("Оваа недела не беше на ред. Претходно (18.12.2026): исто.", "Not this week’s turn. Earlier (18.12.2026): same.") },
    21: { state: 'not', note: t("Оваа недела не беше на ред. Претходно (18.12.2026): исто.", "Not this week’s turn. Earlier (18.12.2026): same.") },
    22: { state: 'same', note: t("Проверено на 28.12.2026: и понатаму е така.", "Checked on 28 Dec 2026: still the case.") },
    23: { state: 'same', note: t("Проверено на 28.12.2026: и понатаму е така.", "Checked on 28 Dec 2026: still the case.") },
    24: { state: 'not', note: t("Оваа недела не беше на ред. Претходно (18.12.2026): исто.", "Not this week’s turn. Earlier (18.12.2026): same.") },
    25: { state: 'same', note: t("Проверено на 28.12.2026: и понатаму е така.", "Checked on 28 Dec 2026: still the case.") },
    26: { state: 'not', note: t("Оваа недела не беше на ред. Претходно (18.12.2026): исто.", "Not this week’s turn. Earlier (18.12.2026): same.") },
    27: { state: 'same', note: t("Проверено на 28.12.2026: и понатаму е така.", "Checked on 28 Dec 2026: still the case.") },
    28: { state: 'same', note: t("Проверено на 28.12.2026: и понатаму е така.", "Checked on 28 Dec 2026: still the case.") },
    29: { state: 'not', note: t("Оваа недела не беше на ред. Претходно (18.12.2026): променето.", "Not this week’s turn. Earlier (18.12.2026): changed.") },
    30: { state: 'same', note: t("Проверено на 28.12.2026: и понатаму е така.", "Checked on 28 Dec 2026: still the case.") },
    31: { state: 'same', note: t("Проверено на 28.12.2026: и понатаму е така.", "Checked on 28 Dec 2026: still the case.") },
    32: { state: 'not', note: t("Оваа недела не беше на ред.", "Not this week’s turn.") },
    33: { state: 'not', note: t("Оваа недела не беше на ред.", "Not this week’s turn.") },
    34: { state: 'not', note: t("Оваа недела не беше на ред.", "Not this week’s turn.") },
    35: { state: 'same', note: t("Проверено на 28.12.2026: известувањата на порталот за јавни набавки се отворени и износите и датумите се исти како во наодот. Во страниците, вестите и имињата на датотеките на opstinagpetrov.gov.mk и денес не најдовме спомнување на измената.", "Checked on 28 Dec 2026: the notices on the procurement portal were opened and the amounts and dates are as the finding says. We again found no mention of the amendment today in the pages, news or file names on opstinagpetrov.gov.mk.") },
    36: { state: 'not', note: t("Оваа недела не беше на ред.", "Not this week’s turn.") },
    37: { state: 'not', note: t("Оваа недела не беше на ред. Претходно (21.12.2026): променето.", "Not this week’s turn. Earlier (21.12.2026): changed.") },
    38: { state: 'not', note: t("Оваа недела не беше на ред.", "Not this week’s turn.") },
    39: { state: 'changed', note: t("Проверено на 28.12.2026: Поправен: три CSV-датотеки на страницата „Буџет“; на data.gov.mk општината е наведена, без збирки.", "Checked on 28 Dec 2026: Corrected: three CSV files on the “Budget” page; listed on data.gov.mk with no dataset.") },
    40: { state: 'same', note: t("Проверено на 28.12.2026: и понатаму е така.", "Checked on 28 Dec 2026: still the case.") },
    41: { state: 'changed', note: t("Проверено на 28.12.2026: службените е-адреси на советниците се на насловната, на страницата за Советот ги нема, а „Контакти на вработени“ е празна. Претходно (22.12.2026): не беа најдени.", "Checked on 28 Dec 2026: the councillors’ official e-mail addresses are on the home page, and are missing from the Council page, and the staff contacts page is empty. Earlier (22 Dec 2026): none were found.") },
    42: { state: 'same', note: t("Проверено на 28.12.2026: и понатаму е така.", "Checked on 28 Dec 2026: still the case.") },
  },
}
