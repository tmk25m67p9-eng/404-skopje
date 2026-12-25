/**
 * Findings whose institutions are set by hand, not read from their wording (src/agencies.ts). Only the title of the body changes here;
 * no wording, fact, number or source of the finding does. Drafted 18 Dec 2026 by an unattended run; not approved.
 */
export const INSTITUTIONS: Record<number, string[]> = {
  19: ['council', 'oou-gpetrov', 'oou-pindzur', 'oou-berovski'],
  24: ['jodg-rositsa'],
  37: ['council'], // the notice speaks of a kindergarten but names none; the contract is the municipality's
  39: ['council'], 40: ['council'], 41: ['council'], 42: ['council'],
}
