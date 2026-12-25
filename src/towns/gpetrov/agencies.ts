import type { Agency } from '../../agencies'

/**
 * The bodies checked so far: the municipality, its six primary schools and its kindergarten (ЈОУДГ „Росица“). Which institutions are the municipality's
 * own comes from its pages „Основни училишта“ and „Образование“ (read 18 Dec 2026). No public company of the municipality's own was looked for yet
 * (piece 9b/9c). A finding belongs to the kindergarten when its text says so.
 */
export const AGENCIES: Agency[] = [
  { id: 'council', kind: 'local', icon: 'bank-fill', name: { mk: 'Општина и Совет', en: 'Municipality and Council' }, role: { mk: 'Буџет, одлуки, услуги, градба, документи', en: 'Budget, decisions, services, building, documents' }, site: 'https://opstinagpetrov.gov.mk' },
  { id: 'oou-milosevski', kind: 'local', group: 'schools', icon: 'school', name: { mk: 'ООУ „Тихомир Милошевски“', en: '“Tihomir Miloševski” Primary School' }, role: { mk: 'Основно општинско училиште', en: 'Municipal primary school' } },
  { id: 'oou-krcovski', kind: 'local', group: 'schools', icon: 'school', name: { mk: 'ООУ „Јоаким Крчовски“', en: '“Joakim Krčovski” Primary School' }, role: { mk: 'Основно општинско училиште', en: 'Municipal primary school' }, site: 'https://oujoakimkrcoski.edu.mk/' },
  { id: 'oou-gpetrov', kind: 'local', group: 'schools', icon: 'school', name: { mk: 'ООУ „Ѓорче Петров“', en: '“Gjorče Petrov” Primary School' }, role: { mk: 'Основно општинско училиште', en: 'Municipal primary school' } },
  { id: 'oou-pindzur', kind: 'local', group: 'schools', icon: 'school', name: { mk: 'ООУ „Страшо Пинџур“', en: '“Strašo Pindžur” Primary School' }, role: { mk: 'Основно општинско училиште', en: 'Municipal primary school' } },
  { id: 'oou-berovski', kind: 'local', group: 'schools', icon: 'school', name: { mk: 'ООУ „Димитар Поп Георгиев Беровски“', en: '“Dimitar Pop Georgiev Berovski” Primary School' }, role: { mk: 'Основно општинско училиште', en: 'Municipal primary school' } },
  { id: 'oou-acev', kind: 'local', group: 'schools', icon: 'school', name: { mk: 'ООУ „Мирче Ацев“', en: '“Mirče Acev” Primary School' }, role: { mk: 'Основно општинско училиште', en: 'Municipal primary school' }, site: 'https://oumirceacev.edu.mk/' },
  { id: 'jodg-rositsa', kind: 'local', icon: 'person', name: { mk: 'Градинка „Росица“', en: '“Rosica” Kindergarten' }, role: { mk: 'Општинска детска градинка', en: 'Municipal kindergarten' }, site: 'https://gradinkarosica.mk/', match: /градинк|kindergarten/i },
]
