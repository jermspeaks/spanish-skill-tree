/**
 * Sync content/ into D1. Content is the source of truth; D1 rows are
 * upserted so ids (and therefore card state / progress) stay stable.
 * Never deletes vocabulary — removing a word from the seed leaves it in
 * the dictionary (you learned it; deleting it would lose FSRS state).
 */
import { execSync } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { buildBundle } from "../content";
import { drills } from "../content/drills";
import { drillsSchema } from "../src/shared/drills";

const remote = process.argv.includes("--remote");
const flag = remote ? "--remote" : "--local";

function esc(value: string): string {
  return value.replace(/'/g, "''");
}

/** Noun gender from the article in the seed term ("el libro" → m). SQL literal. */
function genderOf(term: string, pos: string): string {
  if (pos !== "noun") return "NULL";
  const m = term.match(/^(el|los|la|las)\s/i);
  if (!m) return "NULL";
  return m[1].toLowerCase().startsWith("la") ? "'f'" : "'m'";
}

const bundle = buildBundle();

const statements: string[] = [];

// Edges are stateless: rebuild them wholesale.
statements.push("DELETE FROM concept_edge;");

for (const c of bundle.concepts) {
  statements.push(
    `INSERT INTO concept (id, title, summary, kind, content, sort_key, introduces_vocab, examples) VALUES ('${esc(c.id)}', '${esc(c.title)}', '${esc(c.summary)}', '${esc(c.kind)}', '${esc(c.body)}', ${c.sortKey}, '${esc(JSON.stringify(c.introducesVocab))}', '${esc(JSON.stringify(c.examples))}') ` +
      `ON CONFLICT(id) DO UPDATE SET title = excluded.title, summary = excluded.summary, kind = excluded.kind, content = excluded.content, sort_key = excluded.sort_key, introduces_vocab = excluded.introduces_vocab, examples = excluded.examples;`,
  );
}

for (const e of bundle.edges) {
  statements.push(
    `INSERT INTO concept_edge (from_concept, to_concept) VALUES ('${esc(e.from)}', '${esc(e.to)}');`,
  );
}

for (const v of bundle.vocab) {
  statements.push(
    `INSERT INTO vocabulary (term, translation, part_of_speech, example_sentence, tags, gender, added_at) VALUES ('${esc(v.term)}', '${esc(v.translation)}', '${esc(v.partOfSpeech)}', '${esc(v.exampleSentence)}', '${esc(JSON.stringify(v.tags))}', ${genderOf(v.term, v.partOfSpeech)}, ${Date.now()}) ` +
      `ON CONFLICT(term) DO UPDATE SET translation = excluded.translation, part_of_speech = excluded.part_of_speech, example_sentence = excluded.example_sentence, tags = excluded.tags, gender = excluded.gender;`,
  );
}

for (const s of bundle.sentences) {
  statements.push(
    `INSERT INTO sentence (text, translation, requires_vocab, requires_concepts) VALUES ('${esc(s.text)}', '${esc(s.translation)}', '${esc(JSON.stringify(s.requiresVocab))}', '${esc(JSON.stringify(s.requiresConcepts))}') ` +
      `ON CONFLICT(text) DO UPDATE SET translation = excluded.translation, requires_vocab = excluded.requires_vocab, requires_concepts = excluded.requires_concepts;`,
  );
}

// Rule drills are stateless content: rebuild them wholesale.
statements.push("DELETE FROM rule_drill;");
const parsedDrills = drillsSchema.parse(drills);
for (const d of parsedDrills) {
  statements.push(
    `INSERT INTO rule_drill (id, title, mnemonic, concept_ids, choice, write) VALUES ('${esc(d.id)}', '${esc(d.title)}', '${esc(d.mnemonic)}', '${esc(JSON.stringify(d.conceptIds))}', '${esc(JSON.stringify(d.choice))}', '${esc(JSON.stringify(d.write))}');`,
  );
}

// Exercises are stateless content: rebuild them wholesale (the miss bank
// is app state and is never touched here). Every item gets a row; the
// base (variant 0) runs in the lesson, variations feed mistake practice.
statements.push("DELETE FROM exercise;");
for (const [conceptId, families] of Object.entries(bundle.exercises)) {
  families.forEach((f, idx) => {
    [f.base, ...f.variations].forEach((item, variant) => {
      const exId = `${conceptId}:${f.id}#${variant}`;
      statements.push(
        `INSERT INTO exercise (id, concept_id, idx, family_id, variant, kind, scenario, prompt, answer, accept, en, hint) VALUES ('${esc(exId)}', '${esc(conceptId)}', ${idx}, '${esc(f.id)}', ${variant}, '${f.kind}', '${esc(f.scenario)}', '${esc(item.prompt)}', '${esc(item.answer)}', '${esc(JSON.stringify(item.accept))}', ${item.en ? `'${esc(item.en)}'` : "NULL"}, ${item.hint ? `'${esc(item.hint)}'` : "NULL"});`,
      );
    });
  });
}

const sql = statements.join("\n");
const dir = mkdtempSync(join(tmpdir(), "ssp-sync-"));
const file = join(dir, "content.sql");
writeFileSync(file, sql);

execSync(
  `npx wrangler d1 execute spanish-db ${flag} --file "${file}" --yes`,
  { stdio: "inherit", cwd: join(import.meta.dirname, "..") },
);

console.log(
  `synced (${remote ? "remote" : "local"}): ${bundle.concepts.length} concepts, ` +
    `${bundle.vocab.length} vocab, ${bundle.sentences.length} sentences`,
);
