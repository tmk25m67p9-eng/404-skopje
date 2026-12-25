/** Macedonian letters as people type them without a Cyrillic keyboard. Letters with a mark lose it, so „ш“, “š”, “sh” and “s” are all “s”. */
const LETTERS: Record<string, string> = {
  а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', ѓ: 'g', е: 'e', ж: 'z', з: 'z', ѕ: 'dz', и: 'i', ј: 'j', к: 'k', л: 'l', љ: 'l', м: 'm', н: 'n', њ: 'n', о: 'o', п: 'p',
  р: 'r', с: 's', т: 't', ќ: 'k', у: 'u', ф: 'f', х: 'h', ц: 'c', ч: 'c', џ: 'dz', ш: 's',
}

/** One spelling for a word written in Cyrillic, in Latin letters with marks, or in plain ones: „буџет“, “budžet” and “budzhet” all give “budzet”. For comparing only, never shown. */
export const asLatin = (text: string) => text.toLowerCase().normalize('NFC').replace(/[а-џ]/g, (c) => LETTERS[c] ?? c)
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/([zcs])h/g, '$1').replace(/([gkln])j/g, '$1')
