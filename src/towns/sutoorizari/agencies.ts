import type { Agency } from '../../agencies'

/**
 * The bodies the municipality's own pages list (read 18 Dec 2026): two primary schools, one kindergarten and one secondary school.
 * The secondary school is run by the state; it is not listed here. The schools' and kindergarten's own websites were NOT read in piece 11a;
 * the entries below rest on the municipality's pages only.
 * A finding belongs to a body when its text names it; a finding about all of them is listed under the municipality.
 */
const school = (id: string, mk: string, en: string, match: RegExp): Agency => ({ id, kind: 'local', group: 'schools', icon: 'school', name: { mk: `ООУ „${mk}“`, en: `“${en}” Primary School` }, role: { mk: 'Основно училиште што го основа општината', en: 'Primary school the municipality founded' }, match })
const kg = (id: string, mk: string, en: string, match: RegExp): Agency => ({ id, kind: 'local', icon: 'person', name: { mk: `Градинка „${mk}“`, en: `“${en}” Kindergarten` }, role: { mk: 'Општинска детска градинка со свои клонови', en: 'Municipal kindergarten with its branches' }, match })

export const AGENCIES: Agency[] = [
  { id: 'council', kind: 'local', icon: 'bank-fill', name: { mk: 'Општина и Совет', en: 'Municipality and Council' }, role: { mk: 'Буџет, одлуки, услуги, градба, документи', en: 'Budget, decisions, services, building, documents' }, site: 'https://sutoorizari.gov.mk' },
  school('oou-bracja-ramiz-hamid', 'Браќа Рамиз и Хамид', 'Braќa Ramiz i Hamid', /Браќа Рамиз|Ramiz i Hamid/),
  school('oou-26-juli', '26 Јули', '26 Juli', /26 Јули|26 Juli/),
  kg('kg-8-april', '8-ми Април', '8-mi April', /8-ми Април|8-МИ АПРИЛ|8-mi April/),
]
