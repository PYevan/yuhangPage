import { useSyncExternalStore } from "react";
import { en } from "./en";
import type { Content, Lang } from "./types";
import { zh } from "./zh";

export { profile } from "./shared";
export type * from "./types";

// The current language lives on <html lang>, set before first paint by index.html.
const root = document.documentElement;
const read = (): Lang => (root.lang.toLowerCase().startsWith("zh") ? "zh" : "en");

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(root, { attributes: true, attributeFilter: ["lang"] });
  return () => observer.disconnect();
}

export function useLang(): Lang {
  return useSyncExternalStore(subscribe, read, () => "en");
}

export function useContent(): Content {
  return useLang() === "zh" ? zh : en;
}

/** Switch language, remember it, and keep it in the URL (?lang=zh) so the link can be shared. */
export function setLang(lang: Lang) {
  const apply = () => {
    root.lang = lang === "zh" ? "zh-CN" : "en";
    try {
      localStorage.setItem("lang", lang);
    } catch {
      /* private mode: still switches, just isn't remembered */
    }
    const url = new URL(window.location.href);
    if (lang === "zh") url.searchParams.set("lang", "zh");
    else url.searchParams.delete("lang");
    window.history.replaceState(null, "", url);
  };

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!document.startViewTransition || reduce) {
    apply();
    return;
  }
  // Cross-fade; wait a frame so React has rendered the new language before the snapshot.
  const transition = document.startViewTransition(() => {
    apply();
    return new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
  });
  // A skipped animation (e.g. hidden tab) still switches the language; ignore the rejection.
  transition.ready.catch(() => {});
  transition.finished.catch(() => {});
}

export function toggleLang() {
  setLang(read() === "zh" ? "en" : "zh");
}
