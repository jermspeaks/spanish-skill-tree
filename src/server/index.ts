import { Hono } from "hono";
import { requireAccess, type AppEnv } from "./middleware/access";

const app = new Hono<AppEnv>();

app.use("/api/*", requireAccess);

app.get("/api/health", (c) => {
  return c.json({ ok: true, service: "spanish-star-path", ts: Date.now() });
});

app.get("/api/me", (c) => {
  return c.json({ email: c.get("user").email });
});

export default app;
