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
    1: { state: 'fixed', note: t("Проверено на 28.12.2026: блокот го нема во кодот на насловната.", "Checked on 28 Dec 2026: the block is not in the home page’s code.") },
    2: { state: 'not', note: t("Проверено на 28.12.2026: старата адреса и понатаму не го испраќа целиот синџир на сертификатот, а новата го испраќа. Бројот на адреси за е-пошта (29) не е потврден: на три страници изброивме 21. Претходно (20.12.2026): прво читање.", "Checked on 28 Dec 2026: the old address still does not send the full certificate chain, and the new one does. The number of e-mail addresses (29) is not confirmed: we counted 21 on three pages. Earlier (20.12.2026): first reading.") },
    3: { state: 'not', note: t("Проверено на 28.12.2026: ниедно од барањата на новиот сајт не доби „503“. Повремена појава не може да се потврди со тоа. Претходно (20.12.2026): прво читање.", "Checked on 28 Dec 2026: none of the requests to the new site got “503”. That does not settle an occasional fault. Earlier (20.12.2026): first reading.") },
    4: { state: 'not', note: t("Оваа недела не беше на ред. Претходно (20.12.2026): не е проверено.", "Not this week’s turn. Earlier (20.12.2026): not checked.") },
    5: { state: 'not', note: t("Оваа недела не беше на ред. Претходно (20.12.2026): не е проверено.", "Not this week’s turn. Earlier (20.12.2026): not checked.") },
    7: { state: 'same', note: t("Проверено на 28.12.2026: и понатаму е така.", "Checked on 28 Dec 2026: still the case.") },
    8: { state: 'changed', note: t("Проверено на 28.12.2026: Поправен: пребарувањето враќа 167 објави; записник од седница на Советот не најдовме.", "Checked on 28 Dec 2026: Corrected: the search returns 167 posts; no minutes of a Council session found.") },
    9: { state: 'not', note: t("Оваа недела не беше на ред. Претходно (20.12.2026): не е проверено.", "Not this week’s turn. Earlier (20.12.2026): not checked.") },
    10: { state: 'not', note: t("Оваа недела не беше на ред. Претходно (20.12.2026): не е проверено.", "Not this week’s turn. Earlier (20.12.2026): not checked.") },
    11: { state: 'same', note: t("Проверено на 28.12.2026: 189 договори, вкупно 1.507.292.511 денари; патишта 504,9, згради 390,7, осветлување 255,2 милиони; еден договор од 27,1 милиони е означен како раскинат.", "Checked on 28 Dec 2026: 189 contracts, 1,507,292,511 denars in all; roads 504.9, buildings 390.7, lighting 255.2 million; one contract of 27.1 million is marked terminated.") },
    12: { state: 'same', note: t("Проверено на 28.12.2026: и понатаму е така.", "Checked on 28 Dec 2026: still the case.") },
    13: { state: 'changed', note: t("Проверено на 28.12.2026: Поправен: 64 од 76 слики-линкови немаат име.", "Checked on 28 Dec 2026: Corrected: 64 of 76 picture links have no name.") },
    14: { state: 'same', note: t("Проверено на 28.12.2026, само со тастатура, по скрипта: наодот и понатаму важи, со 13 линкови под трите менија.", "Checked on 28 Dec 2026, keyboard only, by script: the finding still holds, with 13 links under the three menus.") },
    15: { state: 'same', note: t("Проверено на 28.12.2026: и понатаму е така.", "Checked on 28 Dec 2026: still the case.") },
    16: { state: 'fixed', note: t("Проверено на 28.12.2026: прикриената скрипта ја нема на насловната и на уште пет страници (гласници, буџети, контакти, „Пријавете проблем“, јавни набавки).", "Checked on 28 Dec 2026: the disguised script is not on the home page or the five other pages (gazettes, budgets, contacts, report a problem, public procurement).") },
    20: { state: 'not', note: t("Оваа недела не беше на ред.", "Not this week’s turn.") },
    21: { state: 'not', note: t("Оваа недела не беше на ред.", "Not this week’s turn.") },
    22: { state: 'not', note: t("Оваа недела не беше на ред.", "Not this week’s turn.") },
    23: { state: 'same', note: t("Проверено на 28.12.2026: известувањата на порталот за јавни набавки се отворени и износите и датумите се исти како во наодот. Во резултатите од пребарувањето на opstinakiselavoda.gov.mk за „анекс“ и „измена на договор“ и денес не најдовме спомнување на измената.", "Checked on 28 Dec 2026: the notices on the procurement portal were opened and the amounts and dates are as the finding says. Today too we found no mention of the amendment in the search results on opstinakiselavoda.gov.mk for “annex” and “contract amendment”.") },
    24: { state: 'not', note: t("Оваа недела не беше на ред.", "Not this week’s turn.") },
    25: { state: 'not', note: t("Оваа недела не беше на ред.", "Not this week’s turn.") },
    26: { state: 'not', note: t("Оваа недела не беше на ред.", "Not this week’s turn.") },
    27: { state: 'changed', note: t("Проверено на 28.12.2026: Поправен: општината е на data.gov.mk, без ниту една збирка.", "Checked on 28 Dec 2026: Corrected: listed on data.gov.mk with no dataset.") },
    28: { state: 'same', note: t("Проверено на 28.12.2026: и понатаму е така.", "Checked on 28 Dec 2026: still the case.") },
    29: { state: 'changed', note: t("Проверено на 28.12.2026: Поправен: прашања и одговори има на „Дискусии“ од 2015 до февруари 2022; понови не најдовме.", "Checked on 28 Dec 2026: Corrected: questions and answers are on “Discussions” from 2015 to February 2022; none newer found.") },
    30: { state: 'not', note: t("Оваа недела не беше на ред. Претходно (20.12.2026): не е проверено.", "Not this week’s turn. Earlier (20.12.2026): not checked.") },
    31: { state: 'same', note: t("Проверено на 28.12.2026: и понатаму е така.", "Checked on 28 Dec 2026: still the case.") },
    32: { state: 'partly', note: t("Проверено на 28.12.2026: ГИС порталот се отвори во прелистувач. Линкот до станицата за квалитет на воздухот пак дава „404“.", "Checked on 28 Dec 2026: the GIS portal opened in a browser. The air-station link still gives “404”.") },
    33: { state: 'same', note: t("Проверено на 28.12.2026: и понатаму е така.", "Checked on 28 Dec 2026: still the case.") },
    34: { state: 'same', note: t("Проверено на 28.12.2026: и понатаму е така.", "Checked on 28 Dec 2026: still the case.") },
  },
}
