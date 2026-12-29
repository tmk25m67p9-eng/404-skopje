import { NlIconCard } from '../ui/nl'
import { useT } from '../i18n'
import { TOWN, SHOW_DRAFTS } from '../town'

type Tool = { id: 'budget' | 'sessions'; icon: string; href: string; title: { mk: string; en: string }; desc: { mk: string; en: string }; open: boolean }

/** The two worked examples of "how it should be": a scanned document made readable, and council sessions made searchable. Listed only when they can be opened. */
const B = TOWN.readableBudget
const TOOLS: Tool[] = [
  ...(B ? [{ id: 'budget' as const, icon: 'file-pdf', href: `#/dokumenti/izdanija?d=${B.doc}`, open: !!TOWN.documents?.some((d) => d.slug === B.doc && (SHOW_DRAFTS || d.publish)), title: B.title, desc: B.text }] : []),
  { id: 'sessions', icon: 'bank-fill', href: '#/dokumenti/sednici', open: !!TOWN.checkedTranscript,
    title: { mk: 'Седница на Советот со транскрипт', en: 'A council session with a transcript' },
    desc: { mk: 'Дел од една седница како пример: текстот може да се пребарува, поделен е на поглавја, означени се гласањата, а секој дел води до точното место во видеото.', en: 'Part of one session, as an example: searchable text, chapters, voting points and a link to the video at the exact second.' } },
]

const FOR_TOPIC: Record<string, Tool['id']> = { money: 'budget', decisions: 'sessions' }

/** Which finding shows which example under "How it should be" is named in the town's data. */
export const shouldBeForFinding = (n: number) => TOOLS.find((x) => TOWN.exampleFindings?.[x.id] === n && x.open)
export const shouldBeForTopic = (topic: string) => TOOLS.find((x) => x.id === FOR_TOPIC[topic] && x.open)

function Cards({ list }: { list: Tool[] }) {
  const t = useT()
  return (
    <div className={`cardgrid3 cardgrid3--n${list.length}`}>
      {list.map((x) => (
        <NlIconCard key={x.id} icon={x.icon} title={t(x.title)} href={x.href} link={t({ mk: 'Погледнете како изгледа', en: 'See how it looks' })}>{t(x.desc)}</NlIconCard>
      ))}
    </div>
  )
}

/** Topic or finding page: one example, introduced by a heading. */
export function ShouldBe({ tool }: { tool: Tool }) {
  const t = useT()
  return (
    <section className="hubsec" aria-labelledby="sb-h">
      <h2 id="sb-h">{t({ mk: 'Како би требало да биде', en: 'How it should be' })}</h2>
      <Cards list={[tool]} />
    </section>
  )
}

/** The two examples as cards, for the home page. */
export function Examples() {
  const list = TOOLS.filter((x) => x.open)
  return list.length ? <Cards list={list} /> : null
}
