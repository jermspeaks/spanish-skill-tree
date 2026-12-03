import { useEffect, useState } from "react";

type Health = { ok: boolean; service: string; ts: number };
type Me = { email: string };

export default function App() {
  const [health, setHealth] = useState<Health | null>(null);
  const [me, setMe] = useState<Me | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function get(path: string) {
      const r = await fetch(path);
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      return r.json() as Promise<unknown>;
    }
    (async () => {
      try {
        const [h, m] = await Promise.all([
          get("/api/health") as Promise<Health>,
          get("/api/me") as Promise<Me>,
        ]);
        setHealth(h);
        setMe(m);
      } catch (e) {
        setError((e as Error).message);
      }
    })();
  }, []);

  return (
    <main className="app">
      <h1>Spanish Star Path</h1>
      <p>Lessons · Dictionary · Exercises — scaffolded and running.</p>
      <p>
        Signed in via Cloudflare Access:{" "}
        {me ? <code className="ok">{me.email}</code> : <code className="err">not authenticated</code>}
      </p>
      <p>
        API health:{" "}
        {health ? (
          <code className="ok">ok ({health.service})</code>
        ) : error ? (
          <code className="err">{error}</code>
        ) : (
          "checking…"
        )}
      </p>
    </main>
  );
}
