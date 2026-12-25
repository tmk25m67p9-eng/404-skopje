import { Notice } from '../components/Notice'
import { NextLinks } from '../smart/NextLinks'
import { PageHead } from '../components/ui'
import { useT } from '../i18n'
import { CHAPTERS } from '../content/playbook'
import { Legal } from '../laws'

export function Playbook() {
  const t = useT()
  return (
    <div className="k-container page prose-page">
      <PageHead
        trail={[{ href: '#/za-proektot', label: { mk: 'За проектот', en: 'About the project' } }, { href: '#/za-proektot/vo-vashiot-grad', label: { mk: 'Направете го во вашиот град', en: 'Do it in your town' } }, { label: { mk: 'Прирачник', en: 'Playbook' } }]}
        title={{ mk: 'Прирачник: осум поглавја', en: 'Playbook: eight chapters' }}
        lead={{ mk: 'Како да се направи ова во друг град, чекор по чекор.', en: 'How to do this in another town, step by step.' }}
      />
      {CHAPTERS.map((c) => (
        <section className="stack" key={c.id} id={c.id} aria-labelledby={`${c.id}-h`}>
          <h2 id={`${c.id}-h`}>{t(c.title)}</h2>
          <p className="lead">{t(c.summary)}</p>
          <h3>{t({ mk: 'Што да направите', en: 'What to do' })}</h3>
          <ol className="sm-todo">{c.do.map((d, i) => <li key={i}><span aria-hidden="true">{i + 1}</span><p><Legal>{t(d)}</Legal></p></li>)}</ol>
          <Notice kind="care" title={t({ mk: 'Внимавајте', en: 'Watch out' })}>
            <ul className="plain-list">{c.watch.map((w, i) => <li key={i}><Legal>{t(w)}</Legal></li>)}</ul>
          </Notice>
        </section>
      ))}
      <NextLinks links={[
        { href: '#/za-proektot/vo-vashiot-grad/komplet', label: { mk: 'Комплетот', en: 'The kit' }, text: { mk: 'Командите и што каде е.', en: 'The commands and what is where.' } },
        { href: '#/za-proektot/vo-vashiot-grad/obrasci', label: { mk: 'Обрасци', en: 'Templates' }, text: { mk: 'Текстови за копирање.', en: 'Texts to copy.' } },
        { href: '#/za-proektot/metod#merilo', label: { mk: 'Мерилото', en: 'The yardstick' }, text: { mk: 'Што треба да може да очекува граѓанинот.', en: 'What a citizen should be able to expect.' } },
      ]} />
    </div>
  )
}
