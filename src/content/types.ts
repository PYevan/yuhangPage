import type { ReactNode } from "react";
import type { PostSlug } from "./posts";

export type Lang = "en" | "zh";

export type SectionId = "about" | "work" | "projects" | "writing" | "journey" | "contact";

export type Stat = { value: number; decimals?: number; prefix?: string; suffix: string; label: string };

export type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  /** A short bold lead that can be skimmed on its own, then the detail. */
  highlights: { lead: string; text: string }[];
  stack: string[];
};

/** `id` also picks the card's illustration and its size in the grid. */
export type ProjectId = "scim" | "agents" | "regions";

export type Project = {
  id: ProjectId;
  title: string;
  tagline: string;
  description: string;
  stack: string[];
  /** A slide that opens from the card's illustration. */
  slide?: Slide;
};

/** One block of an article: a paragraph, a subheading, a code sample or a bullet list. */
export type Block = { p: string } | { h: string } | { code: string } | { list: string[] };

export type Post = { slug: PostSlug; tag: string; title: string; summary: string; minutes: number; body: Block[] };

/** A slide from a talk: `file` is its image in public/talks/ (`<file>.webp`, plus `<file>-640.webp` for the thumbnail). */
export type Slide = { file: string; label: string; alt: string };

/** A talk; `notes` points to the article written from it, if there is one. */
export type Talk = { date: string; title: string; venue: string; summary: string; notes?: PostSlug; slides?: Slide[] };

export type JourneyStep = { period: string; title: string; place: string; text: string };

type SectionHead = { eyebrow: string; title: ReactNode; intro?: string };

/** Everything on the page that changes with the language. */
export type Content = {
  lang: Lang;
  /** The name as written in this language (footer, article tab titles). */
  name: string;
  meta: { title: string; description: string };
  nav: {
    items: { id: SectionId; label: string }[];
    openMenu: string;
    closeMenu: string;
    quickActions: string;
    commandMenu: string;
    toLight: string;
    toDark: string;
    switchLang: string;
    skip: string;
  };
  hero: {
    badge: string;
    title: ReactNode;
    lead: ReactNode;
    ctaWork: string;
    ctaContact: string;
    ctaCv: string;
    terminalCaption: string;
    terminalLabel: string;
    location: string;
  };
  stats: Stat[];
  about: SectionHead & {
    paragraphs: string[];
  };
  skills: { group: string; items: string[] }[];
  work: SectionHead & { jobs: Experience[] };
  projects: SectionHead & {
    kinds: Record<ProjectId, string>;
    /** Label of the button on a card's illustration that opens its slide. */
    viewSlide: string;
    items: Project[];
  };
  writing: SectionHead & {
    read: string;
    back: string;
    minutes: (n: number) => string;
    /** Month and year from a YYYY-MM-DD date. */
    date: (iso: string) => string;
    posts: Post[];
    talksTitle: string;
    /** Label of the link from a talk to the article written from it. */
    talkNotes: string;
    /** Label of the button that closes an enlarged slide. */
    closeSlide: string;
    talks: Talk[];
  };
  journey: SectionHead & { steps: JourneyStep[] };
  contact: SectionHead & { copy: string; copied: string; copiedAnnounce: string; cv: { label: string; note: string } };
  footer: { builtWith: string; privacy: string };
  palette: {
    placeholder: string;
    searchLabel: string;
    noResults: (query: string) => string;
    groups: { goto: string; actions: string; links: string };
    copyEmail: string;
    sendEmail: string;
    downloadCv: string;
    toggleTheme: string;
    navigate: string;
    select: string;
  };
};
