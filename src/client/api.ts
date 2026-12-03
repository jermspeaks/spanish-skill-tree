import type { GraphPayload, LessonPayload } from "../shared/graph";

async function get<T>(path: string): Promise<T> {
  const r = await fetch(path);
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return (await r.json()) as T;
}

export const api = {
  graph: () => get<GraphPayload>("/api/graph"),
  lesson: (id: string) => get<LessonPayload>(`/api/lesson/${id}`),
  me: () => get<{ email: string }>("/api/me"),
};
