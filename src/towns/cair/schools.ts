import type { SchoolDuty } from '../../town/types'

/** Schools and kindergartens (read 22 Dec 2026): the municipality’s profile of each, and the menu, documents and contact pages of each website that opened.
 * No file was opened. “unchecked” does not mean missing. The primary-education articles do not cover kindergartens. No names are copied. */
export const SCHOOL_DUTIES: (SchoolDuty & { cells: SchoolDuty['cells'] })[] = [
 {
  "id": "site",
  "basis": {
   "mk": "Законот за слободен пристап до информации од јавен карактер, чл. 10(1)",
   "en": "Law on Free Access to Public Information, Art. 10(1)"
  },
  "short": {
   "mk": "Веб-страница",
   "en": "Website"
  },
  "what": {
   "mk": "Основни податоци за контакт, вклучително веб-страница",
   "en": "Basic contact data, including a website"
  },
  "cells": {
   "oou-imri-elezi": {
    "s": "present",
    "note": {
     "mk": "Има своја веб-страница (imrielezi.edu.mk); страницата за образование на општината не води до неа.",
     "en": "It has its own website (imrielezi.edu.mk); the municipality’s education page does not link to it."
    }
   },
   "oou-ismail-qemali": {
    "s": "present",
    "note": {
     "mk": "Има своја веб-страница.",
     "en": "It has its own website."
    }
   },
   "oou-tefejjuz": {
    "s": "unchecked",
    "note": {
     "mk": "Адресата tefeyyuz.edu.mk ја наведуваат други училишта, но страницата не се отвори ни во прелистувач (22.12.2026).",
     "en": "The address tefeyyuz.edu.mk is linked by other schools, but the page did not open even in a browser (22 Dec 2026)."
    }
   },
   "oou-vasil-glavinov": {
    "s": "present",
    "note": {
     "mk": "Има своја веб-страница (vasilglavinov.edu.mk); страницата за образование на општината не води до неа.",
     "en": "It has its own website (vasilglavinov.edu.mk); the municipality’s education page does not link to it."
    }
   },
   "oou-jashar-bej": {
    "s": "present",
    "note": {
     "mk": "Има своја веб-страница (jasharbejshkupi.edu.mk, без безбедна врска); страницата за образование на општината не води до неа.",
     "en": "It has its own website (jasharbejshkupi.edu.mk, with no secure connection); the municipality’s education page does not link to it."
    }
   },
   "oou-hasan-prishtina": {
    "s": "present",
    "note": {
     "mk": "Има своја веб-страница (hasanprishtina.edu.mk); страницата за образование на општината не води до неа.",
     "en": "It has its own website (hasanprishtina.edu.mk); the municipality’s education page does not link to it."
    }
   },
   "oou-kongresi": {
    "s": "unchecked",
    "note": {
     "mk": "Адресата kongresimanastirit.edu.mk, што ја наведуваат други училишта, не одговори на 22.12.2026.",
     "en": "The address kongresimanastirit.edu.mk, which other schools link to, did not answer on 22 Dec 2026."
    }
   },
   "kg-fidani": {
    "s": "present",
    "note": {
     "mk": "Има своја веб-страница.",
     "en": "It has its own website."
    }
   },
   "kg-snezhana": {
    "s": "present",
    "note": {
     "mk": "Има своја веб-страница.",
     "en": "It has its own website."
    }
   }
  }
 },
 {
  "id": "email",
  "basis": {
   "mk": "Законот за слободен пристап до информации од јавен карактер, чл. 10(1)",
   "en": "Law on Free Access to Public Information, Art. 10(1)"
  },
  "short": {
   "mk": "Службена е-пошта",
   "en": "Official e-mail"
  },
  "what": {
   "mk": "Службена е-пошта како контакт",
   "en": "An official e-mail as the contact"
  },
  "cells": {
   "oou-imri-elezi": {
    "s": "partly",
    "note": {
     "mk": "Контактната страница дава сандаче на hotmail.com; општината наведува адреса на schools.mk.",
     "en": "The contact page gives a hotmail.com mailbox; the municipality gives a schools.mk address."
    }
   },
   "oou-ismail-qemali": {
    "s": "present",
    "note": {
     "mk": "Е-пошта на свој домен (info@ismailqemali.edu.mk), наведена и кај општината.",
     "en": "An e-mail on its own domain (info@ismailqemali.edu.mk), also given by the municipality."
    }
   },
   "oou-tefejjuz": {
    "s": "present",
    "note": {
     "mk": "Општината наведува е-пошта на свој домен (info@tefeyyuz.edu.mk); сајтот не се отвори.",
     "en": "The municipality gives an e-mail on the school’s own domain (info@tefeyyuz.edu.mk); the site did not open."
    }
   },
   "oou-vasil-glavinov": {
    "s": "present",
    "note": {
     "mk": "Е-пошта на свој домен (info@vasilglavinov.edu.mk); до неа и сандаче на yahoo.com.",
     "en": "An e-mail on its own domain (info@vasilglavinov.edu.mk); beside it a yahoo.com mailbox."
    }
   },
   "oou-jashar-bej": {
    "s": "partly",
    "note": {
     "mk": "Општината наведува сандаче на yahoo.com; контактната страница на училиштето е празна.",
     "en": "The municipality gives a yahoo.com mailbox; the school’s own contact page is empty."
    }
   },
   "oou-hasan-prishtina": {
    "s": "present",
    "note": {
     "mk": "Е-пошта на свој домен (info@hasanprishtina.edu.mk).",
     "en": "An e-mail on its own domain (info@hasanprishtina.edu.mk)."
    }
   },
   "oou-kongresi": {
    "s": "partly",
    "note": {
     "mk": "Општината наведува сандаче на hotmail.com; сајтот на училиштето не одговори.",
     "en": "The municipality gives a hotmail.com mailbox; the school’s site did not answer."
    }
   },
   "kg-fidani": {
    "s": "present",
    "note": {
     "mk": "Е-пошта на свој домен (contact@fidani.edu.mk).",
     "en": "An e-mail on its own domain (contact@fidani.edu.mk)."
    }
   },
   "kg-snezhana": {
    "s": "unchecked",
    "note": {
     "mk": "Видот на е-поштата не е проверен.",
     "en": "The kind of e-mail address was not checked."
    }
   }
  }
 },
 {
  "id": "officer",
  "basis": {
   "mk": "Законот за слободен пристап до информации од јавен карактер, чл. 10(1)",
   "en": "Law on Free Access to Public Information, Art. 10(1)"
  },
  "short": {
   "mk": "Службено лице за информации",
   "en": "Information officer"
  },
  "what": {
   "mk": "Контакт на службеното лице за информации",
   "en": "Contact of the information officer"
  },
  "cells": {
   "oou-imri-elezi": {
    "s": "missing",
    "note": {
     "mk": "Не е пронајдено во менито и на страниците за документи и контакт.",
     "en": "Not found in the menu or on the documents and contact pages."
    }
   },
   "oou-ismail-qemali": {
    "s": "missing",
    "note": {
     "mk": "Не е пронајдено на отворените главни страници.",
     "en": "Not found on the main pages that were opened."
    }
   },
   "oou-tefejjuz": {
    "s": "unchecked",
    "note": {
     "mk": "Сајтот не се отвори на 22.12.2026.",
     "en": "The site did not open on 22 Dec 2026."
    }
   },
   "oou-vasil-glavinov": {
    "s": "missing",
    "note": {
     "mk": "Не е пронајдено во менито и на страниците за документи и контакт.",
     "en": "Not found in the menu or on the documents and contact pages."
    }
   },
   "oou-jashar-bej": {
    "s": "missing",
    "note": {
     "mk": "Не е пронајдено во менито и на страниците за документи и контакт.",
     "en": "Not found in the menu or on the documents and contact pages."
    }
   },
   "oou-hasan-prishtina": {
    "s": "present",
    "note": {
     "mk": "Страницата „Информации од јавен карактер“ наведува службено лице со телефон и е-пошта и нуди образец за барање.",
     "en": "The page “Information of public character” names an officer with telephone and e-mail and offers a request form."
    }
   },
   "oou-kongresi": {
    "s": "unchecked",
    "note": {
     "mk": "Сајтот не се отвори на 22.12.2026.",
     "en": "The site did not open on 22 Dec 2026."
    }
   },
   "kg-fidani": {
    "s": "missing",
    "note": {
     "mk": "Не е пронајдено на отворените главни страници.",
     "en": "Not found on the main pages that were opened."
    }
   },
   "kg-snezhana": {
    "s": "present",
    "note": {
     "mk": "Контактната страница наведува службено лице за информации.",
     "en": "The contact page names an information officer."
    }
   }
  }
 },
 {
  "id": "list",
  "basis": {
   "mk": "Законот за слободен пристап до информации од јавен карактер, чл. 9",
   "en": "Law on Free Access to Public Information, Art. 9"
  },
  "short": {
   "mk": "Листа на информации",
   "en": "List of information"
  },
  "what": {
   "mk": "Листа на информации со кои располага",
   "en": "A list of the information it holds"
  },
  "cells": {
   "oou-imri-elezi": {
    "s": "missing",
    "note": {
     "mk": "Не е пронајдено во менито и на страниците за документи и контакт.",
     "en": "Not found in the menu or on the documents and contact pages."
    }
   },
   "oou-ismail-qemali": {
    "s": "missing",
    "note": {
     "mk": "Не е пронајдено на отворените главни страници.",
     "en": "Not found on the main pages that were opened."
    }
   },
   "oou-tefejjuz": {
    "s": "unchecked",
    "note": {
     "mk": "Сајтот не се отвори на 22.12.2026.",
     "en": "The site did not open on 22 Dec 2026."
    }
   },
   "oou-vasil-glavinov": {
    "s": "missing",
    "note": {
     "mk": "Не е пронајдено во менито и на страниците за документи и контакт.",
     "en": "Not found in the menu or on the documents and contact pages."
    }
   },
   "oou-jashar-bej": {
    "s": "missing",
    "note": {
     "mk": "Не е пронајдено во менито и на страниците за документи и контакт.",
     "en": "Not found in the menu or on the documents and contact pages."
    }
   },
   "oou-hasan-prishtina": {
    "s": "missing",
    "note": {
     "mk": "Страницата „Информации од јавен карактер“ објаснува како се бара информација, но нема листа.",
     "en": "The page “Information of public character” explains how to ask, but has no list."
    }
   },
   "oou-kongresi": {
    "s": "unchecked",
    "note": {
     "mk": "Сајтот не се отвори на 22.12.2026.",
     "en": "The site did not open on 22 Dec 2026."
    }
   },
   "kg-fidani": {
    "s": "missing",
    "note": {
     "mk": "Не е пронајдено на отворените главни страници.",
     "en": "Not found on the main pages that were opened."
    }
   },
   "kg-snezhana": {
    "s": "unchecked",
    "note": {
     "mk": "Не е проверено.",
     "en": "Not checked."
    }
   }
  }
 },
 {
  "id": "program",
  "basis": {
   "mk": "Законот за основното образование, чл. 33(1)",
   "en": "Law on Primary Education, Art. 33(1)"
  },
  "short": {
   "mk": "Годишна програма",
   "en": "Annual programme"
  },
  "what": {
   "mk": "Годишна програма за работа",
   "en": "The annual work programme"
  },
  "cells": {
   "oou-imri-elezi": {
    "s": "partly",
    "note": {
     "mk": "Најновата годишна програма на страницата за документи е за 2024/2025.",
     "en": "The newest annual programme on the documents page is for 2024/2025."
    }
   },
   "oou-ismail-qemali": {
    "s": "missing",
    "note": {
     "mk": "Страницата за документи на сајтот е празна (22.12.2026).",
     "en": "The site’s documents page is empty (22 Dec 2026)."
    }
   },
   "oou-tefejjuz": {
    "s": "unchecked",
    "note": {
     "mk": "Сајтот не се отвори на 22.12.2026.",
     "en": "The site did not open on 22 Dec 2026."
    }
   },
   "oou-vasil-glavinov": {
    "s": "partly",
    "note": {
     "mk": "Најновата годишна програма на страницата за документи е за 2021/2022.",
     "en": "The newest annual programme on the documents page is for 2021/2022."
    }
   },
   "oou-jashar-bej": {
    "s": "missing",
    "note": {
     "mk": "Не е пронајдена на страницата „Dokumenta“.",
     "en": "Not found on the “Dokumenta” page."
    }
   },
   "oou-hasan-prishtina": {
    "s": "present",
    "note": {
     "mk": "Објавена е годишната програма за 2025/2026, а и за претходните години; датотеките не се отворени.",
     "en": "The annual programme for 2025/2026 is published, with those of earlier years; the files were not opened."
    }
   },
   "oou-kongresi": {
    "s": "unchecked",
    "note": {
     "mk": "Сајтот не се отвори на 22.12.2026.",
     "en": "The site did not open on 22 Dec 2026."
    }
   },
   "kg-fidani": {
    "s": "partly",
    "note": {
     "mk": "Најновата годишна програма во менито е за 2023/24.",
     "en": "The newest annual programme in the menu is for 2023/24."
    }
   },
   "kg-snezhana": {
    "s": "partly",
    "note": {
     "mk": "Најновата годишна програма на страницата е за 2021–2022.",
     "en": "The newest annual programme on the page is for 2021–2022."
    }
   }
  }
 },
 {
  "id": "accounts",
  "basis": {
   "mk": "Законот за основното образование, чл. 130(1)",
   "en": "Law on Primary Education, Art. 130(1)"
  },
  "short": {
   "mk": "Финансиски план и завршна сметка",
   "en": "Financial plan and final account"
  },
  "what": {
   "mk": "Финансиски план и завршна сметка",
   "en": "Financial plan and final account"
  },
  "cells": {
   "oou-imri-elezi": {
    "s": "partly",
    "note": {
     "mk": "Последната завршна сметка и финансиски извештај се за 2023 година.",
     "en": "The newest final account and financial report are for 2023."
    }
   },
   "oou-ismail-qemali": {
    "s": "missing",
    "note": {
     "mk": "Страницата за документи на сајтот е празна (22.12.2026).",
     "en": "The site’s documents page is empty (22 Dec 2026)."
    }
   },
   "oou-tefejjuz": {
    "s": "unchecked",
    "note": {
     "mk": "Сајтот не се отвори на 22.12.2026.",
     "en": "The site did not open on 22 Dec 2026."
    }
   },
   "oou-vasil-glavinov": {
    "s": "partly",
    "note": {
     "mk": "Последниот биланс на приходи и расходи е за 2020 година.",
     "en": "The newest balance of revenue and spending is for 2020."
    }
   },
   "oou-jashar-bej": {
    "s": "partly",
    "note": {
     "mk": "Има обрасци на завршната сметка за 2024 и 2023 година; за 2025 нема, а финансиски план не најдовме.",
     "en": "There are final-account forms for 2024 and 2023; none for 2025, and we found no financial plan."
    }
   },
   "oou-hasan-prishtina": {
    "s": "partly",
    "note": {
     "mk": "Последниот биланс на приходи и расходи е за 2024, а финансискиот план за 2022 година.",
     "en": "The newest balance of revenue and spending is for 2024, the newest financial plan for 2022."
    }
   },
   "oou-kongresi": {
    "s": "unchecked",
    "note": {
     "mk": "Сајтот не се отвори на 22.12.2026.",
     "en": "The site did not open on 22 Dec 2026."
    }
   },
   "kg-fidani": {
    "s": "missing",
    "note": {
     "mk": "Не најдовме финансиски план ни завршна сметка во менито и на страниците на сајтот.",
     "en": "We found no financial plan or final account in the menu or among the site’s pages."
    }
   },
   "kg-snezhana": {
    "s": "partly",
    "note": {
     "mk": "Има завршни сметки за 2025; страницата за финансиски план е празна.",
     "en": "Final accounts for 2025 are there; the financial plan page is empty."
    }
   }
  }
 }
]
