import { useRoute } from "../../useRoute";
import type { Route } from "../../useRoute";

/**
 * One hash router instance drives App; this just renders nav links.
 * Kept here so App stays focused on page switching.
 */
export function Nav({
  route,
  dueCount,
}: {
  route: Route;
  dueCount: number | null;
}) {
  const links: { href: string; label: string; active: boolean }[] = [
    { href: "#/", label: "star path", active: route.name === "map" },
    { href: "#/dictionary", label: "dictionary", active: route.name === "dictionary" },
    { href: "#/reading", label: "reading", active: route.name === "reading" },
    { href: "#/writing", label: "writing", active: route.name === "writing" },
    { href: "#/stats", label: "stats", active: route.name === "stats" },
  ];
  return (
    <nav className="nav">
      {links.map((l) => (
        <a key={l.href} href={l.href} className={l.active ? "active" : ""}>
          {l.label}
        </a>
      ))}
      <a href="#/review" className={route.name === "review" ? "active" : ""}>
        reviews{dueCount !== null && dueCount > 0 ? ` (${dueCount})` : ""}
      </a>
    </nav>
  );
}

/** Re-export so App can share one hook. */
export { useRoute };
