import type { Changes } from '../../town/types'

/**
 * What changed in Saraj's findings, newest first. `launched`: the day the site is published (ISO). Until it is set, the pages say “since publication”.
 */
export const CHANGES: Changes = { findings: [], method: [
    { date: '2026-12-25', text: { mk: 'Наод 23 сега ги наведува и измените од 17 и 18 ноември 2025, што не ја менуваат вредноста на договорот.', en: 'Finding 23 now also lists the amendments of 17 and 18 November 2025, which do not change the value of the contract.' }, findings: [23] },
    { date: '2026-12-25', text: { mk: 'Кај 6 наоди е додадено што тие не значат или што не е проверено.', en: '6 findings now say what they do not mean, or what was not checked.' }, findings: [4, 5, 8, 9, 15, 18] },
    { date: '2026-12-24', text: { mk: 'Наод 3 е дополнет: прочитана е содржината на службениот гласник бр. 33 од 19.2.2025, и во неа нема буџет.', en: 'Finding 3 is extended: the contents of official gazette no. 33 of 19 Feb 2025 were read, and they list no budget.' }, findings: [3] },
    { date: '2026-12-24', text: { mk: 'Наод 21 е исправен: звучеше како вредноста на договорот да паднала, па пораснала. Износот од 26.280.090 денари е колку самото зголемување, а општината го наведува како грешка при внесувањето.', en: 'Finding 21 is corrected: it read as if the contract’s value had fallen and then risen. The 26,280,090 denars equal the increase itself, and the municipality gives it as an error in entering the amount.' }, findings: [21], wrong: { findings: [21], as: 'corrected', by: 'us' } },
    { date: '2026-12-24', text: { mk: 'Наод 26 (моторни горива) е повлечен. На порталот двете измени се внесени за делот за моторно масло, а не за горивото, и првиот нов износ е ист со вредноста на делот за гориво. Од известувањата не може да се утврди колку навистина се сменил договорот. Бројот не се користи повторно.', en: 'Finding 26 (motor fuels) is withdrawn. On the portal both amendments are entered for the motor-oil part, not for the fuel, and the first new amount is the same as the value of the fuel part. The notices do not make it possible to establish how much the contract really changed. The number is not used again.' }, wrong: { findings: [26], as: 'withdrawn', by: 'us' } },
  ] }
