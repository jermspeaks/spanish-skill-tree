import { Hono } from "hono";

const app = new Hono<{ Bindings: Env }>();

app.get("/api/health", (c) => {
  return c.json({ ok: true, service: "spanish-star-path", ts: Date.now() });
});

// 401 catch-all for /api/* until Access JWT middleware lands in Phase 1.
app.all("/api/*", (c) => c.json({ error: "not found" }, 404));

export default app;
