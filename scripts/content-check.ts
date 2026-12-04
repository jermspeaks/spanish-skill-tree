import { buildBundle } from "../content";
import { drills } from "../content/drills";
import { drillsSchema, validateDrills } from "../src/shared/drills";

try {
  const bundle = buildBundle();
  const parsed = drillsSchema.parse(drills);
  const conceptIds = new Set(bundle.concepts.map((c) => c.id));
  const drillErrors = validateDrills(parsed, conceptIds);
  if (drillErrors.length > 0) {
    throw new Error(`drills failed validation:\n${drillErrors.join("\n")}`);
  }
  const choiceItems = parsed.reduce((n, d) => n + d.choice.length, 0);
  const writeItems = parsed.reduce((n, d) => n + d.write.length, 0);
  console.log(
    `content OK — ${bundle.concepts.length} concepts, ${bundle.edges.length} edges, ` +
      `${bundle.vocab.length} vocab items, ${bundle.sentences.length} sentences, ` +
      `${parsed.length} rule drills (${choiceItems} choice, ${writeItems} write)`,
  );
} catch (e) {
  console.error((e as Error).message);
  process.exit(1);
}
