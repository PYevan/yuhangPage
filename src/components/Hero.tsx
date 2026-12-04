import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { profile } from "../data/profile";
import { AgentTerminal } from "./AgentTerminal";
import { DotGrid } from "./DotGrid";
import { Em } from "./ui/Section";
import { GitHubIcon, LinkedInIcon } from "./ui/BrandIcons";

const fadeUp = {
  hidden: { opacity: 0, y: 24, filter: "blur(8px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)" },
};

export function Hero() {
  const reduce = useReducedMotion();
  const item = (delay: number) => ({
    variants: fadeUp,
    initial: reduce ? false : ("hidden" as const),
    animate: "show" as const,
    transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section id="top" className="relative isolate overflow-hidden pt-32 pb-20 sm:pt-40 md:min-h-[100svh] md:pb-28">
      {/* Background: aurora blobs + interactive dot field, faded at the edges. */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="aurora absolute -top-40 left-[8%] size-[38rem] rounded-full bg-accent/20 blur-[120px] dark:bg-accent/15" />
        <div
          className="aurora absolute top-10 right-[-6%] size-[34rem] rounded-full bg-accent-3/20 blur-[120px] dark:bg-accent-3/15"
          style={{ animationDelay: "-8s" }}
        />
        <div
          className="aurora absolute bottom-[-10rem] left-[35%] size-[30rem] rounded-full bg-accent-2/15 blur-[120px] dark:bg-accent-2/10"
          style={{ animationDelay: "-15s" }}
        />
        <DotGrid className="absolute inset-0 size-full [mask-image:radial-gradient(ellipse_75%_70%_at_50%_40%,#000_30%,transparent_100%)]" />
      </div>

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-5 sm:px-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-12">
        <div>
          <motion.p
            {...item(0)}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-3 py-1 text-xs text-muted backdrop-blur"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            Studying an MSc in AI · University of Galway
          </motion.p>

          <motion.h1
            {...item(0.08)}
            className="mt-6 text-[2.6rem] leading-[1.05] font-semibold tracking-tight text-balance sm:text-6xl lg:text-[4.25rem]"
          >
            Hi, I'm Yuhang.
            <br />
            I build <Em>identity</Em> systems and the <span className="text-gradient">AI agents</span> that run on
            them.
          </motion.h1>

          <motion.p {...item(0.16)} className="mt-6 max-w-xl text-lg text-pretty text-muted">
            Backend engineer at <span className="text-fg">Nitro</span>. I led SCIM provisioning to general availability,
            finished the migration of 1.2M users to Auth0, and now put LLM agents to work on our engineering workflows.
          </motion.p>

          <motion.div {...item(0.24)} className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-fg px-5 py-2.5 text-sm font-medium text-bg transition hover:opacity-90"
            >
              See my work
              <ArrowDown className="size-4 transition group-hover:translate-y-0.5" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="group inline-flex items-center gap-2 rounded-full border border-line bg-card px-5 py-2.5 text-sm font-medium backdrop-blur transition hover:border-fg/25"
            >
              Get in touch
              <ArrowUpRight className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <div className="ml-1 flex items-center gap-1">
              <a
                href={profile.links.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="grid size-10 place-items-center rounded-full text-muted transition hover:bg-fg/5 hover:text-fg"
              >
                <GitHubIcon className="size-[18px]" />
              </a>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="grid size-10 place-items-center rounded-full text-muted transition hover:bg-fg/5 hover:text-fg"
              >
                <LinkedInIcon className="size-[18px]" />
              </a>
            </div>
          </motion.div>

          <motion.p {...item(0.3)} className="mt-8 flex items-center gap-1.5 font-mono text-xs text-subtle">
            <MapPin className="size-3.5" /> {profile.location}
          </motion.p>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 40, rotateX: 8 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="relative [perspective:1200px]"
        >
          <div
            aria-hidden="true"
            className="absolute -inset-4 -z-10 rounded-[2rem] bg-linear-to-br from-accent/25 via-accent-2/10 to-accent-3/25 opacity-70 blur-2xl"
          />
          <AgentTerminal />
          <p className="mt-3 text-center font-mono text-[11px] text-subtle">
            scimbot · a support agent I built · replayed demo
          </p>
        </motion.div>
      </div>
    </section>
  );
}
