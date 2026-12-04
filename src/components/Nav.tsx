import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState, type MouseEvent } from "react";
import { useActiveSection } from "../hooks/useActiveSection";
import { toggleTheme, useTheme } from "../hooks/useTheme";

export const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "projects", label: "Projects" },
  { id: "journey", label: "Journey" },
  { id: "contact", label: "Contact" },
];
const IDS = NAV_ITEMS.map((n) => n.id);

const isMac = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform);

export function ThemeButton({ className = "" }: { className?: string }) {
  const theme = useTheme();
  const onClick = (e: MouseEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    toggleTheme({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
  };
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
      className={`grid size-9 place-items-center rounded-full text-muted transition hover:bg-fg/5 hover:text-fg ${className}`}
    >
      {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
    </button>
  );
}

export function Nav({ onOpenPalette }: { onOpenPalette: () => void }) {
  const active = useActiveSection(IDS);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-linear-to-r from-accent via-accent-2 to-accent-3"
      />
      <header className="fixed inset-x-0 top-3 z-40 px-3 sm:top-4">
        <nav
          aria-label="Main"
          className={`mx-auto flex max-w-5xl items-center gap-1 rounded-full border px-2 py-1.5 transition-all duration-300 ${
            scrolled
              ? "border-line bg-bg/70 shadow-lg shadow-black/5 backdrop-blur-xl dark:shadow-black/30"
              : "border-transparent bg-transparent"
          }`}
        >
          <a
            href="#top"
            className="flex items-center gap-2 rounded-full py-1 pr-3 pl-2 font-mono text-sm font-semibold tracking-tight"
          >
            <span className="grid size-7 place-items-center rounded-full bg-fg text-[11px] text-bg">YL</span>
            <span className="hidden sm:inline">yuhang.lian</span>
          </a>

          <ul className="mx-auto hidden items-center md:flex">
            {NAV_ITEMS.map((item) => (
              <li key={item.id} className="relative">
                <a
                  href={`#${item.id}`}
                  aria-current={active === item.id ? "true" : undefined}
                  className={`relative block rounded-full px-4 py-1.5 text-sm transition-colors ${
                    active === item.id ? "text-fg" : "text-muted hover:text-fg"
                  }`}
                >
                  {active === item.id && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-fg/[0.07]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="ml-auto flex items-center gap-1 md:ml-0">
            <button
              type="button"
              onClick={onOpenPalette}
              className="hidden items-center gap-1.5 rounded-full border border-line px-3 py-1.5 font-mono text-xs text-muted transition hover:border-fg/20 hover:text-fg sm:flex"
              aria-label="Open command menu"
            >
              <kbd className="font-mono">{isMac ? "⌘" : "Ctrl"}</kbd>
              <kbd className="font-mono">K</kbd>
            </button>
            <ThemeButton />
            <button
              type="button"
              className="grid size-9 place-items-center rounded-full text-muted hover:text-fg md:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.ul
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.18 }}
              className="mx-auto mt-2 max-w-5xl overflow-hidden rounded-2xl border border-line bg-bg/90 p-2 backdrop-blur-xl md:hidden"
            >
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-4 py-3 text-base text-muted hover:bg-fg/5 hover:text-fg"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    onOpenPalette();
                  }}
                  className="w-full rounded-xl px-4 py-3 text-left text-base text-muted hover:bg-fg/5 hover:text-fg"
                >
                  Quick actions…
                </button>
              </li>
            </motion.ul>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
