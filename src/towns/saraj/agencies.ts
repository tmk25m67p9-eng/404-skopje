import type { Agency } from '../../agencies'

/**
 * The bodies Saraj's own pages name (read 18 and 20 Dec 2026): the municipality and its Council, a menu page titled “Ndërmarja Publike Komunale”
 * (the municipal public company) that has no text, the eight primary schools on its page “Основни училишта” and the kindergarten on its page
 * “Çerdhja - Filiz”. A finding belongs to a body when its text names it. The secondary school in Saraj is run by the City of Skopje and is listed there.
 * Written by an unattended run, NOT reviewed.
 */
const school = (id: string, mk: string, en: string, match: RegExp, site?: string): Agency => ({ id, kind: 'local', group: 'schools', icon: 'school', name: { mk: `ООУ „${mk}“`, en: `“${en}” Primary School` }, role: { mk: 'Основно училиште што го основа општината', en: 'Primary school the municipality founded' }, match, site })

export const AGENCIES: Agency[] = [
  { id: 'council', kind: 'local', icon: 'bank-fill', name: { mk: 'Општина и Совет', en: 'Municipality and Council' }, role: { mk: 'Буџет, одлуки, услуги, градба, документи', en: 'Budget, decisions, services, building, documents' }, site: 'https://saraj.gov.mk' },
  { id: 'komunalno', kind: 'local', icon: 'person', name: { mk: 'Јавно претпријатие (Ndërmarja Publike Komunale)', en: 'Public company (Ndërmarja Publike Komunale)' }, role: { mk: 'Страницата во менито на општината е без текст', en: 'Its menu page on the municipality’s site has no text' }, match: /Ndërmarja Publike Komunale|Јавно претпријатие/ },
  school('oou-dituria', 'Дитурија', 'Dituria', /Дитурија|Dituria/, 'https://dituria.edu.mk'),
  school('oou-bajram-shabani', 'Бајрам Шабани', 'Bajram Shabani', /Бајрам Шабани|Bajram Shabani/, 'https://www.bajramshabani.edu.mk'),
  school('oou-emin-duraku', 'Емин Дураку', 'Emin Duraku', /Емин Дураку|Emin Duraku/),
  school('oou-ibe-palikuqa', 'Ибе Паликуќа', 'Ibe Palikuqa', /Ибе Паликуќа|Ibe Palikuqa/, 'http://www.ibepalikuqa.edu.mk'),
  school('oou-drita', 'Дрита', 'Drita', /ООУ „Дрита|Drita Primary/),
  school('oou-faik-konica', 'Фаик Коница', 'Faik Konica', /Фаик Коница|Faik Konica/, 'http://www.faikkonica.edu.mk'),
  school('oou-bedri-tairi', 'Бедри Тахири', 'Bedri Tahiri', /Бедри Тахири|Bedri Tahiri/, 'http://www.bedritairi.edu.mk'),
  school('oou-sami-frasheri', 'Сами Фрашери', 'Sami Frashëri', /Сами Фрашери|Sami Frash/, 'http://www.samifrasheri-saraj.edu.mk'),
  { id: 'kg-filizi', kind: 'local', icon: 'person', name: { mk: 'Градинка „Филизи“', en: '“Filizi” Kindergarten' }, role: { mk: 'Општинска детска градинка', en: 'Municipal kindergarten' }, match: /Филизи|Filiz/ },
]
