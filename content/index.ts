import {
  contentBundleSchema,
  validateBundle,
  type ContentBundle,
} from "../src/shared/content";
import { concepts, edges } from "./graph";
import { lessons } from "./lessons";
import { vocab } from "./vocab";
import { sentences } from "./sentences";
import { exercises } from "./exercises";

/**
 * The full validated content bundle. Single source of truth for what gets
 * synced into D1. Fails loudly (throws) if content is broken — the app can
 * only be as good as the graph, so it should refuse to build on bad data.
 */
export function buildBundle(): ContentBundle {
  const bundle: ContentBundle = {
    version: 1,
    concepts: concepts.map((c) => {
      const lesson = lessons[c.id];
      if (!lesson) {
        throw new Error(`concept "${c.id}" has no lesson in content/lessons.ts`);
      }
      return {
        ...c,
        body: lesson.body,
        examples: lesson.examples,
        introducesVocab: lesson.introducesVocab,
      };
    }),
    edges,
    vocab,
    sentences,
    exercises,
  };

  const parsed = contentBundleSchema.safeParse(bundle);
  if (!parsed.success) {
    const issues = parsed.error.issues
      .map((i) => `- ${i.path.join(".")}: ${i.message}`)
      .join("\n");
    throw new Error(`content bundle failed schema validation:\n${issues}`);
  }

  const errors = validateBundle(parsed.data);
  if (errors.length > 0) {
    throw new Error(`content bundle failed validation:\n${errors.join("\n")}`);
  }

  return parsed.data;
}
