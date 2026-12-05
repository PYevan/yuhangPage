import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { useState } from "react";
import { profile, useContent } from "../content";
import { GitHubIcon, InstagramIcon, LinkedInIcon } from "./ui/BrandIcons";
import { Reveal } from "./ui/Reveal";

export function useCopyEmail() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };
  return { copied, copy };
}

const SOCIALS = [
  { label: "GitHub", href: profile.links.github, handle: profile.handles.github, Icon: GitHubIcon },
  { label: "LinkedIn", href: profile.links.linkedin, handle: profile.handles.linkedin, Icon: LinkedInIcon },
];

export function Contact() {
  const { contact } = useContent();
  const { copied, copy } = useCopyEmail();

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative isolate overflow-hidden border-t border-line">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute bottom-[-20rem] left-1/2 size-[50rem] -translate-x-1/2 rounded-full bg-accent/15 blur-[140px] dark:bg-accent/10" />
      </div>

      <div className="mx-auto max-w-6xl px-5 py-28 text-center sm:px-8 md:py-36">
        <Reveal>
          <p className="font-mono text-xs tracking-widest text-subtle uppercase">
            <span className="text-accent">07</span> / {contact.eyebrow}
          </p>
          <h2 id="contact-title" className="mx-auto mt-6 max-w-3xl text-5xl font-semibold tracking-tight text-balance sm:text-7xl">
            {contact.title}
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-pretty text-muted">{contact.intro}</p>
        </Reveal>

        <Reveal delay={0.1} className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={`mailto:${profile.email}`}
            className="group inline-flex items-center gap-2.5 rounded-full bg-fg px-6 py-3.5 font-medium text-bg transition hover:opacity-90"
          >
            <Mail className="size-4" />
            {profile.email}
          </a>
          <button
            type="button"
            onClick={copy}
            className="relative inline-flex items-center gap-2 rounded-full border border-line bg-card px-5 py-3.5 text-sm text-muted backdrop-blur transition hover:border-fg/25 hover:text-fg"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={copied ? "done" : "copy"}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.15 }}
                className="inline-flex items-center gap-2"
              >
                {copied ? <Check className="size-4 text-accent" /> : <Copy className="size-4" />}
                {copied ? contact.copied : contact.copy}
              </motion.span>
            </AnimatePresence>
          </button>
          <span className="sr-only" aria-live="polite">
            {copied ? contact.copiedAnnounce : ""}
          </span>
        </Reveal>

        <Reveal delay={0.15} className="mx-auto mt-14 grid max-w-xl gap-3 sm:grid-cols-2">
          {SOCIALS.map(({ label, href, handle, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-3 rounded-2xl border border-line bg-card p-4 text-left backdrop-blur transition hover:border-fg/20"
            >
              <span className="grid size-10 place-items-center rounded-xl bg-fg/5">
                <Icon className="size-5" />
              </span>
              <span className="flex-1">
                <span className="block text-sm font-medium">{label}</span>
                <span className="block font-mono text-xs text-subtle">{handle}</span>
              </span>
              <ArrowUpRight className="size-4 text-subtle transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg" />
            </a>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  const { footer } = useContent();
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-subtle sm:flex-row sm:px-8">
        <div className="text-center sm:text-left">
          <p>
            © {new Date().getFullYear()} {profile.name} · {footer.builtWith}
          </p>
          <p className="mt-1 text-xs">{footer.privacy}</p>
        </div>
        <div className="flex items-center gap-1">
          {[
            { label: "GitHub", href: profile.links.github, Icon: GitHubIcon },
            { label: "LinkedIn", href: profile.links.linkedin, Icon: LinkedInIcon },
            { label: "Instagram", href: profile.links.instagram, Icon: InstagramIcon },
          ].map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="grid size-9 place-items-center rounded-full transition hover:bg-fg/5 hover:text-fg"
            >
              <Icon className="size-4" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
