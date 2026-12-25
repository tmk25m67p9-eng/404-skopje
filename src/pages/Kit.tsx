import { CodeAddress } from '../code'
import { AREA } from '../town'
import { Notice } from '../components/Notice'
import { NlTable, NlTableCell, NlTableHead, NlTableRow } from '../ui/nl'
import { MOSTLY_UNREAD } from '../components/ReadBy'
import { PageHead } from '../components/ui'
import { useT, type T } from '../i18n'
import { CopyBlock } from '../smart/tool'

const NEEDS: { f: string; what: T }[] = [
  { f: 'popravi', what: { mk: 'Адреса на страница за пријавување проблеми за градот (или оставете ја проверката)', en: 'Address of a problem-reporting site for the town (or leave the check out)' } },
  { f: 'paperTrail', what: { mk: 'Една вистинска услуга, чекор по чекор од нејзиниот формулар', en: 'One real service, step by step from its form' } },
  { f: 'budget', what: { mk: 'Тековниот буџет по подрачја, препишан од PDF. Збировите мора да се совпаѓаат', en: 'The current budget by area, transcribed from the PDF. The totals must add up' } },
  { f: 'council', what: { mk: 'Одлуките од една седница, по една јасна реченица. Никогаш не копирајте имиња на приватни лица', en: 'One session’s decisions, one plain sentence each. Never copy private individuals’ names' } },
  { f: 'notices', what: { mk: 'Вистински известувања од страницата на општината', en: 'Real notices from the municipality’s site' } },
]

