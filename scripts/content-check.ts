import { buildBundle } from "../content";

try {
  const bundle = buildBundle();
  console.log(
    `content OK — ${bundle.concepts.length} concepts, ${bundle.edges.length} edges, ` +
      `${bundle.vocab.length} vocab items, ${bundle.sentences.length} sentences`,
  );
} catch (e) {
  console.error((e as Error).message);
  process.exit(1);
}
