import { TOWN } from './town'
import type { T } from './i18n'
import { byBody } from './town/words'
import { CODE_OFFER } from './code'

/**
 * The words of the home page, in the order a first-time reader needs them: what this is, the problem, the aim, how it was
 * checked, what was found and why it matters, and the prototype tools. Plain language; one idea per block.
 * What is particular to a town (the problem sentence and the examples) comes from its data file.
 */
const full = TOWN.fullName
export const HOME_COPY = {
  title: byBody({ mk: 'Имате право да знаете. Општината е должна да ви покаже.', en: 'You have the right to know. The municipality has the duty to show.' }, { mk: 'Имате право да знаете. Градот има обврска да покаже.', en: 'You have the right to know. The City has the duty to show.' }),
  lead: { mk: `Проверка на сајтовите на ${full.mk}.`, en: `A check of the websites of the ${full.en}.` } as T,
  problemH: { mk: 'Проблемот', en: 'The problem' } as T,
  problem: TOWN.home?.problem ?? { mk: 'Законот бара буџетот, одлуките и услугите да бидат јавни и достапни. На интернет, многу од тоа тешко се наоѓа или не може да се прочита.', en: 'The law requires the budget, decisions and services to be public and accessible. Online, much of it is hard to find or cannot be read.' },
  aimH: { mk: 'Целта', en: 'The aim' } as T,
  aim: { mk: 'Секој жител да може да го најде, да го прочита и да го заврши она што му треба. И секој друг град да може истото да го провери кај себе.', en: 'Every resident should be able to find, read and finish what they need. And any other town should be able to check the same at home.' } as T,
  howH: { mk: 'Како е проверено', en: 'How it was checked' } as T,
  how: [
    [{ mk: 'Како обичен жител', en: 'As an ordinary resident' }, TOWN.notes?.howChecked ?? { mk: 'Ги отворавме страниците и ги читавме документите.', en: 'Pages were opened and documents read.' }],
    [{ mk: 'Со извор и датум', en: 'With a source and a date' }, { mk: 'Секој наод кажува каде е видено и како да го проверите сами.', en: 'Each finding says where it was seen and how to check it yourself.' }],
    [{ mk: 'Со пример како може да биде', en: 'With an example of better' }, { mk: 'За дел од проблемите направивме прототип на алатка.', en: 'For some of the problems there is a prototype tool.' }],
  ] as [T, T][],
  foundH: { mk: 'Што е најдено и зошто е важно', en: 'What was found, and why it matters' } as T,
  toolsH: { mk: 'Како може подобро', en: 'How it could be' } as T,
  tools: byBody({ mk: 'Прототипи на алатки, направени од јавните материјали. Тоа не се официјални услуги и ништо не се испраќа до општината.', en: 'Prototype tools made from public material. They are not official services and nothing is sent to the municipality.' }, { mk: 'Алатки прототипи направени од јавните материјали. Не се официјални услуги и ништо не се испраќа до градот.', en: 'Prototype tools made from public material. They are not official services and nothing is sent to the City.' }) as T,
  townH: { mk: 'Истото може за секој град', en: 'Any town can do the same' } as T,
  town: CODE_OFFER,
  townLink: { mk: 'Како да почнете', en: 'How to start' } as T,
}
