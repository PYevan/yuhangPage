import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Copy, CornerDownLeft, Hash, Mail, Moon, Search } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type ComponentType, type KeyboardEvent } from "react";
import { profile } from "../data/profile";
import { toggleTheme } from "../hooks/useTheme";
import { useCopyEmail } from "./Contact";
import { NAV_ITEMS } from "./Nav";
import { GitHubIcon, LinkedInIcon } from "./ui/BrandIcons";

type Action = {
  id: string;
  group: "Go to" | "Actions" | "Links";
  label: string;
  hint?: string;
  Icon: ComponentType<{ className?: string }>;
  run: () => void;
};

type Props = { open: boolean; onClose: () => void };

/** ⌘K / Ctrl+K menu for jumping around the page and quick actions. */
export function CommandPalette({ open, onClose }: Props) {
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const listRef = useRef<HTMLUListElement>(null);
  const { copy } = useCopyEmail();

  const actions = useMemo<Action[]>(() => {
    const open = (url: string) => () => window.open(url, "_blank", "noopener,noreferrer");
    return [
      ...NAV_ITEMS.map((n) => ({
        id: n.id,
        group: "Go to" as const,
        label: n.label,
        Icon: Hash,
        run: () => document.getElementById(n.id)?.scrollIntoView({ behavior: "smooth" }),
      })),
      { id: "copy", group: "Actions", label: "Copy email address", hint: profile.email, Icon: Copy, run: copy },
      { id: "mail", group: "Actions", label: "Send an email", Icon: Mail, run: () => (window.location.href = `mailto:${profile.email}`) },
      { id: "theme", group: "Actions", label: "Toggle light / dark theme", Icon: Moon, run: () => toggleTheme() },
      { id: "gh", group: "Links", label: "GitHub", hint: "@PYevan", Icon: GitHubIcon, run: open(profile.links.github) },
      { id: "li", group: "Links", label: "LinkedIn", hint: "in/yuhang-lian", Icon: LinkedInIcon, run: open(profile.links.linkedin) },
    ];
  }, [copy]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? actions.filter((a) => `${a.group} ${a.label} ${a.hint ?? ""}`.toLowerCase().includes(q)) : actions;
  }, [actions, query]);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setIndex(0);
  }, [open]);

  useEffect(() => setIndex(0), [query]);

  useEffect(() => {
    listRef.current?.querySelector(`[data-index="${index}"]`)?.scrollIntoView({ block: "nearest" });
  }, [index]);

  const execute = (a: Action | undefined) => {
    if (!a) return;
    onClose();
    // Let the dialog close before scrolling or opening a tab.
    window.setTimeout(a.run, 60);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setIndex((i) => (i + 1) % Math.max(results.length, 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIndex((i) => (i - 1 + results.length) % Math.max(results.length, 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      execute(results[index]);
    } else if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    }
  };

  let lastGroup = "";

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[70] flex items-start justify-center px-4 pt-[14vh]">
          <motion.div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command menu"
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -6 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-line bg-bg/95 shadow-2xl shadow-black/30 backdrop-blur-xl"
            onKeyDown={onKeyDown}
          >
            <div className="flex items-center gap-3 border-b border-line px-4">
              <Search className="size-4 text-subtle" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or search…"
                aria-label="Search commands"
                aria-controls="palette-list"
                aria-activedescendant={results[index] ? `palette-${results[index]!.id}` : undefined}
                className="h-13 flex-1 bg-transparent text-[15px] outline-none placeholder:text-subtle"
              />
              <kbd className="rounded border border-line px-1.5 py-0.5 font-mono text-[10px] text-subtle">ESC</kbd>
            </div>

            <ul id="palette-list" ref={listRef} role="listbox" className="max-h-80 overflow-y-auto p-2">
              {results.length === 0 && <li className="px-3 py-8 text-center text-sm text-subtle">No results for “{query}”</li>}
              {results.map((a, i) => {
                const header = a.group !== lastGroup ? a.group : null;
                lastGroup = a.group;
                const selected = i === index;
                return (
                  <li key={a.id} role="presentation">
                    {header && <p className="px-3 pt-3 pb-1.5 font-mono text-[10px] tracking-widest text-subtle uppercase">{header}</p>}
                    <div
                      id={`palette-${a.id}`}
                      role="option"
                      aria-selected={selected}
                      data-index={i}
                      onMouseMove={() => setIndex(i)}
                      onClick={() => execute(a)}
                      className={`flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors ${
                        selected ? "bg-fg/[0.07] text-fg" : "text-muted"
                      }`}
                    >
                      <a.Icon className={`size-4 ${selected ? "text-accent" : ""}`} />
                      <span className="flex-1">{a.label}</span>
                      {a.hint && <span className="font-mono text-xs text-subtle">{a.hint}</span>}
                      {selected &&
                        (a.group === "Links" ? (
                          <ArrowUpRight className="size-3.5 text-subtle" />
                        ) : (
                          <CornerDownLeft className="size-3.5 text-subtle" />
                        ))}
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-4 border-t border-line px-4 py-2.5 font-mono text-[10px] text-subtle">
              <span>↑↓ navigate</span>
              <span>↵ select</span>
              <span className="ml-auto">yuhang.lian</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
