import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { createPortal, flushSync } from "react-dom";
import { useContent, type Block, type Post } from "../content";
import { POST_META } from "../content/posts";
import { useInert } from "../hooks/useInert";
import { PostVisual } from "./PostVisual";
import { useSlideView } from "./SlideView";
import { Reveal } from "./ui/Reveal";
import { Section } from "./ui/Section";
import { SpotlightCard } from "./ui/SpotlightCard";

/**
 * Articles live at /writing/<slug>/, a real page on the server (see vite.config.ts), so a link can be
 * shared and analytics counts each read. Inside the site they open in place via the History API.
 */
const ROUTE = /^\/writing\/([^/]+)\/?$/;
const NAV_EVENT = "articlechange";
const articleHref = (slug: string) => `/writing/${slug}/`;
const slugFromUrl = () => window.location.pathname.match(ROUTE)?.[1] ?? null;

/** Earlier links used #writing/<slug>; move them to the new address. */
function upgradeOldLink() {
  const { hash, search } = window.location;
  if (hash.startsWith("#writing/")) window.history.replaceState(null, "", articleHref(hash.slice("#writing/".length)) + search);
}

function navigate(url: string, state: unknown = null) {
  window.history.pushState(state, "", url);
  window.dispatchEvent(new Event(NAV_EVENT));
}

/** Set while leaving an article for a section, so closing lands there instead of on its card. */
let landOn: string | null = null;

/** Scroll to a section of the page, closing an open article first. */
export function goToSection(id: string) {
  if (!slugFromUrl()) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    return;
  }
  landOn = id;
  navigate(`/${window.location.search}#${id}`);
}

/**
 * View-transition name shared by an article's card and its open page, so one grows into the other.
 * It sits on one element at a time: the card, or the open page.
 */
const MORPH = "article";
const canMorph = () => !!document.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const cardFor = (slug: string | null) => (slug ? document.querySelector<HTMLElement>(`[data-post-card="${slug}"]`) : null);

/** Bring the article's card on screen if it is out of sight, so closing lands on it (a shared link starts at the top). */
function revealCard(slug: string) {
  const card = cardFor(slug);
  if (!card) return;
  const { top, bottom } = card.getBoundingClientRect();
  if (bottom < 0 || top > window.innerHeight) card.scrollIntoView({ block: "center" });
}

/** The element only if some of it is on screen: the view transition morphs from or to what can be seen. */
const onScreen = (el: HTMLElement | null) => {
  if (!el) return null;
  const { top, bottom } = el.getBoundingClientRect();
  return bottom > 0 && top < window.innerHeight ? el : null;
};

/** The link the open article was opened from, so closing it returns there. */
let openedFrom: { slug: string; link: HTMLElement } | null = null;

/** A plain click opens the article in place; a modified click (new tab, new window) keeps the browser default. */
export function openArticle(e: MouseEvent<HTMLAnchorElement>, slug: string) {
  if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  const url = articleHref(slug) + window.location.search;
  // From one article to another: replace, so "Back" still returns to the page in one step.
  if (slugFromUrl()) {
    window.history.replaceState(window.history.state, "", url);
    window.dispatchEvent(new Event(NAV_EVENT));
  } else {
    openedFrom = { slug, link: e.currentTarget };
    navigate(url, { openedInSite: true });
  }
}

