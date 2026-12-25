import type { Agency } from '../../agencies'

/**
 * The bodies the municipality's own pages list (read 18 Dec 2026): nine primary schools and two kindergartens with their branches.
 * The three secondary schools on the municipality's list are run by the state and are not listed here. The schools' and kindergartens'
 * own websites were NOT read in piece 5a; the entries below rest on the municipality's pages only.
 * A finding belongs to a body when its text names it; a finding about all of them is listed under the municipality.
 */
const school = (id: string, mk: string, en: string, match: RegExp): Agency => ({ id, kind: 'local', group: 'schools', icon: 'school', name: { mk: `ООУ „${mk}“`, en: `“${en}” Primary School` }, role: { mk: 'Основно училиште што го основа општината', en: 'Primary school the municipality founded' }, match })
const kg = (id: string, mk: string, en: string, match: RegExp): Agency => ({ id, kind: 'local', icon: 'person', name: { mk: `Градинка „${mk}“`, en: `“${en}” Kindergarten` }, role: { mk: 'Општинска детска градинка со свои клонови', en: 'Municipal kindergarten with its branches' }, match })

export const AGENCIES: Agency[] = [
  { id: 'council', kind: 'local', icon: 'bank-fill', name: { mk: 'Општина и Совет', en: 'Municipality and Council' }, role: { mk: 'Буџет, одлуки, услуги, градба, документи', en: 'Budget, decisions, services, building, documents' }, site: 'https://aerodrom.gov.mk' },
  school('oou-ljuben-lape', 'Љубен Лапе', 'Ljuben Lape', /Љубен Лапе|Ljuben Lape/),
  school('oou-aleksandar-makedonski', 'Александар Македонски', 'Aleksandar Makedonski', /Александар Македонски|Aleksandar Makedonski/),
  school('oou-blaze-koneski', 'Блаже Конески', 'Blaže Koneski', /Блаже Конески|Blaže Koneski/),
  school('oou-bracja-miladinovci', 'Браќа Миладиновци', 'Braḱa Miladinovci', /Браќа Миладиновци|Miladinovci/),
  school('oou-gjorgjija-pulevski', 'Ѓорѓија Пулевски', 'Ǵorǵija Pulevski', /Ѓорѓија Пулевски|Pulevski/),
  school('oou-goce-delcev', 'Гоце Делчев', 'Goce Delčev', /Гоце Делчев|Goce Delčev/),
  school('oou-dimitar-makedonski', 'Димитар Македонски', 'Dimitar Makedonski', /Димитар Македонски|Dimitar Makedonski/),
  school('oou-lazo-angelovski', 'Лазо Ангеловски', 'Lazo Angelovski', /Лазо Ангеловски|Lazo Angelovski/),
  kg('kg-buba-mara', 'Буба Мара', 'Buba Mara', /Буба Мара|Buba Mara/),
  kg('kg-srnicka', 'Срничка', 'Srnička', /Срничка|Srnička/),
]
