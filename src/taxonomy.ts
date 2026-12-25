import type { T } from './i18n'
import { byBody } from './town/words'

/**
 * The four labels a reader sees (docs/IA-REDESIGN.md, section 5.4). Each answers one question, has a closed list of values and a written rule.
 * - Topic: what part of life does it touch? One primary topic per finding. (src/towns/<town>/classification.ts)
 * - Institution: who is responsible? One per finding. (agencies)
 * - Importance: how much does it matter? Substantial, Important, Small. (priority.ts)
 * - Kind of problem: what is wrong? One per finding. (this file)
 * Plus an evidence line (how sure, how checked), derived from the certainty register.
 * Nothing else is shown to readers as a label. A new label needs an answer to a question none of these answers, a definition, a closed list and a rule.
 */
export type TopicId = 'money' | 'decisions' | 'services' | 'schools' | 'environment' | 'rights' | 'websites' | 'privacy'

export const TOPICS: { id: TopicId; icon: string; label: T; means: T; question: T }[] = [
  { id: 'money', icon: 'coins-hand', label: { mk: 'Пари', en: 'Money' }, means: { mk: 'Буџет, сметки, договори, набавки.', en: 'Budget, accounts, contracts, procurement.' }, question: { mk: 'Каде одат парите?', en: 'Where does the money go?' } },
  { id: 'decisions', icon: 'bank-fill', label: { mk: 'Одлуки и ветувања', en: 'Decisions and promises' }, means: { mk: 'Совет, седници, службен гласник, јавни расправи, ветувања.', en: 'Council, sessions, gazette, public hearings, promises.' }, question: byBody({ mk: 'Што одлучила општината и што ветила?', en: 'What did the council decide, and what did it promise?' }, { mk: 'Што одлучил градот и што ветил?', en: 'What did the council decide, and what did it promise?' }) },
  { id: 'services', icon: 'chat-left-text', label: { mk: 'Услуги и формулари', en: 'Services and forms' }, means: { mk: 'Формулари, е-услуги, даноци, возен ред, пријави.', en: 'Forms, e-services, taxes, timetables, reports.' }, question: { mk: 'Можам ли да средам нешто онлајн?', en: 'Can I get something done online?' } },
  { id: 'schools', icon: 'school', label: { mk: 'Училишта', en: 'Schools' }, means: { mk: 'Училиштата и што законот бара да објават.', en: 'The schools and what the law says they must publish.' }, question: { mk: 'Дали училиштето јавно ги објавува своите податоци?', en: 'Is my school open about its work?' } },
  { id: 'environment', icon: 'bell', label: { mk: 'Животна средина, градежништво и безбедност', en: 'Environment, planning and safety' }, means: { mk: 'Отпад, вода, планови, невреме, предупредувања.', en: 'Waste, water, plans, storms, warnings.' }, question: { mk: 'Дали сум навремено известен?', en: 'Am I informed in time?' } },
  { id: 'rights', icon: 'mail-open', label: { mk: 'Право да знаете', en: 'The right to know' }, means: { mk: 'Службено лице за информации, листа на информации, пријавување, контакти.', en: 'Information officer, list of information, reporting, contacts.' }, question: { mk: 'Кого да прашам и како?', en: 'Whom do I ask, and how?' } },
  { id: 'websites', icon: 'laptop', label: { mk: 'Може ли да се снајдам на сајтовите?', en: 'Do the websites work for me?' }, means: { mk: 'Пристапност, мобилен телефон, јазик, линкови, остатоци од шаблон.', en: 'Accessibility, phones, language, links, template leftovers.' }, question: { mk: 'Можам ли да ги користам?', en: 'Can I use them?' } },
  { id: 'privacy', icon: 'shield-check', label: { mk: 'Приватност и безбедност на сајтовите', en: 'Privacy and security of the websites' }, means: { mk: 'Следење, колачиња, HTTPS, заштита на пошта, лични податоци.', en: 'Tracking, cookies, HTTPS, mail protection, personal data.' }, question: { mk: 'Дали ме следат и дали сајтовите се безбедни?', en: 'Do they track me, and are they safe?' } },
]
export const topicById = (id: TopicId) => TOPICS.find((x) => x.id === id)!

