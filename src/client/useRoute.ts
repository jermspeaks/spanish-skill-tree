import { useEffect, useState } from "react";

/**
 * Minimal hash router: "#/" for the map, "#/lesson/<id>" for a lesson page.
 * Keeps URLs bookmarkable without a routing dependency.
 */
export function parseHash(hash: string): Route {
  const h = hash.replace(/^#\/?/, "");
  const match = /^lesson\/([a-z0-9-]+)$/.exec(h);
  if (match) return { name: "lesson", id: match[1] };
  if (h === "dictionary") return { name: "dictionary" };
  if (h === "review") return { name: "review" };
  if (h === "reading" || h.startsWith("reading/")) return { name: "reading", path: h.slice("reading".length) };
  if (h === "writing") return { name: "writing" };
  if (h === "stats") return { name: "stats" };
  if (h === "build") return { name: "builder" };
  if (h === "practice") return { name: "practice" };
  if (h === "fix") return { name: "mistakes" };
  if (h === "conjugate") return { name: "conjugate" };
  if (h === "map") return { name: "map" };
  // Default (and "#/") is the home page; the star path lives at #/map.
  return { name: "home" };
}

export type Route =
  | { name: "home" }
  | { name: "map" }
  | { name: "lesson"; id: string }
  | { name: "dictionary" }
  | { name: "review" }
  | { name: "reading"; path: string }
  | { name: "writing" }
  | { name: "stats" }
  | { name: "builder" }
  | { name: "practice" }
  | { name: "mistakes" }
  | { name: "conjugate" };

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parseHash(window.location.hash));
  useEffect(() => {
    const onChange = () => setRoute(parseHash(window.location.hash));
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  return route;
}
