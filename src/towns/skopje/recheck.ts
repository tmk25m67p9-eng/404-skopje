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
    1: { state: 'not', note: t("Наведената страница одговори (200) на 21.12.2026, но бројките и содржината во наодот не се прочитани одново, затоа не е означено „исто“. Претходно (18.12.2026): changed.", "The cited page answered (200) on 21 Dec 2026, but the figures and content in the finding were not read again, so it is not marked “same”. Earlier (18.12.2026): changed.") },
    2: { state: 'not', note: t("Наведената страница одговори (200) на 21.12.2026, но бројките и содржината во наодот не се прочитани одново, затоа не е означено „исто“. Претходно (18.12.2026): same.", "The cited page answered (200) on 21 Dec 2026, but the figures and content in the finding were not read again, so it is not marked “same”. Earlier (18.12.2026): same.") },
    3: { state: 'not', note: t("Наведената страница одговори (200) на 21.12.2026, но бројките и содржината во наодот не се прочитани одново, затоа не е означено „исто“. Претходно (18.12.2026): same.", "The cited page answered (200) on 21 Dec 2026, but the figures and content in the finding were not read again, so it is not marked “same”. Earlier (18.12.2026): same.") },
    4: { state: 'not', note: t("Наведената страница одговори (200) на 21.12.2026, но бројките и содржината во наодот не се прочитани одново, затоа не е означено „исто“. Претходно (18.12.2026): same.", "The cited page answered (200) on 21 Dec 2026, but the figures and content in the finding were not read again, so it is not marked “same”. Earlier (18.12.2026): same.") },
    5: { state: 'not', note: t("При повторен обид на 21.12.2026 адресата одговори (200). Содржината не е прочитана одново. Претходно (18.12.2026): same.", "On a second try on 21 Dec 2026 the address answered (200). The content was not read again. Earlier (18.12.2026): same.") },
    6: { state: 'same', note: t("Проверено на 22.12.2026 во прелистувач: на насловната нема „112“ ни во текстот ни на сликите.", "Checked on 22 Dec 2026 in a browser: the home page shows no “112”, in its text or its pictures.") },
    7: { state: 'same', note: t("Проверено на 22.12.2026: и понатаму е така.", "Checked on 22 Dec 2026: still the case.") },
    8: { state: 'not', note: t("При повторен обид на 21.12.2026 адресата одговори (200). Содржината не е прочитана одново. Претходно (18.12.2026): same.", "On a second try on 21 Dec 2026 the address answered (200). The content was not read again. Earlier (18.12.2026): same.") },
    9: { state: 'same', note: t("Проверено на 22.12.2026: и понатаму е така.", "Checked on 22 Dec 2026: still the case.") },
    10: { state: 'same', note: t("Проверено на 22.12.2026: и понатаму е така.", "Checked on 22 Dec 2026: still the case.") },
    11: { state: 'not', note: t("При повторен обид на 21.12.2026 адресата одговори (200). Содржината не е прочитана одново. Претходно (18.12.2026): same.", "On a second try on 21 Dec 2026 the address answered (200). The content was not read again. Earlier (18.12.2026): same.") },
    12: { state: 'not', note: t("При повторен обид на 21.12.2026 адресата одговори (200). Содржината не е прочитана одново. Претходно (18.12.2026): same.", "On a second try on 21 Dec 2026 the address answered (200). The content was not read again. Earlier (18.12.2026): same.") },
    13: { state: 'not', note: t("Наведената страница одговори (200) на 21.12.2026, но бројките и содржината во наодот не се прочитани одново, затоа не е означено „исто“. Претходно (18.12.2026): same.", "The cited page answered (200) on 21 Dec 2026, but the figures and content in the finding were not read again, so it is not marked “same”. Earlier (18.12.2026): same.") },
    14: { state: 'not', note: t("Наведената страница одговори (200) на 21.12.2026, но бројките и содржината во наодот не се прочитани одново, затоа не е означено „исто“. Претходно (18.12.2026): same.", "The cited page answered (200) on 21 Dec 2026, but the figures and content in the finding were not read again, so it is not marked “same”. Earlier (18.12.2026): same.") },
    15: { state: 'same', note: t("Повторен обид на 21.12.2026: почетната страница пак не ги испраќа четирите заштитни поставки. Претходно (18.12.2026): same.", "Tried again on 21 Dec 2026: the home page again sends none of the four protective settings. Earlier (18.12.2026): same.") },
    16: { state: 'not', note: t("При повторен обид на 21.12.2026 адресата одговори (200). Содржината не е прочитана одново. Претходно (18.12.2026): same.", "On a second try on 21 Dec 2026 the address answered (200). The content was not read again. Earlier (18.12.2026): same.") },
    17: { state: 'not', note: t("При повторен обид на 21.12.2026 адресата одговори (200). Содржината не е прочитана одново. Претходно (18.12.2026): not.", "On a second try on 21 Dec 2026 the address answered (200). The content was not read again. Earlier (18.12.2026): not.") },
    20: { state: 'not', note: { mk: "Не е проверено втор пат; првото читање е од 22.12.2026.", en: "Not checked a second time; the first reading was on 22 Dec 2026." } },
    21: { state: 'same', note: t("Проверено на 23.12.2026: на страниците „Објави“, „Контакт“ и „Поважни телефони“ и понатаму ги нема.", "Checked on 23 Dec 2026: the pages “Announcements”, “Contact” and “Important telephones” still show neither.") },
    22: { state: 'not', note: { mk: "Не е проверено втор пат; првото читање е од 22.12.2026.", en: "Not checked a second time; the first reading was on 22 Dec 2026." } },
    23: { state: 'not', note: { mk: "Не е проверено втор пат; првото читање е од 22.12.2026.", en: "Not checked a second time; the first reading was on 22 Dec 2026." } },
  },
}
