import { useEffect, useState } from "react";

type Health = { ok: boolean; service: string; ts: number };

export default function App() {
  const [health, setHealth] = useState<Health | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function check() {
      try {
        const r = await fetch("/api/health");
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        const data = (await r.json()) as Health;
        setHealth(data);
      } catch (e) {
        setError((e as Error).message);
      }
    }
    check();
  }, []);

  return (
    <main className="app">
      <h1>Spanish Star Path</h1>
      <p>Lessons · Dictionary · Exercises — scaffolded and running.</p>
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
