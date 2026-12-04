import { useInView, useReducedMotion } from "motion/react";
import { Check, LoaderCircle } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type Line =
  | { kind: "cmd"; text: string }
  | { kind: "tool"; name: string; arg: string; result: string }
  | { kind: "answer"; text: string }
  | { kind: "meta"; text: string };

const SCRIPT: Line[] = [
  { kind: "cmd", text: 'scimbot ask "Why is Entra not deactivating our users?"' },
  { kind: "tool", name: "confluence.search", arg: '"entra deactivate"', result: "3 pages" },
  { kind: "tool", name: "Skill", arg: "scim-context", result: "loaded" },
  { kind: "tool", name: "Grep", arg: '"active" scim/**', result: "2 files" },
  {
    kind: "answer",
    text: 'Entra\'s legacy SCIM mode sends active as the string "False", not a boolean. Add ?aadOptscim062020 to the tenant URL and it sends a real false.',
  },
  { kind: "meta", text: "3 sources · read-only tools · 4.1s" },
];

const typedLength = (line: Line) => (line.kind === "cmd" || line.kind === "answer" ? line.text.length : 0);

type State = { shown: number; chars: number; toolsDone: number };
const FINAL: State = { shown: SCRIPT.length, chars: Infinity, toolsDone: SCRIPT.length };

/** A looping, simulated agent run: a question, a few tool calls, a grounded answer. */
export function AgentTerminal() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-10% 0px" });
  const reduce = useReducedMotion();
  const [state, setState] = useState<State>(reduce ? FINAL : { shown: 0, chars: 0, toolsDone: -1 });

  useEffect(() => {
    if (reduce) {
      setState(FINAL);
      return;
    }
    if (!inView) return;

    let cancelled = false;
    const timers: number[] = [];
    const sleep = (ms: number) => new Promise<void>((resolve) => timers.push(window.setTimeout(resolve, ms)));

    const run = async () => {
      while (!cancelled) {
        setState({ shown: 0, chars: 0, toolsDone: -1 });
        await sleep(500);
        for (const [i, line] of SCRIPT.entries()) {
          if (cancelled) return;
          setState((s) => ({ ...s, shown: i + 1, chars: 0 }));
          if (line.kind === "cmd" || line.kind === "answer") {
            const step = line.kind === "cmd" ? 1 : 3;
            const delay = line.kind === "cmd" ? 34 : 18;
            for (let c = 0; c <= line.text.length; c += step) {
              setState((s) => ({ ...s, chars: c }));
              await sleep(delay);
            }
            setState((s) => ({ ...s, chars: Infinity }));
            await sleep(line.kind === "cmd" ? 450 : 300);
          } else if (line.kind === "tool") {
            await sleep(700);
            setState((s) => ({ ...s, toolsDone: i }));
            await sleep(180);
          }
        }
        await sleep(6500);
      }
    };
    run();

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, [inView, reduce]);

  return (
    <div
      ref={ref}
      role="img"
      aria-label="Animated demo: scimbot, a Slack agent, answers a SCIM support question by searching docs and code with read-only tools."
      className="relative overflow-hidden rounded-2xl border border-line bg-white/70 shadow-2xl shadow-black/10 backdrop-blur-xl dark:bg-[#0c0c12]/80 dark:shadow-black/50"
    >
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="size-3 rounded-full bg-[#ff5f57]" />
        <span className="size-3 rounded-full bg-[#febc2e]" />
        <span className="size-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 truncate font-mono text-xs text-subtle">scimbot — agent session</span>
        <span className="ml-auto hidden rounded-full border border-line px-2 py-0.5 font-mono text-[10px] text-muted sm:inline">
          Claude Agent SDK
        </span>
      </div>

      <div aria-hidden="true" className="min-h-[19rem] space-y-2.5 p-5 font-mono text-[12.5px] leading-relaxed sm:text-[13px]">
        {SCRIPT.slice(0, state.shown).map((line, i) => {
          const current = i === state.shown - 1;
          const chars = current ? state.chars : Infinity;
          const typing = current && chars < typedLength(line);

          switch (line.kind) {
            case "cmd":
              return (
                <p key={i} className="break-words text-fg">
                  <span className="text-accent">❯</span> {line.text.slice(0, chars)}
                  {typing && <span className="caret ml-px inline-block h-4 w-2 translate-y-0.5 bg-accent" />}
                </p>
              );
            case "tool": {
              const done = state.toolsDone >= i;
              return (
                <p key={i} className="flex items-center gap-2 text-muted">
                  <span className={done ? "text-accent" : "text-accent-2"}>⏺</span>
                  <span className="shrink-0 text-fg">{line.name}</span>
                  <span className="min-w-0 truncate">({line.arg})</span>
                  <span className="ml-auto flex shrink-0 items-center gap-1 pl-2 text-xs">
                    {done ? (
                      <>
                        <Check className="size-3.5 text-accent" /> {line.result}
                      </>
                    ) : (
                      <LoaderCircle className="size-3.5 animate-spin text-accent-2" />
                    )}
                  </span>
                </p>
              );
            }
            case "answer":
              return (
                <p key={i} className="mt-4 border-l-2 border-accent/60 pl-3 break-words text-fg">
                  {line.text.slice(0, chars)}
                  {typing && <span className="caret ml-px inline-block h-4 w-2 translate-y-0.5 bg-accent" />}
                </p>
              );
            case "meta":
              return (
                <p key={i} className="pt-1 text-xs text-subtle">
                  <span className="text-accent">✓</span> {line.text}
                </p>
              );
          }
        })}
        {state.shown === 0 && (
          <p className="text-fg">
            <span className="text-accent">❯</span> <span className="caret inline-block h-4 w-2 translate-y-0.5 bg-accent" />
          </p>
        )}
      </div>
    </div>
  );
}
