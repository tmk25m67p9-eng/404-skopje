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
    1: { state: 'same', note: t("Проверено на 28.12.2026: петте датотеки (буџетот за 2026, трите изменувања и буџетот за 2025) се преземени: 66, 60, 61, 62 и 66 страници, ниту една со текст.", "Checked on 28 Dec 2026: the five files (2026 budget, three amendments, 2025 budget) were downloaded: 66, 60, 61, 62 and 66 pages, none with text.") },
    2: { state: 'same', note: t("Проверено на 28.12.2026: годишната сметка за 2025 (47 страници) нема текст на ниту една страница и е најновата на списокот.", "Checked on 28 Dec 2026: the 2025 annual account (47 pages) has no text on any page and is the newest on the list.") },
    3: { state: 'same', note: t("Проверено на 28.12.2026: насловот и понатаму вели „31.09.2026“, а извештајот (22 страници) е за 01.01 – 30.09.2026.", "Checked on 28 Dec 2026: the title still says “31.09.2026”; the report (22 pages) covers 01.01 – 30.09.2026.") },
    4: { state: 'not', note: t("Оваа недела не беше на ред. Претходно (18.12.2026): исто.", "Not this week’s turn. Earlier (18.12.2026): same.") },
    5: { state: 'not', note: t("Оваа недела не беше на ред. Претходно (18.12.2026): исто.", "Not this week’s turn. Earlier (18.12.2026): same.") },
    6: { state: 'not', note: t("Оваа недела не беше на ред. Претходно (21.12.2026): исто.", "Not this week’s turn. Earlier (21.12.2026): same.") },
    7: { state: 'same', note: t("Проверено на 28.12.2026: копчето не отвора ништо (проверено во прелистувач), адресата одговара 404, англиската и албанската страница имаат формулар, а „Граѓанска иницијатива“ води кон македонски формулар со код. Ништо не е пополнето.", "Checked on 28 Dec 2026: the button opens nothing (tried in a browser), the address answers 404, the English and Albanian pages have a form, and “Civic initiative” leads to a Macedonian form with a code. Nothing was filled in.") },
    8: { state: 'not', note: t("Оваа недела не беше на ред. Претходно (18.12.2026): исто.", "Not this week’s turn. Earlier (18.12.2026): same.") },
    9: { state: 'same', note: t("Проверено на 28.12.2026: страницата одговара 404; од 64 линкови кон истиот сајт на насловната само овој не се отвора.", "Checked on 28 Dec 2026: the page answers 404; of 64 links to the same site on the home page only this one does not open.") },
    10: { state: 'same', note: t("Проверено на 28.12.2026: 13 од 32 слики без alt, 6 со празен; 13 линкови и едно копче без име.", "Checked on 28 Dec 2026: 13 of 32 images without alt, 6 with an empty one; 13 links and one button without a name.") },
    11: { state: 'same', note: t("Проверено на 28.12.2026: насловната прекршува 9 правила, четири други страници (градоначалник, Совет, вести, контакт) 7 до 8.", "Checked on 28 Dec 2026: the home page fails 9 rules; four other pages (mayor, Council, news, contact) 7 to 8.") },
    12: { state: 'not', note: t("Оваа недела не беше на ред. Претходно (18.12.2026): исто.", "Not this week’s turn. Earlier (18.12.2026): same.") },
    13: { state: 'not', note: t("Оваа недела не беше на ред. Претходно (18.12.2026): исто.", "Not this week’s turn. Earlier (18.12.2026): same.") },
    14: { state: 'not', note: t("Оваа недела не беше на ред. Претходно (18.12.2026): исто.", "Not this week’s turn. Earlier (18.12.2026): same.") },
    15: { state: 'same', note: t("Проверено на 28.12.2026: насловната не испраќа ниту една од четирите заштитни поставки.", "Checked on 28 Dec 2026: the home page sends none of the four protective settings.") },
    16: { state: 'not', note: t("Оваа недела не беше на ред. Претходно (18.12.2026): исто.", "Not this week’s turn. Earlier (18.12.2026): same.") },
    17: { state: 'not', note: t("Оваа недела не беше на ред. Претходно (18.12.2026): не е проверено.", "Not this week’s turn. Earlier (18.12.2026): not checked.") },
    18: { state: 'not', note: t("Оваа недела не беше на ред.", "Not this week’s turn.") },
    19: { state: 'same', note: t("Проверено на 28.12.2026: известувањата на порталот за јавни набавки се отворени и износите и датумите се исти како во наодот. Пребарувањето на skopje.gov.mk за „анекс“ и денес не враќа резултати, па не е утврдено дали измената е објавена таму.", "Checked on 28 Dec 2026: the notices on the procurement portal were opened and the amounts and dates are as the finding says. The search on skopje.gov.mk for “annex” still returns nothing today, so whether the amendment is published there is not established.") },
    20: { state: 'not', note: t("Оваа недела не беше на ред. Претходно (21.12.2026): не е проверено.", "Not this week’s turn. Earlier (21.12.2026): not checked.") },
    21: { state: 'changed', note: t("Проверено на 28.12.2026: службеното лице е наведено со име и е-пошта на страницата „Контакт“; полето за телефон е празно, а список на информации не најдовме.", "Checked on 28 Dec 2026: the officer is named with an e-mail on the “Contact” page; the telephone field is empty and we found no list of information.") },
    22: { state: 'same', note: t("Проверено на 28.12.2026: формуларот „Внатрешна контрола“ бара име, презиме, телефон, е-пошта, број на документ и порака и не наведува тело надвор од Градот.", "Checked on 28 Dec 2026: the “Internal control” form asks for name, surname, telephone, e-mail, document number and message and names no body outside the City.") },
    23: { state: 'changed', note: t("Проверено на 28.12.2026: двата сајта што претходно не можеа да се прочитаат („Јосип Броз Тито“ и „Кочо Рацин“) сега се отвораат и на прочитаните страници нема контакт. Без контакт се 18 од 22 училишта, две го имаат, едно делумно, а едно не можеше да се прочита.", "Checked on 28 Dec 2026: the two sites that could not be read before (Josip Broz Tito and Koco Racin) now open, with no contact on the pages read. 18 of 22 schools have no contact found, two have it, one in part, one could not be read.") },
  },
}
