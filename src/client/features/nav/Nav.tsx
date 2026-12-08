import { useState } from "react";
import { useRoute } from "../../useRoute";
import type { Route } from "../../useRoute";
import { cycleTheme, getChoice, type ThemeChoice } from "../../theme";

/**
 * One hash router instance drives App; this just renders nav links.
 * Kept here so App stays focused on page switching.
 *
 * Desktop keeps the daily drivers inline and tucks the rest behind a
 * "more ▾" dropdown. On mobile the hamburger shows everything flat
 * (the dropdown chrome dissolves via display: contents).
 */
export function Nav({
  route,
  dueCount,
}: {
  route: Route;
  dueCount: number | null;
}) {
  const [open, setOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [choice, setChoice] = useState<ThemeChoice>(getChoice());
  const nextLabel: Record<ThemeChoice, string> = {
    system: "light",
    light: "dark",
    dark: "system",
  };

  const primary: { href: string; label: string; active: boolean }[] = [
    { href: "#/", label: "home", active: route.name === "home" },
    { href: "#/dictionary", label: "dictionary", active: route.name === "dictionary" },
    { href: "#/reading", label: "reading", active: route.name === "reading" },
    { href: "#/writing", label: "writing", active: route.name === "writing" },
  ];
  const secondary: { href: string; label: string; active: boolean }[] = [
    { href: "#/stats", label: "stats", active: route.name === "stats" },
    { href: "#/build", label: "build", active: route.name === "builder" },
    { href: "#/practice", label: "practice", active: route.name === "practice" },
    { href: "#/conjugate", label: "conjugate", active: route.name === "conjugate" },
    { href: "#/map", label: "star path", active: route.name === "map" },
  ];
  const moreActive = secondary.some((l) => l.active);

  const onNavigate = () => {
    setOpen(false);
    setMoreOpen(false);
  };
  const onCycleTheme = () => setChoice(cycleTheme());

  return (
    <nav className={`nav ${open ? "nav--open" : ""}`}>
      <button
        className="nav-toggle"
        aria-expanded={open}
        aria-label="navigation menu"
        onClick={() => setOpen((o) => !o)}
      >
        <span />
        <span />
        <span />
      </button>
      <div className="nav-links">
        {primary.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className={l.active ? "active" : ""}
            onClick={onNavigate}
          >
            {l.label}
          </a>
        ))}
        <a
          href="#/review"
          className={route.name === "review" ? "active" : ""}
          onClick={onNavigate}
        >
          reviews{dueCount !== null && dueCount > 0 ? ` (${dueCount})` : ""}
        </a>
        <div className={`nav-more ${moreOpen ? "nav-more--open" : ""}`}>
          <button
            type="button"
            className={`nav-more-btn ${moreActive ? "active" : ""}`}
            aria-expanded={moreOpen}
            aria-label="more pages"
            onClick={() => setMoreOpen((o) => !o)}
          >
            more ▾
          </button>
          <div className="nav-more-links">
            {secondary.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={l.active ? "active" : ""}
                onClick={onNavigate}
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
        <button
          type="button"
          className="nav-theme"
          title={`theme: ${choice} — click for ${nextLabel[choice]}`}
          aria-label={`theme is ${choice}; switch to ${nextLabel[choice]} mode`}
          onClick={() => {
            onCycleTheme();
            setOpen(false);
          }}
        >
          {choice === "light" ? "☀ light" : choice === "dark" ? "☾ dark" : "◐ system"}
        </button>
      </div>
    </nav>
  );
}

/** Re-export so App can share one hook. */
export { useRoute };
