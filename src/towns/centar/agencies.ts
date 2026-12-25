import type { Agency } from '../../agencies'

/**
 * The bodies checked: the municipality, and the schools, kindergartens and companies its own pages list (read 1 Dec 2026): eight
 * primary schools, three kindergartens and three companies. One school's website was switched off then and was
 * read on 22 Dec 2026. A finding belongs to a body when its text names it; a finding about all of them is listed under the municipality.
 */
const school = (id: string, mk: string, en: string, site: string, match: RegExp): Agency => ({ id, kind: 'local', group: 'schools', icon: 'school', name: { mk: `ООУ „${mk}“`, en: `“${en}” Primary School` }, role: { mk: 'Основно општинско училиште', en: 'Municipal primary school' }, site, many: true, match })
const kg = (id: string, mk: string, en: string, site: string, match: RegExp): Agency => ({ id, kind: 'local', icon: 'person', name: { mk: `Градинка „${mk}“`, en: `“${en}” Kindergarten` }, role: { mk: 'Општинска детска градинка', en: 'Municipal kindergarten' }, site, many: true, match })

export const AGENCIES: Agency[] = [
  { id: 'council', kind: 'local', icon: 'bank-fill', name: { mk: 'Општина и Совет', en: 'Municipality and Council' }, role: { mk: 'Буџет, одлуки, услуги, градба, документи', en: 'Budget, decisions, services, building, documents' }, site: 'https://www.centar.gov.mk/' },
  school('oou-kiro-gligorov', 'Киро Глигоров', 'Kiro Gligorov', 'https://ooukirogligorov.edu.mk/', /Киро Глигоров|Kiro Gligorov/),
  school('oou-kiril-metodij', 'Св. Кирил и Методиј', 'Sv. Kiril i Metodij', 'https://oukimcentar.edu.mk/', /Кирил и Методиј|Kiril i Metodij/),
  school('oou-goce-delcev', 'Гоце Делчев', 'Goce Delčev', 'https://www.gocedelcev.edu.mk/', /Гоце Делчев|Goce Delčev/),
  school('oou-dimitar-miladinov', 'Димитар Миладинов', 'Dimitar Miladinov', 'https://ooudimitarmiladinov.edu.mk/', /Димитар Миладинов|Dimitar Miladinov/),
  school('oou-pestaloci', 'Јохан Хајнрих Песталоци', 'Johann Heinrich Pestalozzi', 'http://ooupestaloci.edu.mk/', /Песталоци|Pestalozzi/),
  school('oou-11-oktomvri', '11 Октомври', '11 Oktomvri', 'https://oou11oktomvricentar.edu.mk/', /11 Октомври|11 Oktomvri/),
  school('oou-kole-nedelkovski', 'Коле Неделковски', 'Kole Nedelkovski', 'http://www.oukolenedelkovski.edu.mk/', /Коле Неделковски|Kole Nedelkovski/),
  school('oou-koco-racin', 'Кочо Рацин', 'Kočo Racin', 'https://kocoracin.edu.mk/', /(ООУ|училиштето) „Кочо Рацин“|Kočo Racin school|Kočo Racin and Pestalozzi schools|„Кочо Рацин“, „Песталоци“/),
  kg('judg-13-noemvri', '13 Ноември', '13 Noemvri', 'https://13noemvri.mk/', /13 Ноември“|13 Noemvri/),
  kg('judg-koco-racin', 'Кочо Рацин', 'Kočo Racin', 'https://www.gradinkakocoracin.mk/', /градинка(та)? „Кочо Рацин“|Kočo Racin kindergarten|Kočo Racin and Korčagin kindergartens/),
  kg('judg-korcagin', 'Раде Јовчевски – Корчагин', 'Rade Jovčevski – Korčagin', 'https://korcagin.mk/', /Корчагин|Korčagin/),
  { id: 'poc', kind: 'local', icon: 'truck', name: { mk: 'ЈП „Паркинзи на Општина Центар“', en: 'Parking company of Centar (POC)' }, role: { mk: 'Јавни паркиралишта', en: 'Public parking' }, site: 'https://poc.mk/', many: true, match: /претпријатие(то)? за паркирање|parking company/i },
  { id: 'jadro', kind: 'local', icon: 'layers', name: { mk: 'КСП „Центар-Јадро“', en: 'Jadro cultural space' }, role: { mk: 'Јавна установа за култура', en: 'Public culture institution' }, site: 'https://centarjadro.mk/', many: true, match: /Јадро|Jadro/ },
  { id: 'energija', kind: 'local', icon: 'archive', name: { mk: '„Енергија Центар“', en: 'Energija Centar' }, role: { mk: 'Друштво за струја од обновливи извори', en: 'Company producing renewable electricity' }, site: 'https://www.centar.gov.mk/proekti-ustanovi/javni-pretprijatija/energija-centar', many: true, match: /Енергија Центар|Energija Centar/ },
]
