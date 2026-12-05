import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useContent, type Slide } from "../content";
import { useInert } from "../hooks/useInert";

/**
 * Opens a slide at full size over the page. `open` remembers the button that opened it, so focus
 * goes back there on close; render `view` once, anywhere in the caller.
 */
export function useSlideView() {
  const [slide, setSlide] = useState<Slide | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  const open = (next: Slide, from: HTMLElement) => {
    opener.current = from;
    setSlide(next);
  };
  const close = useCallback(() => setSlide(null), []);
  useInert(slide !== null);
  useEffect(() => {
    if (!slide) opener.current?.focus();
  }, [slide]);
  const view = createPortal(
    <AnimatePresence>{slide && <SlideView key={slide.file} slide={slide} close={close} />}</AnimatePresence>,
    document.body,
  );
  return { open, view };
}

/** A click anywhere or Escape closes it. */
function SlideView({ slide, close }: { slide: Slide; close: () => void }) {
  const { writing } = useContent();
  useEffect(() => {
    const root = document.documentElement;
    root.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [close]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={slide.label}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={close}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-bg/85 p-4 backdrop-blur-sm sm:p-12"
    >
      <button
        type="button"
        onClick={close}
        autoFocus
        aria-label={writing.closeSlide}
        className="absolute top-4 right-4 rounded-full border border-line bg-card p-2 text-muted backdrop-blur transition hover:border-fg/25 hover:text-fg"
      >
        <X className="size-5" />
      </button>
      <motion.img
        src={`/talks/${slide.file}.webp`}
        alt={slide.alt}
        width={1600}
        height={903}
        initial={{ scale: 0.96 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0.96 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="h-auto max-h-full w-auto max-w-full rounded-xl border border-line shadow-2xl"
      />
    </motion.div>
  );
}
