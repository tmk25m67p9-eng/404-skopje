/**
 * The 15th session of the Council of Kisela Voda, held on 10 September 2026, as printed in its official gazette no. 10 (dated 21 Sep 2026; the file on the
 * site was uploaded on 3 Dec 2026). Read by machine (OCR) from the saved file on 21 Dec 2026. Only a selection: the gazette has about 35 publications,
 * mostly kindergarten reports and changes to capital programmes. The decision on one-off cash help to named people is NOT listed and no private person's
 * name is copied. The newest agendas page lists sessions 34 to 39 of 2024 only; so the gazette is the newest source found. No minutes were found.
 * Item 4 was corrected on 28 Dec 2026 from pages 17 to 26 of the gazette: four programmes, not five; one school extension and one sports hall.
 * Written on 21 Dec 2026, NOT reviewed.
 */
import type { Decision } from '../../town/types'

export const GAZETTE_PDF = 'https://opstinakiselavoda.gov.mk/wp-content/uploads/2026/12/Sluzben-glasnik-na-Opstina-Kisela-Voda-br.-10-2026.pdf'

export const DECISIONS: Decision[] = [
  { n: 1, topic: 'money', title: 'Измена и дополнување на Буџетот на Општина Кисела Вода за 2026 година',
    plain: { mk: 'Буџетот за 2026 е изменет: вкупните расходи стануваат 1.709.615.384 денари.', en: 'The 2026 budget was changed: total spending becomes 1,709,615,384 denars.' } },
  { n: 2, topic: 'money', title: 'Заклучок за усвојување на Квартални извештаи К1, К2 и К3 за вториот квартал од 2026 година',
    plain: { mk: 'Советот ги усвои кварталните извештаи за извршување на буџетот, неплатените обврски и задолжувањата за вториот квартал.', en: 'The Council accepted the quarterly reports on budget execution, unpaid obligations and borrowing for the second quarter.' } },
  { n: 3, topic: 'planning', title: 'Измена на Развојна програма ЕАВ и ЕАГ: реконструкција на објекти во МЗ Пинтија и МЗ Драчево',
    plain: { mk: 'Променети се програмите за реконструкција на објекти во месните заедници Пинтија и Драчево.', en: 'The programmes for rebuilding buildings in the local communities of Pintija and Dračevo were changed.' } },
  { n: 4, topic: 'planning', title: 'Одлуки за ставање вон сила на развојни програми (дел од локален пат од мост Драчево до ОХИС, пешачки патеки пред сала Расадник, доградба на училиштето „Невена Георгиева Дуња“, спортска сала во подрачното училиште „Круме Кепески“)',
    plain: { mk: 'Четири развојни програми се ставени вон сила: за дел од патот Драчево–ОХИС, за пешачките патеки пред салата Расадник, за доградба на училиштето „Невена Георгиева Дуња“ и за спортска сала во подрачното училиште „Круме Кепески“.', en: 'Four development programmes were cancelled: for part of the Dračevo–OHIS road, the footpaths in front of the Rasadnik hall, the extension of the Nevena Georgieva Dunja school and a sports hall at the Krume Kepeski branch school.' } },
  { n: 5, topic: 'planning', title: 'Измена на Развојна програма ЈДХ: реконструкција на улици (Саса, Речиште, Гернијка и други)',
    plain: { mk: 'Променета е програмата за реконструкција на неколку улици.', en: 'The programme for rebuilding several streets was changed.' } },
  { n: 6, topic: 'planning', title: 'Програма за измена на Програмата (Н1) и (НА) за капитални расходи за основно образование и на Програмата за изработка на урбанистички планови за 2026',
    plain: { mk: 'Променети се програмите за капитални расходи за основно образование и за изработка на урбанистички планови.', en: 'The programmes for capital spending on primary education and for drawing up urban plans were changed.' } },
  { n: 7, topic: 'kids', title: 'Годишни извештаи и програми, планови за вработување и одлуки за број на деца за јавните детски градинки „8 Март“ и „Весели Цветови“',
    plain: { mk: 'Советот ги усвои извештаите и програмите на двете градинки, го одобри планот за вработување за 2027 и дозволи групи со повеќе или помалку деца од нормативот.', en: 'The Council accepted the two kindergartens’ reports and programmes, approved their 2027 hiring plans and allowed groups with more or fewer children than the standard.' } },
  { n: 8, topic: 'planning', title: 'Одлука за техничка исправка за ГП 14.01 од Детален урбанистички план за локалитет „фабрика Охис“',
    plain: { mk: 'Исправена е техничка грешка во урбанистичкиот план за локалитетот „фабрика Охис“.', en: 'A technical error in the urban plan for the “Ohis factory” site was corrected.' } },
  { n: 9, topic: 'other', title: 'Одлуки за прифаќање донации (Македонски крст во Драчево; две користени патнички возила)',
    plain: { mk: 'Општината прифати два подароци: Македонски крст во Драчево и две користени патнички возила.', en: 'The municipality accepted two gifts: a Macedonian cross in Dračevo and two used passenger cars.' } },
  { n: 10, topic: 'other', title: 'Одлука за давање на стопанисување на урбана опрема (настрешници и тезги на пазарот) на ЈКП „Кисела Вода 2022“',
    plain: { mk: 'Настрешниците и тезгите на пазарот се дадени на стопанисување на јавното комунално претпријатие.', en: 'The market’s canopies and stalls were handed to the public utility company to run.' } },
]
