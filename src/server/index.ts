import { Hono } from "hono";
import { requireAccess, type AppEnv } from "./middleware/access";
import { graphRoutes } from "./routes/graph";
import { lessonRoutes } from "./routes/lesson";
import { vocabRoutes } from "./routes/vocab";
import { exerciseRoutes } from "./routes/exercises";
import { readingRoutes } from "./routes/reading";
import { writingRoutes } from "./routes/writing";
import { statsRoutes } from "./routes/stats";
import { builderRoutes } from "./routes/builder";
import { practiceRoutes } from "./routes/practice";
import { conjugateRoutes } from "./routes/conjugate";
import { readersRoutes } from "./routes/readers";
import { dictionaryRoutes } from "./routes/dictionary";
import { modelRoutes } from "./routes/models";

const app = new Hono<AppEnv>();

app.use("/api/*", requireAccess);
// Model files are user data too — behind Access like everything else.
app.use("/models/*", requireAccess);

app.route("/", graphRoutes);
app.route("/", lessonRoutes);
app.route("/", vocabRoutes);
app.route("/", exerciseRoutes);
app.route("/", readingRoutes);
app.route("/", writingRoutes);
app.route("/", statsRoutes);
app.route("/", builderRoutes);
app.route("/", practiceRoutes);
app.route("/", conjugateRoutes);
app.route("/", readersRoutes);
app.route("/", dictionaryRoutes);
app.route("/", modelRoutes);

app.get("/api/health", (c) => {
  return c.json({ ok: true, service: "spanish-star-path", ts: Date.now() });
});

app.get("/api/me", (c) => {
  return c.json({ email: c.get("user").email });
});

export default app;
