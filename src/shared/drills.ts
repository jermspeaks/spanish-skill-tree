import { z } from "zod";

/**
 * Grammar-rule drills: hand-authored practice for critical rules with
 * fork-style choices (ser/estar, por/para...) and write items, each drill
 * carrying its mnemonic so the hint is always one tap away.
 */

export const drillChoiceSchema = z.object({
  /** Spanish sentence with ___ marking the fork. */
  es: z.string().min(1),
  /** 2-3 candidate words; one is the answer. */
  options: z.array(z.string().min(1)).min(2).max(3),
  /** The correct option (exact string from options). */
  answer: z.string().min(1),
  /** English gloss shown after answering. */
  en: z.string().min(1),
});

export const drillWriteSchema = z.object({
  en: z.string().min(1),
  es: z.string().min(1),
});

export const drillSchema = z.object({
  id: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
  title: z.string().min(1),
  /** The rule's mnemonic — shown as an on-demand hint. */
  mnemonic: z.string().min(1),
  /** Concept ids the rule lives in (must exist in the graph). */
  conceptIds: z.array(z.string()).default([]),
  choice: z.array(drillChoiceSchema).min(1),
  write: z.array(drillWriteSchema).min(1),
});

export const drillsSchema = z.array(drillSchema);

export type DrillChoice = z.infer<typeof drillChoiceSchema>;
export type DrillWrite = z.infer<typeof drillWriteSchema>;
export type Drill = z.infer<typeof drillSchema>;

/**
 * Validate a drill list against the concept graph: fork answers must be
 * one of their options, and concept ids must exist.
 */
export function validateDrills(drills: Drill[], conceptIds: Set<string>): string[] {
  const errors: string[] = [];
  for (const d of drills) {
    for (const c of d.conceptIds) {
      if (!conceptIds.has(c)) errors.push(`drill "${d.id}" references unknown concept "${c}"`);
    }
    for (const [i, item] of d.choice.entries()) {
      if (!item.options.includes(item.answer)) {
        errors.push(`drill "${d.id}" choice ${i}: answer not in options`);
      }
      if (new Set(item.options).size !== item.options.length) {
        errors.push(`drill "${d.id}" choice ${i}: duplicate options`);
      }
      if (!item.es.includes("___")) {
        errors.push(`drill "${d.id}" choice ${i}: es must contain "___"`);
      }
    }
  }
  return errors;
}
