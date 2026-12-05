import { Hono } from "hono";
import { z } from "zod";
import type { AppEnv } from "../middleware/access";
import { gradeAnswer } from "../grade";
import {
  acceptedAlternates,
  conjugate,
  isThirdPersonOnly,
  IMPERATIVE_PERSONS,
  PERSONS,
  PERSON_PRONOUN,
  TENSES,
  TENSE_CONCEPT,
  TENSE_EN,
  type Person,
  type Tense,
} from "../conjugate";

export const conjugateRoutes = new Hono<AppEnv>();

/**
 * Conjugation practice: pronoun + verb + tense in English → produce the
 * Spanish form. Tenses are gated by mastered concepts (the learner must
 * know the tense), verbs by learned card state (review-or-better), and
 * correct answers bump the verb's uses_count.
 *
 * GET  /api/conjugate/session?limit=12 — sample (verb, tense, person)
 *                                        triples + verb metadata.
 * POST /api/conjugate/check            — grade one answer.
 * POST /api/conjugate/complete         — record the attempt authoritatively.
 */

const verbRowSchema = z.object({
  id: z.number(),
  term: z.string(),
  translation: z.string(),
  state: z.number().nullable(),
});

const tenseSchema = z.enum(TENSES as [Tense, ...Tense[]]);

/** Build a session: learned verbs × mastered tenses, unique verbs. */
conjugateRoutes.get("/api/conjugate/session", async (c) => {
  const limit = Math.min(Number(c.req.query("limit") ?? 12), 25);
  const db = c.env.DB;

  const [verbRes, masteredRes] = await Promise.all([
    db
      .prepare(
        `SELECT v.id, v.term, v.translation, s.state
         FROM vocabulary v JOIN vocab_card_state s ON s.vocab_id = v.id
         WHERE v.part_of_speech = 'verb' AND s.state IN (2, 3)
         ORDER BY s.due`,
      )
      .all(),
    db
      .prepare("SELECT concept_id FROM concept_progress WHERE status = 'mastered'")
      .all<{ concept_id: string }>(),
  ]);

  const verbs = verbRowSchema.array().parse(verbRes.results);
  const mastered = new Set(
    masteredRes.results.map((r) => r.concept_id),
  );
  const allAvailable = TENSES.filter((t) => mastered.has(TENSE_CONCEPT[t]));
  // Optional tense picker: ?tenses=imperfectSubjunctive,imperative
  const requested = (c.req.query("tenses") ?? "")
    .split(",")
    .map((t) => t.trim())
    .filter((t): t is Tense => tenseSchema.safeParse(t).success);
  const availableTenses =
    requested.length > 0 ? allAvailable.filter((t) => requested.includes(t)) : allAvailable;

  if (verbs.length === 0 || availableTenses.length === 0) {
    return c.json({ items: [], availableTenses: [] });
  }

  // Sample without repeating a verb; respect gustar-type person limits
  // and imperative person sets.
  const used = new Set<number>();
  const items: {
    id: string;
    verb: string;
    verbEn: string;
    tense: Tense;
    tenseEn: string;
    person: Person;
    pronoun: string;
  }[] = [];
  let seed = Date.now() % 2147483647;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  const isImperative = (t: Tense) => t === "imperative" || t === "negativeImperative";
  const personsFor = (tense: Tense, term: string): Person[] => {
    if (isThirdPersonOnly(term)) return tense === "imperative" ? [] : ["el", "ellos"];
    if (isImperative(tense)) {
      if (term === "haber") return [];
      return IMPERATIVE_PERSONS;
    }
    return PERSONS;
  };

  const shuffled = [...verbs].sort(() => rand() - 0.5);
  for (const v of shuffled) {
    if (items.length >= limit) break;
    if (used.has(v.id)) continue;
    if (isThirdPersonOnly(v.term) && !mastered.has("gustar-verbs")) continue;

    // Pick a tense this verb can actually be drilled in.
    const usable = availableTenses.filter((t) => personsFor(t, v.term).length > 0);
    if (usable.length === 0) continue;
    const tense = usable[Math.floor(rand() * usable.length)];
    const persons = personsFor(tense, v.term);
    const person = persons[Math.floor(rand() * persons.length)];
    used.add(v.id);
    items.push({
      id: `${v.id}:${tense}:${person}`,
      verb: v.term,
      verbEn: v.translation,
      tense,
      tenseEn: TENSE_EN[tense],
      person,
      pronoun: PERSON_PRONOUN[person],
    });
  }

  return c.json({ items, availableTenses: availableTenses.map((t) => TENSE_EN[t]) });
});

const checkSchema = z.object({
  verb: z.string().min(1),
  tense: tenseSchema,
  person: z.enum(["yo", "tu", "el", "nosotros", "vosotros", "ellos"]),
  text: z.string(),
});

/** Grade one answer against the engine, honoring accepted alternates. */
function gradeConjugation(r: { verb: string; tense: Tense; person: Person; text: string }) {
  const expected = conjugate(r.verb, r.tense, r.person);
  const alsoAccepted = acceptedAlternates(r.verb, r.tense, r.person);
  const score = Math.max(
    gradeAnswer(expected, r.text),
    ...alsoAccepted.map((a) => gradeAnswer(a, r.text)),
  );
  return { expected, alsoAccepted, score: Math.round(score * 100) / 100 };
}

/** Grade one answer against the engine. */
conjugateRoutes.post("/api/conjugate/check", async (c) => {
  const { verb, tense, person, text } = checkSchema.parse(await c.req.json());
  const g = gradeConjugation({ verb, tense, person, text });
  return c.json({
    expected: g.expected,
    alsoAccepted: g.alsoAccepted,
    score: g.score,
  });
});

const completeSchema = z.object({
  results: z
    .array(
      z.object({
        verb: z.string().min(1),
        tense: tenseSchema,
        person: z.enum(["yo", "tu", "el", "nosotros", "vosotros", "ellos"]),
        text: z.string(),
      }),
    )
    .min(1),
});

/** Record the session; correct forms bump the verb's uses_count. */
conjugateRoutes.post("/api/conjugate/complete", async (c) => {
  const { results } = completeSchema.parse(await c.req.json());
  const db = c.env.DB;

  const graded = results.map((r) => {
    const g = gradeConjugation(r);
    return { ...r, ...g };
  });

  const score =
    Math.round((graded.reduce((s, g) => s + g.score, 0) / graded.length) * 100) / 100;

  // Correct production bumps the verb's uses_count.
  for (const g of graded) {
    if (g.score >= 0.9) {
      await db
        .prepare(
          `UPDATE vocab_card_state SET uses_count = uses_count + 1
           WHERE vocab_id = (SELECT id FROM vocabulary WHERE term = ?)`,
        )
        .bind(g.verb)
        .run();
    }
  }

  await db
    .prepare(
      "INSERT INTO exercise_attempt (kind, concept_id, payload, response, score, created_at) VALUES (?, ?, ?, ?, ?, ?)",
    )
    .bind(
      "conjugation",
      null,
      JSON.stringify({ itemCount: graded.length }),
      JSON.stringify({ results: graded }),
      score,
      Date.now(),
    )
    .run();

  return c.json({ score, results: graded });
});
