import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useMemo, useState, type MouseEvent } from "react";
import { toggleLang, useContent } from "../content";
import { useActiveSection } from "../hooks/useActiveSection";
import { toggleTheme, useTheme } from "../hooks/useTheme";

const isMac = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform);

const iconButton = "grid size-9 place-items-center rounded-full text-muted transition hover:bg-fg/5 hover:text-fg";

function ThemeButton() {
  const theme = useTheme();
  const { nav } = useContent();
  const onClick = (e: MouseEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    toggleTheme({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
  };
  return (
    <button type="button" onClick={onClick} aria-label={theme === "dark" ? nav.toLight : nav.toDark} className={iconButton}>
      {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
    </button>
  );
}

/** Shows the language you'd switch *to*: "中" on the English page, "EN" on the Chinese one. */
function LangButton() {
  const { lang, nav } = useContent();
  return (
    <button
      type="button"
      onClick={toggleLang}
      aria-label={nav.switchLang}
      title={nav.switchLang}
      className={`${iconButton} text-[13px] font-medium`}
    >
      <span lang={lang === "zh" ? "en" : "zh-CN"}>{lang === "zh" ? "EN" : "中"}</span>
    </button>
  );
}

export function Nav({ onOpenPalette }: { onOpenPalette: () => void }) {
  const { nav } = useContent();
  const ids = useMemo(() => nav.items.map((n) => n.id), [nav.items]);
  const active = useActiveSection(ids);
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

  // The phone menu closes on its own: a tap outside it, a scroll, or Escape.
  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", close, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", close);
    };
  }, [open]);

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-linear-to-r from-accent via-accent-2 to-accent-3"
      />
      <AnimatePresence>
        {open && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-30 bg-bg/40 backdrop-blur-[2px] md:hidden"
          />
        )}
      </AnimatePresence>
      {/* A tap in the header's side gutters also counts as outside the menu. */}
      <header className="fixed inset-x-0 top-3 z-40 px-3 sm:top-4" onClick={(e) => e.target === e.currentTarget && setOpen(false)}>
        <nav
          aria-label="Main"
          className={`mx-auto flex max-w-5xl items-center gap-1 rounded-full border px-2 py-1.5 transition-all duration-300 ${
            scrolled || open
              ? "border-line bg-bg/70 shadow-lg shadow-black/5 backdrop-blur-xl dark:shadow-black/30"
              : "border-transparent bg-transparent"
          }`}
        >
          <a href="#top" className="flex items-center gap-2 rounded-full py-1 pr-3 pl-2 font-mono text-sm font-semibold tracking-tight">
            <span className="grid size-7 place-items-center rounded-full bg-fg text-[11px] text-bg">YL</span>
            <span className="hidden sm:inline">yuhang.lian</span>
          </a>

          <ul className="mx-auto hidden items-center md:flex">
            {nav.items.map((item) => (
              <li key={item.id} className="relative">
                <a
                  href={`#${item.id}`}
                  aria-current={active === item.id ? "location" : undefined}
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
              className="mr-1 hidden items-center gap-1 rounded-full border border-line px-3 py-1.5 font-mono text-xs text-muted transition hover:border-fg/20 hover:text-fg sm:flex"
              aria-label={nav.commandMenu}
            >
              <kbd className="font-mono">{isMac ? "⌘" : "Ctrl"}</kbd>
              <kbd className="font-mono">K</kbd>
            </button>
            <LangButton />
            <ThemeButton />
            <button
              type="button"
              className="grid size-9 place-items-center rounded-full text-muted hover:text-fg md:hidden"
              aria-label={open ? nav.closeMenu : nav.openMenu}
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
              className="mx-auto mt-2 grid max-w-5xl grid-cols-2 gap-1 overflow-hidden rounded-2xl border border-line bg-bg/95 p-2 shadow-xl shadow-black/10 backdrop-blur-xl md:hidden dark:shadow-black/40"
            >
              {nav.items.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={active === item.id ? "location" : undefined}
                    onClick={() => setOpen(false)}
                    className={`block rounded-xl px-4 py-2.5 text-[15px] transition-colors ${
                      active === item.id ? "bg-fg/[0.07] text-fg" : "text-muted hover:bg-fg/5 hover:text-fg"
                    }`}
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
                  className="w-full rounded-xl px-4 py-2.5 text-left text-[15px] text-muted transition-colors hover:bg-fg/5 hover:text-fg"
                >
                  {nav.quickActions}
                </button>
              </li>
            </motion.ul>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
