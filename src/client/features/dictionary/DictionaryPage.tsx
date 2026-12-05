import { useEffect, useState } from "react";
import { api } from "../../api";
import { CARD_STATE_LABEL, type VocabEntry } from "../../../shared/vocab";

const STATE_CLASS: Record<number, string> = {
  0: "new",
  1: "learning",
  2: "review",
  3: "relearning",
};

export function DictionaryPage() {
  const [entries, setEntries] = useState<VocabEntry[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [term, setTerm] = useState("");
  const [translation, setTranslation] = useState("");
  const [adding, setAdding] = useState(false);

  const load = () =>
    api
      .vocabulary()
      .then((r) => setEntries(r.entries))
      .catch((e) => setError((e as Error).message));

  useEffect(() => {
    load();
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!term.trim() || !translation.trim()) return;
    setAdding(true);
    try {
      await api.addWord({ term: term.trim(), translation: translation.trim() });
      setTerm("");
      setTranslation("");
      await load();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setAdding(false);
    }
  };

  if (error) return <p className="error">{error}</p>;
  if (!entries) return <p className="loading">loading dictionary…</p>;

  return (
    <div className="dictionary">
      <a href="#/" className="back">← back to star path</a>
      <h1>Dictionary</h1>
      <p className="hint">
        {entries.length} words. Completing lessons and exercises grows this — proficiency comes from use, not exposure.
      </p>

      <form className="add-word" onSubmit={submit}>
        <input
          placeholder="palabra"
          value={term}
          onChange={(e) => setTerm(e.target.value)}
        />
        <input
          placeholder="English"
          value={translation}
          onChange={(e) => setTranslation(e.target.value)}
        />
        <button type="submit" disabled={adding || !term.trim() || !translation.trim()}>
          add
        </button>
      </form>

      <table className="dict-table">
        <thead>
          <tr>
            <th>Spanish</th>
            <th>English</th>
            <th>State</th>
            <th>Reps</th>
            <th>Uses</th>
            <th>Due</th>
          </tr>
        </thead>
        <tbody>
          {entries.map((v) => {
            const due = v.card
              ? new Date(v.card.due)
              : null;
            const dueStr =
              due === null
                ? "—"
                : due.getTime() < Date.now()
                  ? "now"
                  : due.toLocaleDateString();
            return (
              <tr key={v.id}>
                <td className="term">
                  {v.term}
                  {v.gender && <span className="dict-gender">{v.gender === "f" ? " ♀" : " ♂"}</span>}
                </td>
                <td>{v.translation}</td>
                <td>
                  {v.card ? (
                    <span className={`state-chip state-chip--${STATE_CLASS[v.card.state] ?? "new"}`}>
                      {CARD_STATE_LABEL[v.card.state] ?? "?"}
                    </span>
                  ) : (
                    "—"
                  )}
                </td>
                <td>{v.card?.reps ?? 0}</td>
                <td>{v.card?.usesCount ?? 0}</td>
                <td>{dueStr}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
