import { Hono } from "hono";
import type { AppEnv } from "../middleware/access";

/**
 * Serves the Phonon TTS model files from R2, same-origin, so the
 * browser runtime needs no CORS and the files work under cross-origin
 * isolation. Gated on Hugging Face, so the app can't fetch them from
 * the Hub directly — re-hosting them here is the documented path under
 * the model's CC BY-NC licence.
 *
 * Filenames are allowlisted: the bucket path holds only these files,
 * but fail closed anyway.
 */
const ALLOWED: Record<string, string> = {
  "config.json": "application/json",
  "tokenizer.json": "application/json",
  "model.q8.gguf": "application/octet-stream",
  "default-voice.safetensors": "application/octet-stream",
  "iker.safetensors": "application/octet-stream",
};

export const modelRoutes = new Hono<AppEnv>();

modelRoutes.get("/models/phonon-es/:file", async (c) => {
  const file = c.req.param("file");
  const contentType = ALLOWED[file];
  if (!contentType) return c.text("not found", 404);

  const object = await c.env.MODELS.get(`phonon-es/${file}`);
  if (object === null) return c.text("not found", 404);

  // Stream straight through; the browser caches them (immutable — the
  // pinned files never change under the same name).
  return new Response(object.body, {
    headers: {
      "content-type": contentType,
      "content-length": String(object.size),
      "cache-control": "public, max-age=31536000, immutable",
      etag: object.httpEtag,
    },
  });
});
