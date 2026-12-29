import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, Copy, CornerDownLeft, Download, Hash, Languages, Mail, Moon, Search } from "lucide-react";
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type ComponentType, type KeyboardEvent } from "react";
import { createPortal } from "react-dom";
import { profile, toggleLang, useContent } from "../content";
import { useInert } from "../hooks/useInert";
import { toggleTheme } from "../hooks/useTheme";
import { useCopyEmail } from "./Contact";
import { LinkedInIcon } from "./ui/BrandIcons";
import { goToSection } from "./Writing";

type Group = "goto" | "actions" | "links";

type Action = {
  id: string;
  group: Group;
  label: string;
  hint?: string;
  Icon: ComponentType<{ className?: string }>;
  run: () => void;
};

type Props = { open: boolean; onClose: () => void };

/** ⌘K / Ctrl+K menu for jumping around the page and quick actions. */
export function CommandPalette({ open, onClose }: Props) {
  const { contact, nav, palette } = useContent();
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const listRef = useRef<HTMLUListElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const returnTo = useRef<HTMLElement | null>(null);
  const { copied, copy } = useCopyEmail();
  const closeTimer = useRef<number | undefined>(undefined);
  // Closing or reopening the menu drops a pending close.
  useEffect(() => () => window.clearTimeout(closeTimer.current), [open]);

  // Escape closes the menu only. Listening during capture means an article or slide underneath never sees it.
  useEffect(() => {
    if (!open) return;
    const onEscape = (e: globalThis.KeyboardEvent) => {
      if (e.key !== "Escape") return;
      e.stopPropagation();
      // While Chinese input is composing, Escape cancels the text, not the menu.
      if (e.isComposing) return;
      e.preventDefault();
      onClose();
    };
    window.addEventListener("keydown", onEscape, true);
    return () => window.removeEventListener("keydown", onEscape, true);
  }, [open, onClose]);

  // Called before the focus effect below, so on close the page is usable again before focus returns to it.
  useInert(open);
  // Remember what had focus, move it into the search box, and give it back on close.
  useLayoutEffect(() => {
    if (!open) return;
    returnTo.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    inputRef.current?.focus();
    return () => returnTo.current?.focus();
  }, [open]);

  const actions = useMemo<Action[]>(() => {
    const openTab = (url: string) => () => window.open(url, "_blank", "noopener,noreferrer");
    return [
      ...nav.items.map(
        (n): Action => ({
          id: n.id,
          group: "goto",
          label: n.label,
          Icon: Hash,
          run: () => goToSection(n.id),
        }),
      ),
      { id: "copy", group: "actions", label: palette.copyEmail, hint: profile.email, Icon: Copy, run: copy },
      { id: "mail", group: "actions", label: palette.sendEmail, Icon: Mail, run: () => (window.location.href = `mailto:${profile.email}`) },
      { id: "cv", group: "actions", label: palette.downloadCv, hint: "PDF", Icon: Download, run: openTab(profile.cv) },
      { id: "lang", group: "actions", label: nav.switchLang, hint: "EN / 中文", Icon: Languages, run: toggleLang },
      { id: "theme", group: "actions", label: palette.toggleTheme, Icon: Moon, run: () => toggleTheme() },
      { id: "li", group: "links", label: "LinkedIn", hint: profile.handles.linkedin, Icon: LinkedInIcon, run: openTab(profile.links.linkedin) },
    ];
  }, [copy, nav, palette]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter((a) => `${palette.groups[a.group]} ${a.label} ${a.hint ?? ""}`.toLowerCase().includes(q));
  }, [actions, palette.groups, query]);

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
    // Copying leaves the menu up for a moment, so the confirmation can be seen.
    if (a.id === "copy") {
      a.run();
      window.clearTimeout(closeTimer.current);
      closeTimer.current = window.setTimeout(onClose, 900);
      return;
    }
    onClose();
    // Let the dialog close before scrolling or opening a tab.
    window.setTimeout(a.run, 60);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    // Enter and the arrows belong to the input method while it is composing.
    if (e.nativeEvent.isComposing) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setIndex((i) => (i + 1) % Math.max(results.length, 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIndex((i) => (i - 1 + results.length) % Math.max(results.length, 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      execute(results[index]);
    }
  };

  let lastGroup: Group | null = null;

  return createPortal(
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
            aria-label={nav.commandMenu}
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
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={palette.placeholder}
                aria-label={palette.searchLabel}
                aria-controls="palette-list"
                aria-activedescendant={results[index] ? `palette-${results[index]!.id}` : undefined}
                className="h-13 flex-1 bg-transparent text-[15px] outline-none placeholder:text-subtle"
              />
              <kbd className="rounded border border-line px-1.5 py-0.5 font-mono text-[10px] text-subtle">ESC</kbd>
            </div>

            <ul id="palette-list" ref={listRef} role="listbox" className="max-h-80 overflow-y-auto p-2">
              {results.length === 0 && <li className="px-3 py-8 text-center text-sm text-subtle">{palette.noResults(query)}</li>}
              {results.map((a, i) => {
                const header = a.group !== lastGroup ? palette.groups[a.group] : null;
                lastGroup = a.group;
                const selected = i === index;
                const done = a.id === "copy" && copied;
                const Icon = done ? Check : a.Icon;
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
                      <Icon className={`size-4 ${selected ? "text-accent" : ""}`} />
                      <span className="flex-1">{done ? contact.copied : a.label}</span>
                      {a.hint && <span className="font-mono text-xs text-subtle">{a.hint}</span>}
                      {selected &&
                        (a.group === "links" ? (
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
              <span>{palette.navigate}</span>
              <span>{palette.select}</span>
              <span className="ml-auto">yuhang.lian</span>
              <span className="sr-only" aria-live="polite">
                {copied ? contact.copiedAnnounce : ""}
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
