import type { DocInfo } from '../../town/types'

/**
 * Documents of Čair looked at on 22 Dec 2026. The 2026 budget has a readable copy since 25 Dec 2026
 * (kit/ocr.py, corrected from the page pictures: kit/fixes). For the others the entry only says what the document is; the count of
 * pages with text is on the legibility page.
 */
const HOLD = { mk: 'Нема читлива копија: текстот не е препишан. Отворете го оригиналот на сајтот на општината.', en: 'No readable copy has been made: the text was not transcribed. Open the original on the municipality’s site.' }

export const DOCUMENTS: DocInfo[] = [
  {
    slug: 'budzet-2026', title: { mk: 'Буџет на Општина Чаир за 2026', en: 'Budget of the Municipality of Čair for 2026' }, publish: true, kind: { mk: 'Буџет', en: 'Budget' },
    summary: [
      { text: { mk: 'Советот го донел буџетот на 25.12.2025, на шестата седница. Документот е скениран, а страниците со табели се свртени настрана, па во оригиналот не се пребарува ниту еден збор.', en: 'The council adopted the budget on 25 Dec 2025, at its sixth session. The document is scanned and the pages with tables lie on their side, so not a single word can be searched in the original.' }, page: 1 },
      { text: { mk: 'Приходи во член 1: 1.584.871.313 денари: даночни 239.540.428, неданочни 48.990.200, капитални 36.664.028, дотации 810.169.116, трансфери 442.619.615, донации 6.887.926.', en: 'Revenue in Article 1: 1,584,871,313 denars: taxes 239,540,428, non-tax 48,990,200, capital 36,664,028, grants 810,169,116, transfers 442,619,615, donations 6,887,926.' }, page: 1, checked: true },
      { text: { mk: 'Расходи: 1.600.144.521 денари, од кои 2.500.000 се резерви. Дефицитот е 15.273.208.', en: 'Spending: 1,600,144,521 denars, of which 2,500,000 are reserves. The deficit is 15,273,208.' }, page: 1, checked: true },
      { text: { mk: 'Најголеми програми: основно образование 656.694.000 денари, детски градинки 209.719.316, водоснабдување 194.996.568, општинска администрација 186.101.117, локални патишта 143.299.208. Сите програми заедно даваат 1.604.144.521, колку и вкупниот износ на табелата.', en: 'Largest programmes: primary education 656,694,000 denars, kindergartens 209,719,316, water supply 194,996,568, municipal administration 186,101,117, local roads 143,299,208. All programmes together give 1,604,144,521, the same as the table’s total.' }, page: 7, checked: true },
      { text: { mk: 'Скенот е слаб, па машината често грешеше. Сите износи во табелите се споредени со сликите на страниците, а текстот е поправен на 215 места. Знакот … значи дека нешто не се чита.', en: 'The scan is weak, so the machine often misread it. All amounts in the tables were compared with the pictures of the pages, and the text was corrected in 215 places. The sign … means that something cannot be read.' } },
      { text: { mk: 'Ова е буџетот како што е донесен. Подоцнежни измени, ако ги има, не се вклучени.', en: 'This is the budget as adopted. Later changes, if there are any, are not included.' } },
    ],
  },
  { slug: 'zavrsna-smetka-2023', title: { mk: 'Завршна сметка за 2023', en: 'Final account for 2023' }, publish: false, kind: { mk: 'Завршна сметка', en: 'Final account' }, hold: HOLD },
  { slug: 'kvartalen-4-2023', title: { mk: 'Квартален извештај, четврти квартал 2023', en: 'Quarterly report, fourth quarter 2023' }, publish: false, kind: { mk: 'Квартален извештај', en: 'Quarterly report' }, hold: HOLD },
  { slug: 'glasnik-14-2026', title: { mk: 'Службен гласник бр. 14 од 2026', en: 'Official gazette no. 14 of 2026' }, publish: false, kind: { mk: 'Службен гласник', en: 'Official gazette' }, hold: HOLD },
]

export const DOC_TOPIC: Record<string, import('../../taxonomy').TopicId> = {
  'budzet-2026': 'money', 'zavrsna-smetka-2023': 'money', 'kvartalen-4-2023': 'money', 'glasnik-14-2026': 'decisions',
}
