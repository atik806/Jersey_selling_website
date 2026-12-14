export const THEME_STORAGE_KEY = "kitline-theme";

export type Theme = "light" | "dark";

export function isTheme(value: unknown): value is Theme {
  return value === "light" || value === "dark";
}

export function resolveTheme(savedTheme: unknown, prefersDark: boolean): Theme {
  return isTheme(savedTheme) ? savedTheme : prefersDark ? "dark" : "light";
}

/** Runs before hydration so the correct palette is painted on the first frame. */
export const THEME_INIT_SCRIPT = `
  (() => {
    let savedTheme = null;
    try { savedTheme = localStorage.getItem("${THEME_STORAGE_KEY}"); } catch {}
    const theme = savedTheme === "light" || savedTheme === "dark"
      ? savedTheme
      : matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
  })();
`;
