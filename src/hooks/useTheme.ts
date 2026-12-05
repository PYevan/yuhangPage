import { useSyncExternalStore } from "react";

export type Theme = "dark" | "light";

const root = document.documentElement;
const read = (): Theme => (root.classList.contains("dark") ? "dark" : "light");

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(root, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}

export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, read, () => "dark");
}

/** Same values as --bg in index.css. */
const THEME_COLOR: Record<Theme, string> = { dark: "#08080b", light: "#fafaf9" };

/** Point the browser's UI colour (mobile address bar) at the chosen theme. */
function syncThemeColor(theme: Theme) {
  for (const meta of document.querySelectorAll('meta[name="theme-color"]')) {
    meta.setAttribute("content", THEME_COLOR[theme]);
    meta.removeAttribute("media");
  }
}

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Switch theme; when supported, reveal the new theme as a circle growing from (x, y). */
export function toggleTheme(origin?: { x: number; y: number }) {
  const next: Theme = read() === "dark" ? "light" : "dark";
  const apply = () => {
    root.classList.toggle("dark", next === "dark");
    syncThemeColor(next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* private mode: theme still switches, just isn't remembered */
    }
  };

  if (!document.startViewTransition || prefersReducedMotion()) {
    apply();
    return;
  }

  const x = origin?.x ?? window.innerWidth / 2;
  const y = origin?.y ?? 0;
  const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

  root.classList.add("theme-vt");
  const transition = document.startViewTransition(apply);
  // The browser may skip the animation (e.g. hidden tab); the theme still changes, so just clean up.
  const cleanup = () => root.classList.remove("theme-vt");
  transition.finished.then(cleanup, cleanup);
  transition.ready
    .then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 550, easing: "cubic-bezier(.4,0,.2,1)", pseudoElement: "::view-transition-new(root)" },
      );
    })
    .catch(() => {});
}
