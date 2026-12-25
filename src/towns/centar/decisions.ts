/**
 * The 15th session of the Council of Centar, held on 13 November 2026. The acts and their titles are those printed in Official
 * Gazette 13/2026 of 16 November (read 1 Dec 2026); the plain sentences are ours. No minutes were found, so no votes are given.
 * The gazette's closing public notice is not a Council act and is not listed. No private individuals' names are copied.
 * Added in the second stage, NOT yet reviewed.
 */
import type { Decision } from '../../town/types'

export const GAZETTE_13_PAGE = 'https://www.centar.gov.mk/dokumenti/dokumenti-opstina/sluzben-glasnik'

/** In the order of the gazette's list of contents. */
export const DECISIONS: Decision[] = [
  { n: 1, topic: 'money', title: 'Измени и дополнувања на Буџетот на Општина Центар-Скопје за 2026 година',
    plain: { mk: 'Буџетот за 2026 е намален: расходите од 1.883.715.140 на 1.631.875.140 денари.', en: 'The 2026 budget was cut: spending from 1,883,715,140 to 1,631,875,140 denars.' } },
  { n: 2, topic: 'kids', title: 'Програма за измена и дополнување на Програмата за реконструкција и санација на основни училишта и детски градинки на Општина Центар-Скопје за 2026 година',
    plain: { mk: 'Изменета е програмата за поправки на училиштата и градинките: капиталните расходи за основните училишта во неа се намалуваат од 63,4 на 43,4 милиони денари.', en: 'The programme for repairing schools and kindergartens was changed: its capital spending on primary schools goes down from 63.4 to 43.4 million denars.' },
    you: { mk: 'Ако имате дете во основно училиште или градинка во Центар.', en: 'If your child goes to a primary school or kindergarten in Centar.' } },
  { n: 3, topic: 'money', title: 'Правилник за измена на Правилникот за реализација на проект „Субвенции за реконструкција на фасади на колективни станбени згради“',
    plain: { mk: 'Во правилникот за помош за фасади на станбени згради, бројот 50 % е заменет со 30 %.', en: 'In the rules for help with rebuilding the fronts of apartment buildings, 50% was replaced by 30%.' },
    you: { mk: 'Ако вашата зграда планира да ја обнови фасадата.', en: 'If your building plans to renew its front.' } },
  { n: 4, topic: 'money', title: 'Правилник за користење на финансиски средства од Буџетот на Општина Центар-Скопје, за субвенционирање на правни субјекти за обезбедување пристапност за лица со попречености',
    plain: { mk: 'Донесени се правила за субвенции на фирми и други правни лица што обезбедуваат пристап за лица со попреченост.', en: 'Rules were adopted for grants to companies and other legal bodies that provide access for people with disabilities.' },
    you: { mk: 'Ако водите деловен простор и сакате да го направите пристапен.', en: 'If you run premises and want to make them accessible.' } },
  { n: 5, topic: 'money', title: 'Правилник за користење на финансиски средства од Буџетот на Општина Центар-Скопје, за субвенционирање и поддршка на микро и мали претпријатија за производство на домашни производи',
    plain: { mk: 'Донесени се правила за поддршка на микро и мали претпријатија што произведуваат домашни производи.', en: 'Rules were adopted for support to micro and small firms that make local products.' },
    you: { mk: 'Ако имате мала фирма за домашни производи.', en: 'If you have a small firm making local products.' } },
  { n: 6, topic: 'planning', title: 'Програма за измена и дополнување на Програмата за комунални дејности на Општина Центар-Скопје за 2026 година',
    plain: { mk: 'Изменета е годишната програма за комунални дејности (улици, чистота, осветлување, зеленило).', en: 'The year’s programme of communal works (streets, cleaning, lighting, greenery) was changed.' } },
  { n: 7, topic: 'planning', title: 'План на програми за развој за период 2027-2029 година, на Општина Центар-Скопје',
    plain: { mk: 'Донесен е планот на програми за развој за 2027 до 2029.', en: 'The plan of development programmes for 2027 to 2029 was adopted.' } },
  { n: 8, topic: 'planning', title: 'Одлука за измена на Одлуката за воспоставување меѓуопштинска соработка помеѓу Општина Центар-Скопје и Општина Кисела Вода за вршење работи од областа на урбанизмот и просторното планирање',
    plain: { mk: 'Изменета е одлуката за соработка со Кисела Вода за работите од урбанизам и просторно планирање.', en: 'The decision on working with Kisela Voda on urban and spatial planning was changed.' } },
  { n: 9, topic: 'kids', title: 'Одлука за сопствено учество (кофинансирање) на проектот „Енергетска ефикасна реконструкција на ООУ Св. Кирил и Методиј-Центар“',
    plain: { mk: 'Општината се согласи да учествува со свои пари во енергетската обнова на училиштето „Св. Кирил и Методиј“.', en: 'The municipality agreed to pay a share of the energy renovation of the Sv. Kiril i Metodij school.' },
    you: { mk: 'Ако имате дете во тоа училиште.', en: 'If your child goes to that school.' } },
  { n: 10, topic: 'kids', title: 'Одлука за давање на трајно користење на недвижен имот-Спортско рекреативна сала на ООУ „Св. Кирил и Методиј“-Скопје',
    plain: { mk: 'Утврдена е потребата спортската сала на училиштето „Св. Кирил и Методиј“ да се даде на трајно користење, без надомест, за спорт.', en: 'The Council set out the need to hand the Sv. Kiril i Metodij school’s sports hall over for lasting use, free of charge, for sport.' },
    you: { mk: 'Ако ја користите таа сала.', en: 'If you use that hall.' } },
  { n: 11, topic: 'kids', title: 'Програма за измена и дополнување на Програмата за образование на Општина Центар-Скопје за 2026 година',
    plain: { mk: 'Изменета е годишната програма за образование.', en: 'The year’s education programme was changed.' } },
  { n: 12, topic: 'kids', title: 'Одлука за давање согласност за Измена на Годишниот план за вработување за 2026 година на ООУ „Димитар Миладинов“-Скопје',
    plain: { mk: 'Одобрена е измена на планот за вработување за 2026 на училиштето „Димитар Миладинов“.', en: 'A change to the Dimitar Miladinov school’s 2026 hiring plan was approved.' } },
  { n: 13, topic: 'kids', title: 'Одлука за давање согласност за Измена на Годишниот план за вработување за 2026 година, на ООУ „Коле Неделковски“-Скопје',
    plain: { mk: 'Одобрена е измена на планот за вработување за 2026 на училиштето „Коле Неделковски“.', en: 'A change to the Kole Nedelkovski school’s 2026 hiring plan was approved.' } },
  { n: 14, topic: 'other', title: 'Програма за измена и дополнување на Програмата за здравствена, социјална заштита и заштита на деца на Општина Центар-Скопје за 2026 година',
    plain: { mk: 'Изменета е програмата за здравствена, социјална и детска заштита.', en: 'The programme for health, social and child protection was changed.' } },
  { n: 15, topic: 'culture', title: 'Програма за измена на Програмата за спорт и рекреација на Општина Центар-Скопје за 2026 година',
    plain: { mk: 'Изменета е годишната програма за спорт и рекреација.', en: 'The year’s sport and recreation programme was changed.' } },
  { n: 16, topic: 'culture', title: 'Заклучок по Програмата за измена на Програмата за спорт и рекреација на Општина Центар-Скопје за 2026 година',
    plain: { mk: '6 милиони денари за кошаркарскиот клуб „Работнички“ се само за заостанати плати и придонеси на стручниот штаб и играчите.', en: '6 million denars for the Rabotnički basketball club are only for overdue pay and contributions of the coaching staff and players.' } },
  { n: 17, topic: 'other', title: 'Решение за избор на член од Советот на Општина Центар-Скопје за претставник во Мрежата на асоцијации на локални власти од југоисточна Европа (НАЛАС)',
    plain: { mk: 'Избран е член на Советот за претставник во мрежата на локални власти од Југоисточна Европа (НАЛАС).', en: 'A councillor was chosen to represent the Council in NALAS, a network of local authorities in south-east Europe.' } },
]
