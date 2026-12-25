import { PageHead } from '../components/ui'
import { ToolList } from '../components/ToolList'
import { useT } from '../i18n'
import { byBody } from '../town/words'
import { TOWN } from '../town'

/** "How it could be": the prototype tools, in one list. */
export function HowItCouldBe() {
  const t = useT()
  return (
    <div className="k-container page">
      <PageHead
        trail={[{ label: { mk: 'Како може подобро', en: 'How it could be' } }]}
        title={{ mk: 'Како може подобро', en: 'How it could be' }}
        lead={byBody({ mk: 'Прототипи на алатки, направени од јавните материјали на општината. Тоа не се официјални услуги: ништо не се испраќа до општината.', en: 'Prototype tools made from the municipality’s public material. They are not official services: nothing is sent to the municipality.' }, { mk: 'Алатки прототипи направени од јавните материјали на градот. Не се официјални услуги: ништо не се испраќа до градот.', en: 'Prototype tools made from the City’s public material. They are not official services: nothing is sent to the City.' })}
      />
      <ToolList />
      <p>{t(TOWN.checkedTranscript ? { mk: 'Читливите документи и седниците се во ', en: 'The readable documents and the sessions are in ' } : { mk: 'Јавните документи се во ', en: 'The public documents are in ' })}<a href="#/dokumenti">{t({ mk: '„Документи“', en: '“Documents”' })}</a>{t(byBody({ mk: '. Писмото до општината е ', en: '. The letter to the municipality is ' }, { mk: '. Писмото до градот е ', en: '. The letter to the City is ' }))}<a href="#/prashaj">{t({ mk: '„Пратете барање“', en: '“Send a request”' })}</a>.</p>
    </div>
  )
}
