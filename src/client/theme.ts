/**
 * Theme switching: data-theme="light" | "dark" on <html>.
 * The inline script in index.html resolves the stored preference
 * (or the system setting) before first paint; this module owns
 * changes after that. No "auto" state persists — the toggle picks a
 * side; delete the localStorage key to follow the system again.
 */
export type Theme = "light" | "dark";

const KEY = "ssp-theme";

function systemTheme(): Theme {
  return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

export function storedTheme(): Theme | null {
  const t = localStorage.getItem(KEY);
  return t === "light" || t === "dark" ? t : null;
}

export function currentTheme(): Theme {
  return storedTheme() ?? systemTheme();
}

export function setTheme(t: Theme) {
  localStorage.setItem(KEY, t);
  document.documentElement.dataset.theme = t;
}

export function toggleTheme(): Theme {
  const next = currentTheme() === "light" ? "dark" : "light";
  setTheme(next);
  return next;
}

/** Follow system changes while the user hasn't picked a side. */
export function watchSystemTheme() {
  if (storedTheme()) return;
  const mq = window.matchMedia("(prefers-color-scheme: light)");
  mq.addEventListener("change", () => {
    document.documentElement.dataset.theme = systemTheme();
  });
}
