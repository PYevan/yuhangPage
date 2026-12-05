import { useLayoutEffect } from "react";

/** How many overlays are open; the page stays inert until the last one closes. */
let holds = 0;

/**
 * While `active`, makes the page under an overlay inert: Tab, clicks and screen readers stay in
 * the overlay. Overlays must therefore render outside #root (a portal to document.body).
 * A layout effect, so the page is usable again before any effect moves focus back into it.
 */
export function useInert(active: boolean) {
  useLayoutEffect(() => {
    const root = document.getElementById("root");
    if (!active || !root) return;
    holds += 1;
    root.inert = true;
    return () => {
      holds -= 1;
      if (holds === 0) root.inert = false;
    };
  }, [active]);
}
