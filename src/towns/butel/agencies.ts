import type { Agency } from '../../agencies'

/**
 * The bodies the municipality's own pages list (read 18 Dec 2026): eight primary schools and the municipal kindergarten with its five branches
 * (page titles). Two secondary schools are listed too; they are run by the state and are not listed here. The schools' and kindergartens'
 * own websites were NOT read in piece 6a; the entries below rest on the municipality's page titles only.
 * A finding belongs to a body when its text names it; a finding about all of them is listed under the municipality.
 */
const school = (id: string, mk: string, en: string, match: RegExp): Agency => ({ id, kind: 'local', group: 'schools', icon: 'school', name: { mk: `ООУ „${mk}“`, en: `“${en}” Primary School` }, role: { mk: 'Основно училиште што го основа општината', en: 'Primary school the municipality founded' }, match })
const kg = (id: string, mk: string, en: string, match: RegExp): Agency => ({ id, kind: 'local', icon: 'person', name: { mk: `Градинка „${mk}“`, en: `“${en}” Kindergarten` }, role: { mk: 'Општинска детска градинка со свои клонови', en: 'Municipal kindergarten with its branches' }, match })

export const AGENCIES: Agency[] = [
  { id: 'council', kind: 'local', icon: 'bank-fill', name: { mk: 'Општина и Совет', en: 'Municipality and Council' }, role: { mk: 'Буџет, одлуки, услуги, градба, документи', en: 'Budget, decisions, services, building, documents' }, site: 'https://opstinabutel.gov.mk' },
  school('oou-zivko-brajkovski', 'Живко Брајковски', 'Živko Brajkovski', /Живко Брајковски/),
  school('oou-petar-zdravkovski-penko', 'Петар Здравковски-Пенко', 'Petar Zdravkovski-Penko', /Здравковски/),
  school('oou-goce-delcev', 'Гоце Делчев', 'Goce Delčev', /Гоце Делчев/),
  school('oou-sv-kliment-ohridski', 'Свети Климент Охридски', 'Sv. Kliment Ohridski', /Климент Охридски/),
  school('oou-vizbegovo', 'Визбегово', 'Vizbegovo', /Визбегово/),
  school('oou-liman-kaba', 'Лиман Каба', 'Liman Kaba', /Лиман Каба/),
  school('oou-aco-sopov', 'Ацо Шопов', 'Aco Šopov', /Ацо Шопов/),
  school('oou-panajot-ginovski', 'Панајот Гиновски', 'Panajot Ginovski', /Панајот Гиновски/),
  kg('kg-11-oktomvri', '11 Октомври', '11 Oktomvri', /11 Октомври|11-ти Октомври/),
]