export function Writing() {
  const { writing } = useContent();
  return (
    <Section id="writing" index="03" eyebrow={writing.eyebrow} title={writing.title} intro={writing.intro}>
      <div className="grid gap-4 md:grid-cols-2">
        {writing.posts.map((post, i) => (
          <Reveal key={post.slug} delay={i * 0.06}>
            <SpotlightCard data-post-card={post.slug} className="group h-full overflow-hidden">
              <a
                href={articleHref(post.slug)}
                onClick={(e) => openArticle(e, post.slug)}
                className="flex h-full flex-col focus-visible:-outline-offset-2"
              >
                <PostVisual slug={post.slug} />
                <div className="flex flex-1 flex-col p-6">
                  <p className="font-mono text-xs tracking-wide text-accent uppercase">{post.tag}</p>
                  <h3 className="mt-3 text-xl font-semibold tracking-tight text-balance">{post.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-pretty text-muted">{post.summary}</p>
                  <p className="mt-auto flex items-center justify-between pt-6 font-mono text-xs text-subtle">
                    <span>
                      {writing.date(POST_META[post.slug].date)} · {writing.minutes(post.minutes)}
                    </span>
                    <span className="inline-flex items-center gap-1 text-fg">
                      {writing.read}
                      <ArrowUpRight className="size-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </p>
                </div>
              </a>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
      <Talks />
      <Reader />
    </Section>
  );
}

/** Talks, newest first, as a plain list under the articles. A slide opens larger on click. */
function Talks() {
  const { writing } = useContent();
  const viewer = useSlideView();
  return (
    <>
      <Reveal className="mt-16">
        <p className="font-mono text-xs tracking-widest text-subtle uppercase">{writing.talksTitle}</p>
      </Reveal>
      <ul className="mt-4">
        {writing.talks.map(({ date, title, venue, summary, notes, slides }) => (
          <li key={title} className="border-t border-line">
            <Reveal className="flex flex-col gap-2 py-5 sm:flex-row sm:items-baseline sm:gap-6">
              <span className="shrink-0 font-mono text-xs text-subtle sm:w-24">{writing.date(date)}</span>
              <div className="flex-1">
                <p className="font-medium">{title}</p>
                <p className="mt-1 text-sm leading-relaxed text-pretty text-muted">{summary}</p>
                <p className="mt-1 font-mono text-xs text-subtle">{venue}</p>
                {slides && (
                  <div className="mt-4 grid max-w-xl grid-cols-2 gap-3">
                    {slides.map((s) => (
                      <button
                        key={s.file}
                        type="button"
                        onClick={(e) => viewer.open(s, e.currentTarget)}
                        className="group/slide text-left"
                      >
                        <img
                          src={`/talks/${s.file}-640.webp`}
                          alt={s.alt}
                          width={640}
                          height={361}
                          loading="lazy"
                          decoding="async"
                          className="aspect-video w-full rounded-lg border border-line object-cover transition group-hover/slide:border-fg/25 group-hover/slide:shadow-lg"
                        />
                        <span className="mt-1.5 block font-mono text-xs text-subtle transition group-hover/slide:text-fg">
                          {s.label}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
              {notes && (
                <a
                  href={articleHref(notes)}
                  onClick={(e) => openArticle(e, notes)}
                  className="inline-flex shrink-0 items-center gap-1 text-sm text-fg hover:text-accent"
                >
                  {writing.talkNotes}
                  <ArrowUpRight className="size-3.5" />
                </a>
              )}
            </Reveal>
          </li>
        ))}
      </ul>
      {viewer.view}
    </>
  );
}

/** Full-screen reading view for the article named in the URL path. */
function Reader() {
  const { writing, meta, name } = useContent();
  const [morph] = useState(canMorph);
  const [slug, setSlug] = useState(() => {
    upgradeOldLink();
    return slugFromUrl();
  });
  const shown = useRef(slug);
  const page = useRef<HTMLDivElement>(null);
  const post = writing.posts.find((p) => p.slug === slug);
  useInert(!!post);

  useEffect(() => {
    let named: HTMLElement | null = null;
    let active: ViewTransition | null = null;
    const name = (el: HTMLElement | null) => {
      if (named) named.style.viewTransitionName = "";
      named = el;
      if (el) el.style.viewTransitionName = MORPH;
    };

    const sync = () => {
      const prev = shown.current;
      const next = slugFromUrl();
      const section = landOn;
      landOn = null;
      if (next === prev) return;
      shown.current = next;
      const render = () => {
        flushSync(() => setSlug(next));
        if (!prev || next) return;
        if (section) {
          document.getElementById(section)?.scrollIntoView({ behavior: "instant" });
        } else if (openedFrom?.slug === prev && openedFrom.link.isConnected) {
          openedFrom.link.focus({ preventScroll: true });
          // Switching language while reading moves things; don't leave the link out of sight.
          if (!onScreen(openedFrom.link)) openedFrom.link.scrollIntoView({ block: "center", behavior: "instant" });
        } else {
          cardFor(prev)?.querySelector("a")?.focus({ preventScroll: true });
          revealCard(prev);
        }
      };
      if (!morph) return render();

      // Opening: card, then page. Closing: page, then card. Article to article: page to page.
      name(prev ? page.current : onScreen(cardFor(next)));
      const transition = document.startViewTransition(() => {
        name(null);
        render();
        // Bound for another section, the card is out of sight: fade the page out rather than shrink it.
        name(next ? page.current : section ? null : onScreen(cardFor(prev)));
      });
      active = transition;
      const done = () => {
        if (active === transition) name(null);
      };
      // A skipped animation (e.g. hidden tab) still changes the article; just clean up.
      transition.finished.then(done, done);
      transition.ready.catch(() => {});
    };

    window.addEventListener("popstate", sync);
    window.addEventListener(NAV_EVENT, sync);
    return () => {
      window.removeEventListener("popstate", sync);
      window.removeEventListener(NAV_EVENT, sync);
    };
  }, [morph]);

  // On close, back to the page title in the language showing now (it may have changed while reading).
  useEffect(() => {
    if (!post) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    document.title = `${post.title} · ${name}`;
    return () => {
      root.style.overflow = "";
      document.title = meta.title;
    };
  }, [post, meta.title, name]);

  // Opened from the page: step back in history. Opened from a shared link: go to the Writing section.
  const close = () => {
    if ((window.history.state as { openedInSite?: boolean } | null)?.openedInSite) {
      window.history.back();
      return;
    }
    navigate(`/${window.location.search}#writing`);
  };

  useEffect(() => {
    if (!post) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [post]);

  const view = post ? (
    <motion.div
      key={post.slug}
      ref={page}
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-title"
      initial={morph ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 16 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[65] overflow-y-auto bg-bg"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-96 overflow-hidden">
        <div className="absolute -top-48 left-1/2 size-[40rem] -translate-x-1/2 rounded-full bg-accent/15 blur-[120px]" />
      </div>
      <article className="relative mx-auto max-w-2xl px-5 pt-8 pb-24 sm:px-8 sm:pt-12">
        <button
          type="button"
          onClick={close}
          autoFocus
          className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-4 py-2 text-sm text-muted backdrop-blur transition hover:border-fg/25 hover:text-fg"
        >
          <ArrowLeft className="size-4" />
          {writing.back}
        </button>
        <p className="mt-12 font-mono text-xs tracking-wide text-accent uppercase">
          {post.tag} · {writing.date(POST_META[post.slug].date)} · {writing.minutes(post.minutes)}
        </p>
        <h1 id="article-title" className="mt-4 text-4xl leading-tight font-semibold tracking-tight text-balance sm:text-5xl">
          {post.title}
        </h1>
        <p className="mt-5 text-lg text-pretty text-muted">{post.summary}</p>
        <div className="mt-10 border-t border-line pt-8">
          {post.body.map((b, i) => (
            <BlockView key={i} block={b} />
          ))}
        </div>
        <Footer post={post} />
      </article>
    </motion.div>
  ) : null;

  // With View Transitions the browser animates the change; otherwise fade the page in and out.
  return createPortal(morph ? view : <AnimatePresence>{view}</AnimatePresence>, document.body);
}

function BlockView({ block }: { block: Block }) {
  if ("h" in block) return <h2 className="mt-10 mb-3 text-xl font-semibold tracking-tight">{block.h}</h2>;
  if ("code" in block)
    return (
      <pre className="my-6 overflow-x-auto rounded-xl border border-line bg-fg/[0.04] p-4 font-mono text-[13px] leading-relaxed">
        <code>{block.code}</code>
      </pre>
    );
  if ("list" in block)
    return (
      <ul className="my-4 space-y-2.5">
        {block.list.map((item) => (
          <li key={item} className="flex gap-3 leading-relaxed text-pretty text-muted">
            <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
            {item}
          </li>
        ))}
      </ul>
    );
  return <p className="my-4 leading-relaxed text-pretty text-muted">{block.p}</p>;
}

/** Links to the other articles at the end of one. */
function Footer({ post }: { post: Post }) {
  const { writing } = useContent();
  const others = writing.posts.filter((p) => p.slug !== post.slug);
  return (
    <div className="mt-16 grid gap-3 border-t border-line pt-8 sm:grid-cols-2">
      {others.map((p) => (
        <a
          key={p.slug}
          href={articleHref(p.slug)}
          onClick={(e) => openArticle(e, p.slug)}
          className="rounded-xl border border-line p-4 transition hover:border-fg/25"
        >
          <p className="font-mono text-xs tracking-wide text-subtle uppercase">{p.tag}</p>
          <p className="mt-1.5 font-medium text-balance">{p.title}</p>
        </a>
      ))}
    </div>
  );
}
