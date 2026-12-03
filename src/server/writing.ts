import { containsTerm, gradeAnswer, wordDiff, type DiffOp } from "./grade";

/**
 * Writing-exercise generation. Pure functions — unit-tested, no DB or
 * framework here. Like checkpoints, prompts are identified by an id that
 * fully encodes their reference answer, so the POST endpoints can re-derive
 * and re-grade authoritatively without trusting the client.
 */

export type ExamplePair = { es: string; en: string };

export type MasteredConcept = {
  id: string;
  title: string;
  examples: ExamplePair[];
};

export type KnownVocab = {
  id: number;
  term: string;
  translation: string;
  exampleSentence: string | null;
};

export type WritingItem =
  | {
      id: string; // "example:<conceptId>:<index>"
      kind: "translate";
      prompt: string; // the English to translate
      conceptId: string;
      conceptTitle: string;
    }
  | {
      id: string; // "produce:<vocabId>"
      kind: "produce";
      prompt: string; // instruction naming the target word
      vocabId: number;
      term: string;
      termTranslation: string;
    };

/** One graded item, as both /check and /complete return it. */
export type WritingResult = {
  itemId: string;
  kind: "translate" | "produce";
  expected: string;
  got: string;
  score: number;
  diff: DiffOp[];
  /** produce items: did the answer actually use the target word? */
  usedTarget: boolean;
};

/** The reference answer for an item id, re-derived from content state. */
export function referenceFor(
  itemId: string,
  conceptsById: Map<string, MasteredConcept>,
  vocabById: Map<number, KnownVocab>,
): { kind: "translate" | "produce"; expected: string; term: string | null } | null {
  const exampleMatch = /^example:([a-z0-9-]+):(\d+)$/.exec(itemId);
  if (exampleMatch) {
    const concept = conceptsById.get(exampleMatch[1]);
    const index = Number(exampleMatch[2]);
    if (!concept || !Number.isInteger(index) || index < 0 || index >= concept.examples.length) {
      return null;
    }
    return { kind: "translate", expected: concept.examples[index].es, term: null };
  }

  const produceMatch = /^produce:(\d+)$/.exec(itemId);
  if (produceMatch) {
    const vocab = vocabById.get(Number(produceMatch[1]));
    if (!vocab || !vocab.exampleSentence) return null;
    return {
      kind: "produce",
      expected: vocab.exampleSentence,
      term: vocab.term,
    };
  }

  return null;
}

/** Grade one answer against its reference. */
export function gradeWriting(
  itemId: string,
  got: string,
  conceptsById: Map<string, MasteredConcept>,
  vocabById: Map<number, KnownVocab>,
): WritingResult | null {
  const ref = referenceFor(itemId, conceptsById, vocabById);
  if (!ref) return null;
  return {
    itemId,
    kind: ref.kind,
    expected: ref.expected,
    got,
    score: gradeAnswer(ref.expected, got),
    diff: wordDiff(ref.expected, got),
    usedTarget: ref.term === null ? false : containsTerm(got, ref.term),
  };
}

/**
 * Build a writing session: translate prompts drawn from mastered concepts'
 * examples, plus guided-production prompts built on known vocab's example
 * sentences. Producing needs solid knowledge, so only review-or-better
 * cards are eligible, with due-soon words preferred for reinforcement.
 *
 * Selection samples with the injected rng (GET-time variety is fine — item
 * ids fully determine their reference answers for grading).
 */
export function selectWriting(
  concepts: MasteredConcept[],
  vocab: KnownVocab[],
  cardStates: Map<number, { state: number | null; due: number | null }>,
  masteredIds: Set<string>,
  opts: {
    limit: number;
    now: number;
    dueSoonWindowMs?: number;
    rng?: () => number;
  },
): WritingItem[] {
  const limit = Math.max(0, opts.limit);
  const windowMs = opts.dueSoonWindowMs ?? 48 * 60 * 60 * 1000;
  const rng = opts.rng ?? Math.random;

  const KNOWN_STATES = new Set([2, 3]);
  const cutoff = opts.now + windowMs;

  const shuffled = <T,>(list: T[]): T[] => {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  // Produce pool: known vocab with an example sentence, due-soon first.
  const produceEligible = vocab.filter((v) => {
    if (!v.exampleSentence) return false;
    const card = cardStates.get(v.id);
    return card?.state !== null && card !== undefined && KNOWN_STATES.has(card.state);
  });
  const dueSoon = produceEligible.filter((v) => {
    const due = cardStates.get(v.id)?.due;
    return due !== null && due !== undefined && due <= cutoff;
  });
  const producePool: KnownVocab[] = [...shuffled(dueSoon), ...shuffled(
    produceEligible.filter((v) => !dueSoon.includes(v)),
  )];

  // Translate pool: examples from mastered concepts.
  const translatePool: { conceptId: string; conceptTitle: string; es: string; en: string; index: number }[] = [];
  for (const concept of concepts) {
    if (!masteredIds.has(concept.id)) continue;
    concept.examples.forEach((ex, index) => {
      translatePool.push({
        conceptId: concept.id,
        conceptTitle: concept.title,
        es: ex.es,
        en: ex.en,
        index,
      });
    });
  }

  const half = Math.floor(limit / 2);
  const pickedTranslate = shuffled(translatePool).slice(0, half);
  const pickedProduce = producePool.slice(0, limit - pickedTranslate.length);
  // Top up whichever pool came short.
  const remaining = limit - pickedTranslate.length - pickedProduce.length;
  if (remaining > 0) {
    const usedTranslate = new Set(pickedTranslate);
    pickedTranslate.push(
      ...shuffled(translatePool.filter((t) => !usedTranslate.has(t))).slice(0, remaining),
    );
  }

  const items: WritingItem[] = [];
  for (const t of pickedTranslate) {
    items.push({
      id: `example:${t.conceptId}:${t.index}`,
      kind: "translate",
      prompt: t.en,
      conceptId: t.conceptId,
      conceptTitle: t.conceptTitle,
    });
  }
  for (const v of pickedProduce) {
    items.push({
      id: `produce:${v.id}`,
      kind: "produce",
      prompt: `Write a sentence using "${v.term}"`,
      vocabId: v.id,
      term: v.term,
      termTranslation: v.translation,
    });
  }
  return shuffled(items);
}
