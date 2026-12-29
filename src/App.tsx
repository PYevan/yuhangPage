import { MotionConfig } from "motion/react";
import { useEffect, useLayoutEffect, useState } from "react";
import { About } from "./components/About";
import { CommandPalette } from "./components/CommandPalette";
import { Contact, Footer } from "./components/Contact";
import { Hero } from "./components/Hero";
import { Journey } from "./components/Journey";
import { Nav } from "./components/Nav";
import { Projects } from "./components/Projects";
import { Stats } from "./components/Stats";
import { Work } from "./components/Work";
import { Writing } from "./components/Writing";
import { useContent } from "./content";

export default function App() {
  const content = useContent();
  const [paletteOpen, setPaletteOpen] = useState(false);

  // Keep the tab title and description in the current language. A layout effect, so it runs before
  // an open article sets its own title (Writing.tsx) instead of overwriting it.
  useLayoutEffect(() => {
    document.title = content.meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", content.meta.description);
  }, [content]);

  // The browser tries to jump to #section before React has rendered it; do it once we have.
  useEffect(() => {
    // Section ids are plain ASCII, so no decoding (which throws on a malformed address like /#%).
    const id = window.location.hash.slice(1);
    if (id) requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[80] focus:rounded-full focus:bg-fg focus:px-4 focus:py-2 focus:text-bg"
      >
        {content.nav.skip}
      </a>
      <div className="grain" aria-hidden="true" />
      <Nav onOpenPalette={() => setPaletteOpen(true)} />
      <main id="main">
        <Hero />
        <Stats />
        <About />
        <Work />
        <Projects />
        <Writing />
        <Journey />
        <Contact />
      </main>
      <Footer />
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </MotionConfig>
  );
}