export type ProblemId = 'cant-open' | 'cant-read' | 'out-of-date' | 'not-found' | 'only-part' | 'wrong' | 'on-record'

/** One value per finding. "For information" (id on-record) is a fact worth knowing, not a problem. */
export const PROBLEMS: { id: ProblemId; icon: string; label: T; means: T }[] = [
  { id: 'cant-open', icon: 'slash-circle', label: { mk: 'Не се отвора', en: 'Will not open' }, means: { mk: 'Линк или датотека што прикажува „404“ или воопшто не се отвора.', en: 'A link or file that returns “404” or does not open.' } },
  { id: 'cant-read', icon: 'eye-slash-fill', label: { mk: 'Не може да се чита', en: 'Cannot be read' }, means: { mk: 'Документот се отвора, но страниците се слики (скенирани или фотографирани) или текстот има погрешни букви. Не може да се пребарува, означува или копира, а читач на екран не може да го прочита.', en: 'The document opens, but its pages are pictures (scanned or photographed) or its text has the wrong letters. It cannot be searched, selected or copied, and a screen reader cannot read it.' } },
  { id: 'out-of-date', icon: 'calendar-x', label: { mk: 'Застарено', en: 'Out of date' }, means: { mk: 'Постои, но не се ажурира или е од минати години.', en: 'It exists but stopped being updated, or is from the past.' } },
  { id: 'not-found', icon: 'folder-minus', label: { mk: 'Не е пронајдено', en: 'Not found' }, means: { mk: 'Не го најдовме на сајтот (можеби е на друго место).', en: 'We could not find it on the site (it may be elsewhere).' } },
  { id: 'only-part', icon: 'dash-circle', label: { mk: 'Делумно пронајдено', en: 'Partly found' }, means: { mk: 'Го има само дел од она што треба да постои.', en: 'Part of what should be there is there, not all.' } },
  { id: 'wrong', icon: 'exclamation-circle', label: { mk: 'Погрешно', en: 'Wrong' }, means: { mk: 'Нешто е погрешно или не работи, а секој може да го провери.', en: 'Something wrong or not working that anyone can check.' } },
  { id: 'on-record', icon: 'info-circle', label: { mk: 'Информативно', en: 'For information' }, means: { mk: 'Факт што вреди да се знае. Не е проблем со страницата.', en: 'A fact worth knowing. Not a problem with the site.' } },
]
export const problemById = (id: ProblemId) => PROBLEMS.find((x) => x.id === id)!

/** The evidence line. Bands come from each town's register.ts: 90 and over, 80 to 89, under 80. */
export type EvidenceId = 'confirmed' | 'likely' | 'check'
export const EVIDENCE: Record<EvidenceId, { label: T; means: T }> = {
  confirmed: { label: { mk: 'Потврдено', en: 'Confirmed' }, means: { mk: 'Проверено директно (во прелистувач или во изворниот текст) на наведениот датум.', en: 'Checked directly (in a browser or in the source text) on the date given.' } },
  likely: { label: { mk: 'Веројатно', en: 'Likely' }, means: { mk: 'Проверено, но со мали празнини, кои се наведени.', en: 'Checked, with small gaps that are stated.' } },
  check: { label: { mk: 'Проверете повторно', en: 'Check again' }, means: { mk: 'Помала сигурност: проверете го изворот пред да се потпрете на наодот.', en: 'Less certain: check the source before relying on it.' } },
}
export const evidenceBand = (score?: number): EvidenceId => (score === undefined ? 'check' : score >= 90 ? 'confirmed' : score >= 80 ? 'likely' : 'check')
