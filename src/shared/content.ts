import { z } from "zod";

/** A concept node on the star path. */
export const conceptSchema = z.object({
  id: z
    .string()
    .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "concept id must be a kebab-case slug"),
  title: z.string().min(1),
  summary: z.string().min(1),
  kind: z.enum(["conjugation", "grammar", "vocab-theme", "idiom"]),
  sortKey: z.number().int().nonnegative(),
  /** Lesson body in markdown. Authored in content/lessons. */
  body: z.string().min(1),
  /** Example sentences used by the lesson page and checkpoint generation. */
  examples: z.array(
    z.object({
      es: z.string().min(1),
      en: z.string().min(1),
    }),
  ),
  /** Vocab terms this lesson introduces (must exist in the vocabulary seed). */
  introducesVocab: z.array(z.string()).default([]),
});

export const edgeSchema = z.object({
  from: z.string(),
  to: z.string(),
});

export const vocabSchema = z.object({
  term: z.string().min(1),
  translation: z.string().min(1),
  partOfSpeech: z.enum([
    "noun",
    "verb",
    "adjective",
    "determiner",
    "adverb",
    "phrase",
    "preposition",
    "pronoun",
    "connector",
    "number",
  ]),
  exampleSentence: z.string().min(1),
  tags: z.array(z.string()).default([]),
});

export const sentenceSchema = z.object({
  text: z.string().min(1),
  translation: z.string().min(1),
  /** Vocab terms (exact matches) a reader must know before this sentence. */
  requiresVocab: z.array(z.string()).default([]),
  /** Concept ids a reader must have mastered before this sentence. */
  requiresConcepts: z.array(z.string()).default([]),
});

export const contentBundleSchema = z.object({
  version: z.number().int().positive(),
  concepts: z.array(conceptSchema),
  edges: z.array(edgeSchema),
  vocab: z.array(vocabSchema),
  sentences: z.array(sentenceSchema),
});

export type Concept = z.infer<typeof conceptSchema>;
export type Edge = z.infer<typeof edgeSchema>;
export type Vocab = z.infer<typeof vocabSchema>;
export type Sentence = z.infer<typeof sentenceSchema>;
export type ContentBundle = z.infer<typeof contentBundleSchema>;

/**
 * Referential validation beyond per-item shape: edges point at real
 * concepts, introduced vocab exists in the seed, and sentence requirements
 * are satisfiable.
 */
export function validateBundle(bundle: ContentBundle): string[] {
  const errors: string[] = [];
  const conceptIds = new Set(bundle.concepts.map((c) => c.id));
  const terms = new Set(bundle.vocab.map((v) => v.term));

  for (const edge of bundle.edges) {
    if (!conceptIds.has(edge.from)) {
      errors.push(`edge references unknown concept "${edge.from}"`);
    }
    if (!conceptIds.has(edge.to)) {
      errors.push(`edge references unknown concept "${edge.to}"`);
    }
  }

  for (const concept of bundle.concepts) {
    for (const term of concept.introducesVocab) {
      if (!terms.has(term)) {
        errors.push(
          `concept "${concept.id}" introduces unknown vocab "${term}"`,
        );
      }
    }
  }

  for (const sentence of bundle.sentences) {
    for (const term of sentence.requiresVocab) {
      if (!terms.has(term)) {
        errors.push(
          `sentence "${sentence.text}" requires unknown vocab "${term}"`,
        );
      }
    }
    for (const conceptId of sentence.requiresConcepts) {
      if (!conceptIds.has(conceptId)) {
        errors.push(
          `sentence "${sentence.text}" requires unknown concept "${conceptId}"`,
        );
      }
    }
  }

  // Sentence texts must be unique — the D1 table enforces it, and a dup
  // would silently overwrite the earlier sentence's tags at sync time.
  const seenTexts = new Set<string>();
  for (const sentence of bundle.sentences) {
    if (seenTexts.has(sentence.text)) {
      errors.push(`duplicate sentence text "${sentence.text}"`);
    }
    seenTexts.add(sentence.text);
  }

  // Same for vocab terms: the sync upserts on term, so a duplicate would
  // silently overwrite the earlier entry's translation and example.
  const seenTerms = new Set<string>();
  for (const v of bundle.vocab) {
    if (seenTerms.has(v.term)) {
      errors.push(`duplicate vocab term "${v.term}"`);
    }
    seenTerms.add(v.term);
  }

  // Cycle check on the prerequisite graph (edges are prerequisite -> dependent).
  const adj = new Map<string, string[]>();
  for (const edge of bundle.edges) {
    const list = adj.get(edge.from) ?? [];
    list.push(edge.to);
    adj.set(edge.from, list);
  }
  const state = new Map<string, "visiting" | "done">();
  const visit = (id: string): void => {
    const s = state.get(id);
    if (s === "visiting") {
      errors.push(`concept graph contains a cycle involving "${id}"`);
      return;
    }
    if (s === "done") return;
    state.set(id, "visiting");
    for (const dep of adj.get(id) ?? []) visit(dep);
    state.set(id, "done");
  };
  for (const concept of bundle.concepts) visit(concept.id);

  return errors;
}
