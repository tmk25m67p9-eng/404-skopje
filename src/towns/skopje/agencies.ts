import type { Agency } from '../../agencies'

/**
 * The bodies the City of Skopje's own menu names (read 18 Dec 2026): the City and its Council, public companies, cultural institutions,
 * secondary schools and the fire brigade. The secondary schools are listed one by one (read 20 Dec 2026); the lists of companies and cultural
 * institutions were not read, so none of those is listed singly. Written by an unattended run, NOT reviewed.
 */
/** The secondary schools on the City's page “Средни училишта”. Findings are attributed by hand, so the match only has to be specific. */
const school = (id: string, mk: string, en: string, site?: string): Agency => ({ id: `sugs-${id}`, kind: 'local', group: 'schools', icon: 'school', name: { mk: `Средно училиште „${mk}“`, en: `“${en}” Secondary School` }, role: { mk: 'Средно училиште на Градот', en: 'Secondary school run by the City' }, match: new RegExp(`училиште „${mk}“|“${en}” Secondary`), site })

export const AGENCIES: Agency[] = [
  { id: 'council', kind: 'local', icon: 'bank-fill', name: { mk: 'Град Скопје и Совет', en: 'City of Skopje and Council' }, role: { mk: 'Буџет, одлуки, услуги, градба, документи', en: 'Budget, decisions, services, building, documents' }, site: 'https://skopje.gov.mk' },
  { id: 'public-companies', kind: 'local', icon: 'person', name: { mk: 'Јавни претпријатија на Градот', en: 'The City’s public companies' }, role: { mk: 'Страница во менито на Градот; списокот не е прочитан', en: 'A page in the City’s menu; its list was not read' }, site: 'https://skopje.gov.mk/mk/skopje/javni-pretprijatija/' },
  { id: 'fire', kind: 'local', icon: 'person', name: { mk: 'Бригада за противпожарна заштита', en: 'Fire Protection Brigade' }, role: { mk: 'Страница во менито на Градот; не е прочитана', en: 'A page in the City’s menu; it was not read' }, site: 'https://skopje.gov.mk/mk/skopje/protiv-pozarna-brigada/' },
  school('nikola-karev', 'Никола Карев', 'Nikola Karev', 'https://nikolakarev.edu.mk'),
  school('korcagin', 'Раде Јовчевски Корчагин', 'Rade Jovchevski Korchagin', 'https://rjk.edu.mk'),
  school('josip-broz-tito', 'Јосип Броз Тито', 'Josip Broz Tito', 'https://josipbroztito.edu.mk'),
  school('mihajlo-pupin', 'Михајло Пупин', 'Mihajlo Pupin', 'https://mihajlopupin.edu.mk'),
  school('boro-petrusevski', 'Боро Петрушевски', 'Boro Petrushevski', 'http://www.asuc.edu.mk'),
  school('orce-nikolov', 'Орце Николов', 'Orce Nikolov', 'https://orcenikolov.edu.mk'),
  school('koco-racin', 'Кочо Рацин', 'Kocho Racin', 'https://sugskocoracin.edu.mk'),
  school('pance-arsovski', 'Панче Арсовски', 'Panche Arsovski', 'http://pancearsovski.edu.mk'),
  school('georgi-dimitrov', 'Георги Димитров', 'Georgi Dimitrov', 'https://georgidimitrov.edu.mk'),
  school('vasil-antevski', 'Васил Антевски-Дрен', 'Vasil Antevski-Dren', 'https://vasilantevskidren.edu.mk'),
  school('vlado-tasevski', 'Владо Тасевски', 'Vlado Tasevski', 'https://sugsvladotasevski.edu.mk'),
  school('dimitar-vlahov', 'Димитар Влахов', 'Dimitar Vlahov', 'https://dimitarvlahov.edu.mk'),
  school('braka-miladinovci', 'Браќа Миладиновци', 'Brakja Miladinovci', 'https://brakamiladinovci.edu.mk'),
  school('zdravko-cvetkovski', 'Здравко Цветковски', 'Zdravko Cvetkovski', 'https://zdravkocvetkovski.edu.mk'),
  school('arseni-jovkov', 'Арсени Јовков', 'Arseni Jovkov', 'https://arsenijovkov.edu.mk'),
  school('lazar-tanev', 'Лазар Танев', 'Lazar Tanev', 'https://lazartanev.edu.mk'),
  school('8-septemvri', '8 Септември', '8 September'),
  school('cvetan-dimov', 'Цветан Димов', 'Cvetan Dimov', 'https://cvetandimov.edu.mk'),
  school('karagjozov', 'Д-р Панче Караѓозов', 'Dr Panche Karagjozov', 'https://medpk.edu.mk'),
  school('zef-ljush-marku', 'Зеф Љуш Марку', 'Zef Lush Marku', 'https://zeflushmarku.edu.mk'),
  school('saraj', 'Сарај', 'Saraj', 'https://saraj.edu.mk'),
  school('shaip-jusuf', 'Шаип Јусуф', 'Shaip Jusuf', 'https://sugsshaipjusuf.edu.mk'),
]
