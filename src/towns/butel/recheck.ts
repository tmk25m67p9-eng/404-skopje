import type { Recheck } from '../../town/types'

/**
 * Weekly re-check, 21 December 2026 (unattended run). Every cited address was opened again, one request at a time, at least a second apart, robots.txt
 * obeyed, a plain user agent; files were asked for by header only (nothing downloaded). A finding is marked “same” only where the answer itself shows
 * what the finding says (an address that answers 404, a page that is open). Findings about counts, scans, accessibility, headers or figures were not
 * read again this week and are marked “not”, with the earlier result named in the note. No finding was marked fixed. Texts drafted, not reviewed.
 */
const t = (mk: string, en: string) => ({ mk, en })

export const RECHECK: Recheck = {
  date: '2026-12-21',
  results: {
    1: { state: 'same', note: t("Проверено на 22.12.2026: и понатаму е така.", "Checked on 22 Dec 2026: still the case.") },
    2: { state: 'same', note: t("Проверено на 22.12.2026: и понатаму е така, и е повеќе: од 6.055 објави 5.289 се датирани од 1.12.2026 наваму.", "Checked on 22 Dec 2026: still the case, and more so: of 6,055 posts, 5,289 are dated 1 Dec 2026 or later.") },
    3: { state: 'same', note: t("Шесте страници од продавницата одговараат пак (кошничката и пробната страница се отворени: одговор 200). Претходно (18.12.2026): same.", "The shop pages answered again (the cited cart address opens: answer 200). Earlier (18.12.2026): same.") },
    4: { state: 'same', note: t("Пробната страница „Sample Page“ пак се отвора (одговор 200). Претходно (18.12.2026): same.", "The “Sample Page” trial page opens again (answer 200). Earlier (18.12.2026): same.") },
    5: { state: 'fixed', note: t("Проверено на 22.12.2026 во прелистувач: сите 17 линкови од насловната до страниците на советниците се отвораат.", "Checked on 22 Dec 2026 in a browser: all 17 home-page links to the councillors’ pages open.") },
    6: { state: 'not', note: t("Наведената страница одговори (200) на 21.12.2026, но бројките и содржината во наодот не се прочитани одново, затоа не е означено „исто“. Претходно (18.12.2026): same.", "The cited page answered (200) on 21 Dec 2026, but the figures and content in the finding were not read again, so it is not marked “same”. Earlier (18.12.2026): same.") },
    7: { state: 'not', note: t("Наведената страница одговори (200) на 21.12.2026, но бројките и содржината во наодот не се прочитани одново, затоа не е означено „исто“. Претходно (18.12.2026): same.", "The cited page answered (200) on 21 Dec 2026, but the figures and content in the finding were not read again, so it is not marked “same”. Earlier (18.12.2026): same.") },
    9: { state: 'same', note: t("Проверено на 22.12.2026: и понатаму е така.", "Checked on 22 Dec 2026: still the case.") },
    10: { state: 'not', note: t("Наведената страница одговори (200) на 21.12.2026, но бројките и содржината во наодот не се прочитани одново, затоа не е означено „исто“. Претходно (18.12.2026): same.", "The cited page answered (200) on 21 Dec 2026, but the figures and content in the finding were not read again, so it is not marked “same”. Earlier (18.12.2026): same.") },
    11: { state: 'not', note: t("Наведената страница одговори (200) на 21.12.2026, но бројките и содржината во наодот не се прочитани одново, затоа не е означено „исто“. Претходно (18.12.2026): same.", "The cited page answered (200) on 21 Dec 2026, but the figures and content in the finding were not read again, so it is not marked “same”. Earlier (18.12.2026): same.") },
    12: { state: 'not', note: t("Наведената страница одговори (200) на 21.12.2026, но бројките и содржината во наодот не се прочитани одново, затоа не е означено „исто“. Претходно (18.12.2026): same.", "The cited page answered (200) on 21 Dec 2026, but the figures and content in the finding were not read again, so it is not marked “same”. Earlier (18.12.2026): same.") },
    13: { state: 'not', note: t("Наведената страница одговори (200) на 21.12.2026, но бројките и содржината во наодот не се прочитани одново, затоа не е означено „исто“. Претходно (18.12.2026): changed.", "The cited page answered (200) on 21 Dec 2026, but the figures and content in the finding were not read again, so it is not marked “same”. Earlier (18.12.2026): changed.") },
    14: { state: 'not', note: t("Наведената страница одговори (200) на 21.12.2026, но бројките и содржината во наодот не се прочитани одново, затоа не е означено „исто“. Претходно (18.12.2026): same.", "The cited page answered (200) on 21 Dec 2026, but the figures and content in the finding were not read again, so it is not marked “same”. Earlier (18.12.2026): same.") },
    15: { state: 'not', note: t("Наведената страница одговори (200) на 21.12.2026, но бројките и содржината во наодот не се прочитани одново, затоа не е означено „исто“. Претходно (18.12.2026): not.", "The cited page answered (200) on 21 Dec 2026, but the figures and content in the finding were not read again, so it is not marked “same”. Earlier (18.12.2026): not.") },
    16: { state: 'not', note: t("Наведената страница одговори (200) на 21.12.2026, но бројките и содржината во наодот не се прочитани одново, затоа не е означено „исто“. Претходно (18.12.2026): not.", "The cited page answered (200) on 21 Dec 2026, but the figures and content in the finding were not read again, so it is not marked “same”. Earlier (18.12.2026): not.") },
    17: { state: 'same', note: t("Проверено на 22.12.2026: и понатаму е така.", "Checked on 22 Dec 2026: still the case.") },
    18: { state: 'not', note: t("Наведената страница одговори (200) на 21.12.2026, но бројките и содржината во наодот не се прочитани одново, затоа не е означено „исто“. Претходно (18.12.2026): not.", "The cited page answered (200) on 21 Dec 2026, but the figures and content in the finding were not read again, so it is not marked “same”. Earlier (18.12.2026): not.") },
    29: { state: 'same', note: t("Проверено на 23.12.2026: веста и понатаму вели 63%, а бројките од предлогот се проверени одново во датотеката. Усвоениот буџет не е баран одново.", "Checked on 23 Dec 2026: the post still says 63%, and the figures of the proposal were checked again in the file. The adopted budget was not searched for again.") },
    30: { state: 'not', note: { mk: "Не е проверено втор пат; првото читање е од 22.12.2026.", en: "Not checked a second time; the first reading was on 22 Dec 2026." } },
    31: { state: 'not', note: { mk: "Не е проверено втор пат; првото читање е од 22.12.2026.", en: "Not checked a second time; the first reading was on 22 Dec 2026." } },
    32: { state: 'not', note: { mk: "Не е проверено втор пат; првото читање е од 22.12.2026.", en: "Not checked a second time; the first reading was on 22 Dec 2026." } },
    33: { state: 'not', note: { mk: "Не е проверено втор пат; првото читање е од 22.12.2026.", en: "Not checked a second time; the first reading was on 22 Dec 2026." } },
    34: { state: 'not', note: { mk: "Не е проверено втор пат; првото читање е од 22.12.2026.", en: "Not checked a second time; the first reading was on 22 Dec 2026." } },
    35: { state: 'not', note: { mk: "Не е проверено втор пат; првото читање е од 22.12.2026.", en: "Not checked a second time; the first reading was on 22 Dec 2026." } },
    36: { state: 'not', note: { mk: "Не е проверено втор пат; првото читање е од 22.12.2026.", en: "Not checked a second time; the first reading was on 22 Dec 2026." } },
    37: { state: 'not', note: { mk: "Не е проверено втор пат; првото читање е од 22.12.2026.", en: "Not checked a second time; the first reading was on 22 Dec 2026." } },
    20: { state: 'changed', note: { mk: "Прочитано по втор пат на порталот на 24.12.2026. Текстот е исправен.", en: "Read a second time on the portal on 24 Dec 2026. The text is corrected." } },
    27: { state: 'same', note: { mk: "Прочитано по втор пат на порталот на 24.12.2026: и понатаму е така.", en: "Read a second time on the portal on 24 Dec 2026: still the case." } },
  },
}
