/**
 * What was found on the website of the Municipality of Čair. Written 22 December 2026 from cair.gov.mk, read in an ordinary browser; NOT reviewed by anyone.
 * Numbers are permanent: register.ts, cards.json and the other files use them. No private individuals' names.
 */
import type { Findings } from '../../town/types'
import { AREAS } from './register'

export const FINDINGS: Findings = { ...{
 "scope": {
  "mk": "Сајтот на Општина Чаир (cair.gov.mk), проверен на 22 декември 2026. Секој наод има извор. Од сајтовите на училиштата и градинките се читани менијата и страниците со документи и контакти; датотеките не се отворени.",
  "en": "The website of the Municipality of Čair (cair.gov.mk), checked on 22 December 2026. Every finding has a source. On the schools’ and kindergartens’ own sites the menus and the documents and contact pages were read; no file was opened."
 },
 "key": [],
 "keyPhysical": [],
 "groups": [
  {
   "id": "money",
   "title": {
    "mk": "Пари",
    "en": "Money"
   },
   "items": [
    {
     "id": 2,
     "station": "budzet",
     "kind": "gap",
     "source": {
      "mk": "податоците што ги дава самиот сајт (список на објави и датотеки), 22.12.2026",
      "en": "the data the site itself gives out (its list of entries and files), 22 Dec 2026"
     },
     "href": "https://cair.gov.mk/cat_doc/llogaria-perfundimtare/",
     "what": {
      "mk": "Последната завршна сметка на сајтот е за 2023 година. За 2024 година, која требала да биде усвоена во 2025 година, не најдовме завршна сметка. Објавата за 2021 година нема датотека.",
      "en": "The newest final account on the site is for 2023. We found none for 2024, which was due to be adopted in 2025. The entry for 2021 has no file."
     }
    },
    {
     "id": 3,
     "station": "budzet",
     "kind": "gap",
     "source": {
      "mk": "датотеката преземена од сајтот и бројана, 21.12.2026",
      "en": "the file downloaded from the site and counted, 21 Dec 2026"
     },
     "href": "https://cair.gov.mk/wp-content/uploads/2024/06/Llogaria-perfundimtare-2023.pdf",
     "what": {
      "mk": "Последната објавена завршна сметка, за 2023 година, е скенирана: ниту една од 36-те страници нема текст. Скенирани се и четирите квартални извештаи за 2023 година (17 страници).",
      "en": "The newest published final account, for 2023, is a scan: none of its 36 pages has text. The four quarterly reports for 2023 are scans too (17 pages)."
     }
    },
    {
     "id": 4,
     "station": "budzet",
     "kind": "gap",
     "source": {
      "mk": "податоците што ги дава самиот сајт (список на објави и датотеки), 22.12.2026",
      "en": "the data the site itself gives out (its list of entries and files), 22 Dec 2026"
     },
     "href": "https://cair.gov.mk/cat_doc/tremujorshi/",
     "what": {
      "mk": "Единствените квартални финансиски извештаи што ги најдовме се четирите за 2023 година. За 2024, 2025 и 2026 година нема ниту еден.",
      "en": "The only quarterly financial reports we found are the four for 2023. There is none for 2024, 2025 or 2026."
     }
    },
    {
     "id": 15,
     "station": "budzet",
     "kind": "gap",
     "source": {
      "mk": "податоците што ги дава самиот сајт (список на објави и датотеки), 22.12.2026",
      "en": "the data the site itself gives out (its list of entries and files), 22 Dec 2026"
     },
     "href": "https://cair.gov.mk/cat_doc/furnizimet-publike/",
     "what": {
      "mk": "Страницата „Јавни набавки“ нема ништо ново од 25 октомври 2024 година, иако на порталот за јавни набавки се евидентирани договори на општината и во декември 2026.",
      "en": "The “Public procurement” page has nothing newer than 25 October 2024, although the procurement portal records contracts of the municipality as late as December 2026."
     }
    },
    {
     "id": 16,
     "station": "budzet",
     "kind": "gap",
     "source": {
      "mk": "податоците што ги дава самиот сајт (список на објави и датотеки), 22.12.2026",
      "en": "the data the site itself gives out (its list of entries and files), 22 Dec 2026"
     },
     "href": "https://cair.gov.mk/cat_doc/buxheti-qytetar/",
     "what": {
      "mk": "Не најдовме граѓански буџет (буџет објаснет со обични зборови) за 2025 и 2026 година. За 2024 година има објава, но на неа нема датотека: датотеката е во библиотеката на сајтот, а објавата не води до неа. Вкупниот износ во неа е ист како во буџетот (1.120.265.921 денар), но како „трансфери и донации“ се наведени 796.616.051 денар: толку се дотациите, трансферите и донациите од буџетот заедно со 81.026.338 денари пренесени пари.",
      "en": "We found no citizens’ budget (a budget explained in plain words) for 2025 or 2026. There is an entry for 2024, but it offers no file: the file is in the site’s media library and the entry does not link to it. Its total is the same as the budget’s (1,120,265,921 denars), but it gives 796,616,051 denars as “transfers and donations”: that is the budget’s grants, transfers and donations together with 81,026,338 denars of money carried over."
     }
    },
    {
     "id": 21,
     "station": "budzet",
     "kind": "record",
     "source": {
      "mk": "e-nabavki.gov.mk, 22.12.2026",
      "en": "e-nabavki.gov.mk, 22 Dec 2026"
     },
     "href": "https://e-nabavki.gov.mk/PublicAccess/home.aspx#/contracts/0",
     "what": {
      "mk": "На порталот за јавни набавки се објавени 264 договори на општината од 2023 година наваму, вкупно околу 1.286 милиони денари.",
      "en": "The procurement portal shows 264 contracts of the municipality since 2023, about 1,286 million denars in all."
     }
    },
    {
     "id": 22,
     "station": "budzet",
     "kind": "gap",
     "source": {
      "mk": "двете датотеки преземени од сајтот и бројани, 22.12.2026",
      "en": "both files downloaded from the site and counted, 22 Dec 2026"
     },
     "href": "https://cair.gov.mk/ova_doc/buxheti-i-komunes-cair-per-vitin-2026/",
     "what": {
      "mk": "Буџетот за 2026 година е објавен како скенирана слика: ниту една од 42-те страници нема текст, ни во македонската ни во албанската датотека.",
      "en": "The 2026 budget is published as a scanned picture: none of its 42 pages has text, in either the Macedonian or the Albanian file."
     }
    },
    {
     "id": 51,
     "station": "budzet",
     "kind": "gap",
     "source": {
      "mk": "податоците што ги дава самиот сајт и објавите отворени во прелистувач, 22.12.2026",
      "en": "the data the site itself gives out and the entries opened in a browser, 22 Dec 2026"
     },
     "href": "https://cair.gov.mk/ova_doc/buxheti-i-komunes-cair-per-vitin-2025/?lang=mk",
     "what": {
      "mk": "Повеќе објави меѓу финансиските документи немаат датотека, иако датотеката е во библиотеката на сајтот. Такви се буџетите за 2022 и 2024 година и завршната сметка за 2021 година, на двата јазика, и македонските објави за буџетите за 2025 и 2026 година; објавите на албански за 2025 и 2026 година ја нудат датотеката. Ни објавата „Годишен план“, во делот за образование, нема датотека.",
      "en": "Several entries among the financial documents offer no file, although the file is in the site’s media library. These are the budgets for 2022 and 2024 and the final account for 2021, in both languages, and the Macedonian entries for the 2025 and 2026 budgets; the Albanian entries for 2025 and 2026 do offer the file. Nor does the entry “Annual plan”, filed under Education."
     }
    },
    {
     "id": 53,
     "station": "budzet",
     "kind": "gap",
     "source": {
      "mk": "веста од 25.12.2025 и страниците 3, 6 и 40 од буџетот за 2026 година, споредени на 22.12.2026",
      "en": "the post of 25 Dec 2025 and pages 3, 6 and 40 of the 2026 budget, compared on 22 Dec 2026"
     },
     "href": "https://cair.gov.mk/sot-u-miratua-buxheti-i-komunes-se-cairit-per-vitin-2026-ne-vlere-prej-26-milione-euro/",
     "what": {
      "mk": "Веста за усвоениот буџет за 2026 година вели дека дотациите за градинките се 271.912.000 денари. Во усвоениот буџет дотациите за градинките се 162.075.116 денари, а сите средства за тековната работа на градинките се 209.719.316 денари. Вкупниот износ на буџетот во веста, 1.604.144.521 денар, е ист како во документот.",
      "en": "The news post about the adopted 2026 budget says the grants for kindergartens are 271,912,000 denars. In the adopted budget the grants for kindergartens are 162,075,116 denars, and all the money for running the kindergartens is 209,719,316 denars. The budget’s total in the post, 1,604,144,521 denars, is the same as in the document."
     }
    }
   ]
  },
  {
   "id": "decisions",
   "title": {
    "mk": "Службен гласник",
    "en": "Official gazette"
   },
   "items": [
    {
     "id": 1,
     "station": "sovet",
     "kind": "gap",
     "source": {
      "mk": "податоците што ги дава самиот сајт (список на објави и датотеки), 22.12.2026",
      "en": "the data the site itself gives out (its list of entries and files), 22 Dec 2026"
     },
     "href": "https://cair.gov.mk/cat_doc/publikime-ne-fleten-zyrtare/?lang=mk",
     "what": {
      "mk": "Службениот гласник на сајтот има големи празнини. За 2024 година постои категорија, но во неа нема ниту еден број. За 2023 година се наведени броевите 1 до 8 (за претходните години од 16 до 20), за 2025 година броевите 1 до 6 (последниот во април), а за 2026 година само бројот 14, од декември.",
      "en": "The official gazette on the site has large gaps. There is a category for 2024 with no issue in it. For 2023 the issues 1 to 8 are listed (16 to 20 in earlier years), for 2025 the issues 1 to 6 (the last in April), and for 2026 only issue 14, of December."
     }
    }
   ]
  },
  {
   "id": "council",
   "title": {
    "mk": "Совет",
    "en": "Council"
   },
   "items": [
    {
     "id": 5,
     "station": "sovet",
     "kind": "gap",
     "source": {
      "mk": "проверено на сајтот cair.gov.mk, 22.12.2026",
      "en": "checked on cair.gov.mk, 22 Dec 2026"
     },
     "href": "https://cair.gov.mk/%D1%81%D0%BE%D0%B2%D0%B5%D1%82-%D0%BD%D0%B0-%D0%BE%D0%BF%D1%88%D1%82%D0%B8%D0%BD%D0%B0-%D1%87%D0%B0%D0%B8%D1%80/?lang=mk",
     "what": {
      "mk": "Страницата на советот ги наведува советниците со имиња, но без е-пошта или телефон за ниту еден од нив.",
      "en": "The council page lists the councillors by name, with no e-mail or telephone for any of them."
     }
    },
    {
     "id": 6,
     "station": "sovet",
     "kind": "gap",
     "source": {
      "mk": "податоците што ги дава самиот сајт (список на објави и датотеки), 22.12.2026",
      "en": "the data the site itself gives out (its list of entries and files), 22 Dec 2026"
     },
     "href": "https://cair.gov.mk/%D1%81%D0%BE%D0%B2%D0%B5%D1%82-%D0%BD%D0%B0-%D0%BE%D0%BF%D1%88%D1%82%D0%B8%D0%BD%D0%B0-%D1%87%D0%B0%D0%B8%D1%80/?lang=mk",
     "what": {
      "mk": "Не најдовме страница со дневен ред и материјали за седниците на советот.",
      "en": "We found no page with agendas and materials for the council’s sessions."
     }
    },
    {
     "id": 7,
     "station": "sovet",
     "kind": "gap",
     "source": {
      "mk": "податоците што ги дава самиот сајт (список на објави и датотеки), 22.12.2026",
      "en": "the data the site itself gives out (its list of entries and files), 22 Dec 2026"
     },
     "href": "https://cair.gov.mk/%D1%81%D0%BE%D0%B2%D0%B5%D1%82-%D0%BD%D0%B0-%D0%BE%D0%BF%D1%88%D1%82%D0%B8%D0%BD%D0%B0-%D1%87%D0%B0%D0%B8%D1%80/?lang=mk",
     "what": {
      "mk": "Не најдовме записници од седниците на советот ниту краток преглед на одлуките по седници.",
      "en": "We found no minutes of council sessions and no summary of the decisions session by session."
     }
    },
    {
     "id": 52,
     "station": "sovet",
     "kind": "gap",
     "source": {
      "mk": "датумот и текстот на објавата на cair.gov.mk, 22.12.2026",
      "en": "the date and text of the post on cair.gov.mk, 22 Dec 2026"
     },
     "href": "https://cair.gov.mk/konsultim-publik-per-planin-e-zhvillimit-lokal-2025-2029/",
     "what": {
      "mk": "Јавната консултација за Планот за локален развој 2025–2029 е објавена на сајтот на 24 ноември 2025 година, а е закажана за следниот ден, вторник, во 12:00 часот. Објавата повикува граѓани да дадат мислења за нацртот, но не води до самиот нацрт.",
      "en": "The public consultation on the Local Development Plan 2025–2029 was announced on the site on 24 November 2025 and set for the next day, a Tuesday, at 12:00. The post invites residents to comment on the draft, but does not link to the draft."
     }
    }
   ]
  },
  {
   "id": "rights",
   "title": {
    "mk": "Право да знаете",
    "en": "The right to know"
   },
   "items": [
    {
     "id": 8,
     "station": "prashaj",
     "kind": "gap",
     "source": {
      "mk": "проверено во прелистувач на cair.gov.mk, 22.12.2026",
      "en": "checked in a browser on cair.gov.mk, 22 Dec 2026"
     },
     "href": "https://cair.gov.mk/%D0%B8%D0%BD%D1%84%D0%BE%D1%80%D0%BC%D0%B0%D1%86%D0%B8%D0%B8-%D0%BE%D0%B4-%D1%98%D0%B0%D0%B2%D0%B5%D0%BD-%D0%BA%D0%B0%D1%80%D0%B0%D0%BA%D1%82%D0%B5%D1%80/?lang=mk",
     "what": {
      "mk": "Страницата „Информации од јавен карактер“, до која води линк на врвот на секоја страница, има само наслов. Службено лице за информации, со телефон и е-пошта, најдовме наведено само во годишниот извештај за барањата за информации за 2022 година, во PDF меѓу извештаите. Во него пишува дека сајтот ќе се дополни со овие податоци.",
      "en": "The page “Information of public character”, linked at the top of every page, has a title and nothing else. We found an information officer named, with telephone and e-mail, only in the 2022 annual report on information requests, a PDF among the reports. The report says the site will be completed with these details."
     }
    },
    {
     "id": 9,
     "station": "prashaj",
     "kind": "gap",
     "source": {
      "mk": "податоците што ги дава самиот сајт (список на објави и датотеки), 22.12.2026",
      "en": "the data the site itself gives out (its list of entries and files), 22 Dec 2026"
     },
     "href": "https://cair.gov.mk/cat_doc/informata-me-karakter-publik/?lang=mk",
     "what": {
      "mk": "Не најдовме листа на информациите што општината ги има.",
      "en": "We found no list of the information the municipality holds."
     }
    },
    {
     "id": 54,
     "station": "prashaj",
     "kind": "gap",
     "source": {
      "mk": "пребарани се страниците, вестите, објавите и имињата на датотеките на cair.gov.mk, 22.12.2026",
      "en": "the pages, news, entries and file names of cair.gov.mk were searched, 22 Dec 2026"
     },
     "href": "https://cair.gov.mk/?lang=mk",
     "what": {
      "mk": "Не најдовме страница што кажува како да се пријави корупција или друга неправилност, ниту кое тело надвор од општината прима такви пријави. Овластено лице, со телефон и е-пошта, е наведено само во годишниот извештај за барањата за информации за 2022 година. Во него пишува дека податоците наскоро ќе бидат и на сајтот.",
      "en": "We found no page that says how to report corruption or other wrongdoing, or which body outside the municipality takes such reports. An authorised person, with telephone and e-mail, is named only in the 2022 annual report on information requests. It says the details will soon be on the site too."
     }
    },
    {
     "id": 56,
     "station": "prashaj",
     "kind": "gap",
     "source": {
      "mk": "менијата и страниците на пет сајта, 126 страници пребарани на 22.12.2026",
      "en": "the menus and pages of five sites, 126 pages searched on 22 Dec 2026"
     },
     "href": "https://imrielezi.edu.mk/",
     "what": {
      "mk": "На сајтовите на училиштата „Имри Елези“, „Васил Главинов“, „Хасан Приштина“ и „Јашар Беј Шкупи“ и на градинката „Фидани“ не најдовме кој прима заштитени пријави за неправилности. Четирите училишта водат до сервис за пријавување насилство, што е друга работа.",
      "en": "On the sites of the schools “Imri Elezi”, “Vasil Glavinov”, “Hasan Prishtina” and “Jashar Bej Shkupi” and of the kindergarten “Fidani” we did not find who takes protected reports of wrongdoing. The four schools link to a service for reporting violence, which is a different matter."
     }
    }
   ]
  },
  {
   "id": "services",
   "title": {
    "mk": "Услуги",
    "en": "Services"
   },
   "items": [
    {
     "id": 10,
     "station": "prashaj",
     "kind": "gap",
     "source": {
      "mk": "проверено во прелистувач на cair.gov.mk, 22.12.2026",
      "en": "checked in a browser on cair.gov.mk, 22 Dec 2026"
     },
     "href": "https://cair.gov.mk/kontakt/?lang=mk",
     "what": {
      "mk": "На контактната страница, на местото на формуларот за порака стои кодот „[contact-form-7 id=\"6\" title=\"Contact form 1\"]“. Порака не може да се прати. Истото стои на страницата „Raporto“ на албански.",
      "en": "On the contact page, where the message form should be, the code “[contact-form-7 id=\"6\" title=\"Contact form 1\"]” is shown. No message can be sent. The Albanian page “Raporto” shows the same."
     }
    }
   ]
  },
  {
   "id": "website",
   "title": {
    "mk": "Сајтот",
    "en": "The website"
   },
   "items": [
    {
     "id": 11,
     "station": "izvestaj",
     "kind": "gap",
     "source": {
      "mk": "проверено на сајтот cair.gov.mk, 22.12.2026",
      "en": "checked on cair.gov.mk, 22 Dec 2026"
     },
     "href": "https://cair.gov.mk/%D1%81%D0%B5%D0%BA%D1%80%D0%B5%D1%82%D0%B0%D1%80-%D0%BD%D0%B0-%D0%BE%D0%BF%D1%88%D1%82%D0%B8%D0%BD%D0%B0-%D1%87%D0%B0%D0%B8%D1%80/?lang=mk",
     "what": {
      "mk": "Страниците „Секретар на општината“ и „Информации од јавен карактер“, двете во главното мени, имаат само наслов.",
      "en": "The pages “Secretary of the municipality” and “Information of public character”, both in the main menu, have a title and nothing else."
     }
    },
    {
     "id": 12,
     "station": "izvestaj",
     "kind": "gap",
     "source": {
      "mk": "проверено во прелистувач на cair.gov.mk, 22.12.2026",
      "en": "checked in a browser on cair.gov.mk, 22 Dec 2026"
     },
     "href": "https://cair.gov.mk/?lang=mk",
     "what": {
      "mk": "На насловната страница линкот „Прикажи ги сите сектори“ води до страница што не постои (404).",
      "en": "On the home page the link “Show all sectors” leads to a page that does not exist (404)."
     }
    },
    {
     "id": 13,
     "station": "izvestaj",
     "kind": "gap",
     "source": {
      "mk": "проверено во прелистувач на cair.gov.mk, 22.12.2026",
      "en": "checked in a browser on cair.gov.mk, 22 Dec 2026"
     },
     "href": "https://cair.gov.mk/kontakt/?lang=mk",
     "what": {
      "mk": "На македонската верзија, насловите и ознаките на контактната страница се на албански, страницата за грешка 404 е на англиски, а во подножјето на секоја страница стои „BUDGET OF 2018“ од шаблонот. На контактната страница не води никаде.",
      "en": "On the Macedonian version, the headings and labels of the contact page are in Albanian, the 404 error page is in English, and the footer of every page shows a leftover “BUDGET OF 2018”. On the contact page it leads nowhere."
     }
    },
    {
     "id": 14,
     "station": "izvestaj",
     "kind": "gap",
     "source": {
      "mk": "проверено на сајтот cair.gov.mk, 22.12.2026",
      "en": "checked on cair.gov.mk, 22 Dec 2026"
     },
     "href": "https://cair.gov.mk/%D1%81%D1%82%D0%B0%D1%82%D1%83%D1%82-%D0%BD%D0%B0-%D0%BE%D0%BF%D1%88%D1%82%D0%B8%D0%BD%D0%B0-%D1%87%D0%B0%D0%B8%D1%80/?lang=mk",
     "what": {
      "mk": "Според член 14 од Статутот, Статутот, одлуките и другите прописи се објавуваат на македонски, албански и турски јазик. Сајтот има само македонска и албанска верзија. Бројот 14 од гласникот за 2026 година е на трите јазика; турска верзија на сајтот не најдовме.",
      "en": "Article 14 of the Statute says the Statute, decisions and other rules are published in Macedonian, Albanian and Turkish. The site has Macedonian and Albanian versions only. Gazette issue 14 of 2026 is in all three languages; we found no Turkish version of the site."
     }
    },
    {
     "id": 17,
     "station": "izvestaj",
     "kind": "gap",
     "source": {
      "mk": "проверено во прелистувач на cair.gov.mk, 22.12.2026",
      "en": "checked in a browser on cair.gov.mk, 22 Dec 2026"
     },
     "href": "https://cair.gov.mk/?lang=mk",
     "what": {
      "mk": "На насловната страница не е наведен бројот 112.",
      "en": "The home page does not show the emergency number 112."
     }
    },
    {
     "id": 18,
     "station": "izvestaj",
     "kind": "gap",
     "source": {
      "mk": "заглавија на одговорот на сајтот, 22.12.2026",
      "en": "the site’s response headers, 22 Dec 2026"
     },
     "href": "https://cair.gov.mk/",
     "what": {
      "mk": "Сајтот не праќа HSTS, Content-Security-Policy, X-Content-Type-Options ниту X-Frame-Options.",
      "en": "The site sends no HSTS, Content-Security-Policy, X-Content-Type-Options or X-Frame-Options header."
     }
    },
    {
     "id": 19,
     "station": "izvestaj",
     "kind": "gap",
     "source": {
      "mk": "проверено во прелистувач на cair.gov.mk, 22.12.2026",
      "en": "checked in a browser on cair.gov.mk, 22 Dec 2026"
     },
     "href": "https://cair.gov.mk/?lang=mk",
     "what": {
      "mk": "Насловната страница, пред каков било избор на посетителот, повикува фонтови од Google. Мерењето на посети од Cloudflare, видено порано, на 28.12.2026 не беше забележано.",
      "en": "Before the visitor chooses anything, the home page calls fonts from Google. The Cloudflare visitor measurement seen earlier was not observed on 28 December 2026."
     }
    },
    {
     "id": 20,
     "station": "izvestaj",
     "kind": "gap",
     "source": {
      "mk": "податоците што ги дава самиот сајт (список на објави и датотеки), 22.12.2026",
      "en": "the data the site itself gives out (its list of entries and files), 22 Dec 2026"
     },
     "href": "https://cair.gov.mk/?lang=mk",
     "what": {
      "mk": "Не најдовме изјава за пристапност.",
      "en": "We found no accessibility statement."
     }
    },
    {
     "id": 55,
     "station": "izvestaj",
     "kind": "gap",
     "source": {
      "mk": "проверено во прелистувач на cair.gov.mk, 22.12.2026",
      "en": "checked in a browser on cair.gov.mk, 22 Dec 2026"
     },
     "href": "https://cair.gov.mk/aipage/",
     "what": {
      "mk": "На сајтот останала јавна пробна страница („AIPage“) со наслови „Template 1“ до „Template 5“ и англиски текст од шаблонот. Меѓу вестите има и пробна објава од 2018 година на англиски, за селски куќи низ светот.",
      "en": "A public test page (“AIPage”) is still on the site, with headings “Template 1” to “Template 5” and English text from the template. The news also has a demonstration post of 2018 in English, about country houses around the world."
     }
    }
   ]
  }
 ],
 "walk": [],
 "leftOut": [],
 "ideas": []
}, areas: AREAS }
