/**
 * Theme switching: data-theme="light" | "dark" on <html>.
 * The inline script in index.html resolves the choice (or the system
 * setting) before first paint; this module owns changes after that.
 *
 * The toggle cycles three choices: system → light → dark → system.
 * "system" removes the stored key so the app follows the OS setting
 * (live) — the inline script resolves it the same way.
 */
export type Theme = "light" | "dark";
export type ThemeChoice = Theme | "system";

const KEY = "ssp-theme";

function systemTheme(): Theme {
  return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

function resolved(choice: ThemeChoice): Theme {
  return choice === "system" ? systemTheme() : choice;
}

export function getChoice(): ThemeChoice {
  const t = localStorage.getItem(KEY);
  return t === "light" || t === "dark" ? t : "system";
}

/** The palette actually on screen. */
export function currentTheme(): Theme {
  return resolved(getChoice());
}

function apply(t: Theme) {
  document.documentElement.dataset.theme = t;
}

export function setChoice(choice: ThemeChoice) {
  if (choice === "system") {
    localStorage.removeItem(KEY);
  } else {
    localStorage.setItem(KEY, choice);
  }
  apply(resolved(choice));
}

export function cycleTheme(): ThemeChoice {
  const next: ThemeChoice =
    getChoice() === "system" ? "light" : getChoice() === "light" ? "dark" : "system";
  setChoice(next);
  return next;
}

/** Follow system changes while the user is on "system". */
export function watchSystemTheme() {
  if (getChoice() !== "system") return;
  const mq = window.matchMedia("(prefers-color-scheme: light)");
  mq.addEventListener("change", () => {
    if (getChoice() === "system") apply(systemTheme());
  });
}