export function Kit() {
  const t = useT()
  return (
    <div className="k-container page prose-page">
      <PageHead
        trail={[{ href: '#/za-proektot', label: { mk: 'За проектот', en: 'About the project' } }, { href: '#/za-proektot/vo-vashiot-grad', label: { mk: 'Направете го во вашиот град', en: 'Do it in your town' } }, { label: { mk: 'Комплетот', en: 'The kit' } }]}
        title={{ mk: 'Комплетот', en: 'The kit' }}
        lead={{ mk: 'Сè што е специфично за една општина е во една датотека и во податоци. Остатокот е заеднички. Нацрт за нов град се прави со една команда. Наодите треба да ги напише и да ги провери човек, а дотогаш стои „Уште нема објавени наоди“.', en: 'Everything specific to one municipality is in one file and in data. The rest is shared. One command makes a draft of a new town. A person should write and check the findings; until then the town says “No findings published yet”.' }}
      />
      {MOSTLY_UNREAD && <p>{t({ mk: 'Овој пример самиот не го направил тоа докрај: повеќето негови наоди не ги прочитал човек.', en: 'This example did not fully do so itself: most of its findings have not been read by a person.' })}</p>}
      {AREA.code ? <CodeAddress /> : <Notice kind="care"><CodeAddress /></Notice>}
      <section className="stack" aria-labelledby="cmds">
        <h2 id="cmds">{t({ mk: 'Команди', en: 'Commands' })}</h2>
        <CopyBlock code label="Terminal" text={`npm run setup               # installs everything
npm run new-town strumica -- https://strumica.gov.mk --mk="Струмица" --en="Strumica"
                               # audits the public site, writes src/towns/strumica/town.ts
npm run dev:town strumica      # that town on its own, its draft included
npm run dev                    # every town listed in site.json, in one site
npm run build                  # static site in dist/, plus open data (JSON, CSV)
npm run export                 # only the open data
npm run licenses               # the open-source credits, from what is installed
npm run probe                  # re-check the addresses of the places in kit/municipalities.mjs
npm run check <town>           # browser checks on every site: accessibility, privacy, security, emergencies, inclusion
npm run evidence <town>        # archive each cited page (screenshot, text fingerprint)
npm run contracts <town> "Општина …"   # every published contract of a public body (e-nabavki), with plain categories`} />
      </section>
      <section className="stack" aria-labelledby="commit">
        <h2 id="commit">{t({ mk: 'Пред првиот запис во git', en: 'Before your first git commit' })}</h2>
        <p>{t({ mk: 'Секој запис во git (commit) трајно ги бележи вашето име, вашата е-пошта, времето и временската зона, и секој може да ги види. Ако не сакате да се знае кој сте, прво извршете ги овие команди. Тие ја намалуваат веројатноста да ве најдат, но не ја отстрануваат.', en: 'Every git commit records your name, your e-mail address, the time and your time zone for good, and anyone can see them. If you do not want to be known, run these commands first. They make it less likely that you are found; they do not rule it out.' })}</p>
        <CopyBlock code label="Terminal" text={`npm run anon:setup                      # a neutral name, for this folder only; says what to do next
npm run anon:check                      # looks for traces of you and lists what it cannot check
npm run anon:commit -- "First version"  # instead of git commit`} />
      </section>
      <section className="stack" aria-labelledby="need">
        <h2 id="need">{t({ mk: 'Што ви треба', en: 'What you need' })}</h2>
        <ul className="plain-list">
          <li>{t({ mk: 'Node 22.12 или понов, Python 3.9 или понов, git и интернет.', en: 'Node 22.12 or newer, Python 3.9 or newer, git and an internet connection.' })}</li>
          <li>{t({ mk: 'Подготовката презема прелистувач (околу 100 MB) и пакетите Pillow, pypdf и PyMuPDF. PyMuPDF е под лиценцата AGPL-3.0; служи само како алатка и ништо од него не влегува во сајтот.', en: 'Setup downloads a browser (about 100 MB) and the packages Pillow, pypdf and PyMuPDF. PyMuPDF is under the AGPL-3.0 licence; it is only a tool and nothing of it goes into the site.' })}</li>
          <li>{t({ mk: 'Направено е за општини во Македонија: законите, порталот за јавни набавки и јазикот. За друга држава би требало многу да се преработи.', en: 'It is made for municipalities in North Macedonia: the laws, the procurement portal and the language. Another country needs much rewriting.' })}</li>
          <li>{t({ mk: 'Не е испробано на секој оперативен систем.', en: 'Not tried on every operating system.' })}</li>
        </ul>
      </section>
      <section className="stack" aria-labelledby="where">
        <h2 id="where">{t({ mk: 'Што каде е', en: 'What is where' })}</h2>
        <ul className="plain-list">
          <li><code>site.json</code>: {t({ mk: 'кои градови или општини ги има во сајтот и како се вика подрачјето. Ако е наведен само еден, нема избор', en: 'which towns or municipalities the site holds and what their area is called. With only one listed there is no chooser' })}</li>
          <li><code>src/towns/&lt;town&gt;/</code>: {t({ mk: 'сè за градот. „card.json“ ги има имињата и адресата; „town.ts“ ги има наодите, услугите и датумите. Без „town.ts“ во списокот стои дека за градот уште нема објавени наоди', en: 'everything about one town. card.json holds its names and address; town.ts its findings, services and dates. Without town.ts the list says that no findings are published yet' })}</li>
          <li><code>src/brand.ts</code>: {t({ mk: 'името и описот. Променете ги за да го направите вашиот', en: 'the name and the tagline. Change them to make it your own' })}</li>
          <li><code>kit/audit.mjs</code>: {t({ mk: 'читање на јавни страници (WordPress преку јавниот API, другите преку насловната страница)', en: 'reads public pages (WordPress through its public API, others through the home page)' })}</li>
          <li><code>kit/check.mjs</code> {t({ mk: 'и', en: 'and' })} <code>kit/sites/&lt;town&gt;.json</code>: {t({ mk: 'проверки во вистински прелистувач на сите страници на градот (пристапност, приватност, безбедност, вонредни состојби, вклученост). Потребен е Chromium (npx playwright install chromium)', en: 'checks in a real browser on every site of the town (accessibility, privacy, security, emergencies, inclusion). Needs Chromium (npx playwright install chromium)' })}</li>
          <li><code>kit/contracts.mjs</code>: {t({ mk: 'ги презема сите објавени договори на една институција од порталот за јавни набавки, со категории, за страницата „Големите пари“', en: 'fetches every published contract of one institution from the procurement portal, with categories, for the “Big money” page' })}</li>
          <li><code>kit/evidence.mjs</code>: {t({ mk: 'архивира секоја цитирана страница (снимка, отпечаток на текстот)', en: 'archives each cited page (screenshot, text fingerprint)' })}</li>
          <li><code>npm run a11y</code>: {t({ mk: 'проверка на пристапност на оваа страница', en: 'accessibility check of this site' })}</li>
          <li><code>scripts/export-data.mjs</code>: {t({ mk: 'отворени податоци (JSON, CSV)', en: 'open data (JSON, CSV)' })}</li>
          <li><code>docs/</code>: {t({ mk: 'правилата, мерилото, анонимноста, истражувањата', en: 'the rules, the yardstick, anonymity, the research' })}</li>
        </ul>
      </section>
      <section className="stack" aria-labelledby="auto">
        <h2 id="auto">{t({ mk: 'Што проверката пополнува сама', en: 'What the audit fills in by itself' })}</h2>
        <p>{t({ mk: 'Слики без опис, погрешно означен јазик, приватни сандачиња, пробен текст, празни страници, дупликати на насловната страница, мешани букви, седници само како видео, најнови PDF на буџетот и гласникот, објави во последните 30 дена. Тоа веднаш ги отвора „Извештајот“ и „Прашај“.', en: 'Images with no description, wrong language, private mailboxes, sample text, empty pages, duplicate home pages, mixed letters, sessions as video only, the newest budget and gazette PDFs, posts in the last 30 days. That makes the “Report card” and “Ask” checks ready straight away.' })}</p>
      </section>
      <section className="stack" aria-labelledby="person">
        <h2 id="person">{t({ mk: 'Што мора да се направи рачно', en: 'What needs a person' })}</h2>
        <div className="tablewrap" tabIndex={0}>
          <NlTable>
            <NlTableRow><NlTableHead>{t({ mk: 'Поле', en: 'Field' })}</NlTableHead><NlTableHead>{t({ mk: 'Што треба да се направи', en: 'What to do' })}</NlTableHead></NlTableRow>
            {NEEDS.map((n) => <NlTableRow key={n.f}><NlTableCell><code>{n.f}</code></NlTableCell><NlTableCell>{t(n.what)}</NlTableCell></NlTableRow>)}
          </NlTable>
        </div>
        <p className="source">{t({ mk: 'Проверка без податоци се гледа само локално, со ознака „Нацрт“. Објавената верзија содржи само готови проверки и само податоци за тој град.', en: 'A check without its data shows only locally, marked “Draft”. A published build contains only the finished checks and only that town’s data.' })}</p>
      </section>
      <section className="stack" aria-labelledby="own">
        <h2 id="own">{t({ mk: 'Направете го свој', en: 'Make it your own' })}</h2>
        <ul className="plain-list">
          <li>{t({ mk: 'Променете го името во src/brand.ts. Во долниот дел од страницата ставете од кој проект е копијата, како љубезност, не обврска.', en: 'Change the name in src/brand.ts. In the footer say which project the copy came from, as a courtesy, not an obligation.' })}</li>
          <li>{t({ mk: 'Јазици: додадете ги вашите во текстовите (секој текст има „mk“ и „en“).', en: 'Languages: add yours to the texts (each text has “mk” and “en”).' })}</li>
          <li>{t({ mk: 'Правилата, мерилото и текстот се ваши за менување. Прочитајте зошто постојат пред да ги смените.', en: 'The rules, the yardstick and the wording are yours to change. Read why they exist before you change them.' })}</li>
          <li>{t({ mk: 'Нема регистар, одобрување или мрежа. Копијата не должи ништо на никого.', en: 'There is no registry, approval or network. A copy owes nobody anything.' })}</li>
        </ul>
      </section>
      <p><a href="#/za-proektot/vo-vashiot-grad/prirachnik">{t({ mk: 'Прирачникот', en: 'The playbook' })}</a> · <a href="#/za-proektot/vo-vashiot-grad/obrasci">{t({ mk: 'Обрасци', en: 'Templates' })}</a></p>
    </div>
  )
}
