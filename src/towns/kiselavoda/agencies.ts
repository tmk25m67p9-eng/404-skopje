import type { Agency } from '../../agencies'

/**
 * The bodies the municipality's own pages name (read 20 Dec 2026): eight primary schools (page “Основни училишта”), two kindergartens (menu) and the public company
 * for sports halls (page “Јавни претпријатија”). The schools' and kindergartens' home pages were read; the company's own site was not.
 * A finding belongs to a body when its text names it; a finding about all of them is listed under the municipality.
 */
const school = (id: string, mk: string, en: string, match: RegExp, site?: string): Agency => ({ id, kind: 'local', group: 'schools', icon: 'school', name: { mk: `ООУ „${mk}“`, en: `“${en}” Primary School` }, role: { mk: 'Основно училиште што го основа општината', en: 'Primary school the municipality founded' }, match, site })
const kg = (id: string, mk: string, en: string, match: RegExp, site?: string): Agency => ({ id, kind: 'local', icon: 'person', name: { mk: `Градинка „${mk}“`, en: `“${en}” Kindergarten` }, role: { mk: 'Детска градинка', en: 'Kindergarten' }, match, site })

export const AGENCIES: Agency[] = [
  { id: 'council', kind: 'local', icon: 'bank-fill', name: { mk: 'Општина и Совет', en: 'Municipality and Council' }, role: { mk: 'Буџет, одлуки, услуги, градба, документи', en: 'Budget, decisions, services, building, documents' }, site: 'https://opstinakiselavoda.gov.mk' },
  { id: 'sport-company', kind: 'local', icon: 'person', name: { mk: 'ЈП за стопанисување со спортски сали и спортски објекти – Кисела Вода', en: 'Public company for managing sports halls and sports facilities – Kisela Voda' }, role: { mk: 'Јавно претпријатие; страницата на општината има една датотека', en: 'Public company; the municipality’s page has one file' }, match: /спортски сали и спортски објекти/ },
  school("oou-krume-kepeski", "Круме Кепески", "Krume Kepeski", /Круме Кепески|Krume Kepeski/, "https://ooukrumekepeski.edu.mk/"),
  school("oou-kiril-pejcinovik", "Кирил Пејчиновиќ", "Kiril Pejčinović", /Кирил Пејчиновиќ|Kiril Pejčinović/, "https://kirilpejcinovic.edu.mk/"),
  school("oou-nevena-georgieva-dunja", "Невена Георгиева Дуња", "Nevena Georgieva Dunja", /Невена Георгиева|Nevena Georgieva/, "http://oounevenageorgievadunja.edu.mk/"),
  school("oou-partenija-zografski", "Партенија Зографски", "Partenija Zografski", /Партенија Зографски|Partenija Zografski/, "https://ooupartenijazografski.edu.mk/"),
  school("oou-kuzman-josifovski-pitu", "Кузман Јосифовски Питу", "Kuzman Josifovski Pitu", /Кузман Јосифовски|Kuzman Josifovski/, "https://kjpituskopje.edu.mk/"),
  school("oou-rajko-zhinzifov", "Рајко Жинзифов", "Rajko Žinzifov", /Рајко Жинзифов|Rajko Žinzifov/, "https://sites.google.com/site/rajkozinzifov/"),
  school("oou-kuzman-shapkarev", "Кузман Шапкарев", "Kuzman Šapkarev", /Кузман Шапкарев|Kuzman Šapkarev/),
  school("oou-sv-kliment-ohridski", "Св. Климент Охридски", "Sv. Kliment Ohridski", /Св\. Климент Охридски|Kliment Ohridski/, "https://klimentohridskidracevo.edu.mk/"),
  kg('kg-8-mart', '8 Март', '8 Mart', /8 Март|8 Mart|8-ми Март/, 'https://www.jdg-8mart-skopje.org.mk/'),
  kg('kg-veseli-cvetovi', 'Весели Цветови', 'Veseli Cvetovi', /Весели Цветови|Veseli Cvetovi/, 'https://www.veselicvetovi.mk/'),
]
