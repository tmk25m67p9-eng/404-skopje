import type { Agency } from '../../agencies'

/** The bodies the municipality’s education page lists (read 22 Dec 2026): seven primary schools and the kindergarten Fidani; the kindergarten Snežana is named in gazette 14/2026.
 * The 2024 citizens’ budget names ten primary schools as the municipality’s: also Makarenko, Liria and 7 Marsi. They are not on that page and are not listed here. */
const school = (id: string, mk: string, en: string, match: RegExp, site?: string): Agency => ({ id, kind: 'local', group: 'schools', icon: 'school', name: { mk: `ООУ „${mk}“`, en: `“${en}” Primary School` }, role: { mk: 'Основно училиште што го основа општината', en: 'Primary school the municipality founded' }, match, site })
const kg = (id: string, mk: string, en: string, match: RegExp, site?: string): Agency => ({ id, kind: 'local', icon: 'person', name: { mk: `Градинка „${mk}“`, en: `“${en}” Kindergarten` }, role: { mk: 'Општинска детска градинка', en: 'Municipal kindergarten' }, match, site })

export const AGENCIES: Agency[] = [
  { id: 'council', kind: 'local', icon: 'bank-fill', name: { mk: 'Општина и Совет', en: 'Municipality and Council' }, role: { mk: 'Буџет, одлуки, услуги, градба, документи', en: 'Budget, decisions, services, building, documents' }, site: 'https://cair.gov.mk' },
  school('oou-imri-elezi', 'Имри Елези', 'Imri Elezi', /Имри Елези|Imri Elezi/, 'https://imrielezi.edu.mk'),
  school('oou-ismail-qemali', 'Исмаил Ќемали', 'Ismail Qemali', /Исмаил Ќемали|Ismail Qemali/, 'https://ismailqemali.edu.mk'),
  school('oou-tefejjuz', 'Тефејјуз', 'Tefejjuz', /Тефеј|Tefej|Tefeyy/),
  school('oou-vasil-glavinov', 'Васил Главинов', 'Vasil Glavinov', /Васил Главинов|Vasil Glavinov/, 'https://vasilglavinov.edu.mk'),
  school('oou-jashar-bej', 'Јашар Беј Шкупи', 'Jashar Bej Shkupi', /Јашар Беј|Jashar Bej/, 'http://jasharbejshkupi.edu.mk'),
  school('oou-hasan-prishtina', 'Хасан Приштина', 'Hasan Prishtina', /Хасан Приштина|Hasan Prishtina/, 'https://hasanprishtina.edu.mk'),
  school('oou-kongresi', 'Конгреси и Манастирит', 'Kongresi i Manastirit', /Конгреси и Манастирит|Kongresi i Manastirit/),
  kg('kg-fidani', 'Фидани', 'Fidani', /Фидани|Fidani/, 'https://fidani.edu.mk'),
  kg('kg-snezhana', 'Снежана', 'Snezhana', /Снежана|Snezhana/),
]
