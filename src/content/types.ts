import type { ReactNode } from "react";

export type Lang = "en" | "zh";

export type SectionId = "about" | "work" | "projects" | "journey" | "contact";

export type Stat = { value: number; decimals?: number; prefix?: string; suffix: string; label: string };

export type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  stack: string[];
};

/** `id` also picks the card's illustration and its size in the grid. */
export type ProjectId = "scim" | "scimbot" | "regions" | "accountsbot" | "skills";

export type Project = {
  id: ProjectId;
  title: string;
  tagline: string;
  description: string;
  stack: string[];
};

export type JourneyStep = { period: string; title: string; place: string; text: string };

type SectionHead = { eyebrow: string; title: ReactNode; intro?: string };

/** Everything on the page that changes with the language. */
export type Content = {
  lang: Lang;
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
    terminalCaption: string;
    terminalLabel: string;
    location: string;
  };
  stats: Stat[];
  skillsTicker: string;
  about: SectionHead & {
    paragraphs: string[];
    photoAlt: string;
    photoCaption: string;
    nowTitle: string;
    now: { label: string; value: string }[];
  };
  skills: { group: string; items: string[] }[];
  work: SectionHead & { jobs: Experience[] };
  projects: SectionHead & { kinds: Record<ProjectId, string>; items: Project[] };
  journey: SectionHead & { steps: JourneyStep[] };
  life: SectionHead & { text: string; interests: string[]; photos: { alt: string; caption: string }[] };
  contact: SectionHead & { copy: string; copied: string; copiedAnnounce: string };
  footer: { builtWith: string };
  palette: {
    placeholder: string;
    searchLabel: string;
    noResults: (query: string) => string;
    groups: { goto: string; actions: string; links: string };
    copyEmail: string;
    sendEmail: string;
    toggleTheme: string;
    navigate: string;
    select: string;
  };
};
