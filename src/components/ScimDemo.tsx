import { useInView, useReducedMotion } from "motion/react";
import { ArrowUpRight, Play, RotateCcw, UserCheck, UserX } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useContent } from "../content";
import { openArticle } from "./Writing";

/** Time the request takes between two stops. */
const STEP = 600;

type Phase = "idle" | "sending" | "dropped" | "done";

/**
 * The Entra ID "False" bug, replayed (see the entra-false article). Without Microsoft's flag the value
 * arrives as a string, Auth0 drops it and the user stays active. With it, the deactivation goes through.
 */
export function ScimDemo() {
  const { demo } = useContent().work;
  const [fixed, setFixed] = useState(false);
  const [phase, setPhase] = useState<Phase>("idle");
  /** How far the request has got: 0 is Entra, 3 is the Nitro user. */
  const [stop, setStop] = useState(0);
  const [run, setRun] = useState(0);
  const timers = useRef<number[]>([]);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();

  const clear = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };
  useEffect(() => clear, []);

  const send = (withFix: boolean) => {
    clear();
    setRun((r) => r + 1);
    const last = withFix ? 3 : 1;
    const outcome: Phase = withFix ? "done" : "dropped";
    if (reduce) {
      setStop(last);
      setPhase(outcome);
      return;
    }
    setStop(0);
    setPhase("sending");
    for (let i = 1; i <= last; i++) timers.current.push(window.setTimeout(() => setStop(i), (i - 1) * STEP + 120));
    timers.current.push(window.setTimeout(() => setPhase(outcome), last * STEP + 120));
  };

  // Show the bug once on its own, so there is something to fix.
  useEffect(() => {
    if (inView && !reduce) send(false);
  }, [inView]);

  const dropped = phase === "dropped";
  const done = phase === "done";
  const nodes = [
    { name: "Entra ID", sub: fixed ? "standard" : "legacy" },
    { name: "Auth0", sub: "SCIM 2.0" },
    { name: demo.queue, sub: "SQS" },
    { name: demo.user, sub: done ? demo.deactivated : demo.active },
  ];
  const nodeStyle = (i: number) => {
    if (dropped && i === 1) return "border-warn bg-warn/10";
    if (done && i === 3) return "border-accent bg-accent/15";
    return phase !== "idle" && stop >= i ? "border-accent/60 bg-bg/70" : "border-line bg-bg/70";
  };
  const changed = fixed ? "text-accent" : "text-warn";

  return (
    <div ref={ref} className="relative px-4 pt-1 pb-5 sm:px-6">
      <p className="text-center text-sm font-medium text-balance">{demo.heading}</p>

      <div className="mx-auto mt-4 max-w-2xl">
        <div className="grid grid-cols-4 gap-1.5 sm:gap-4">
          {nodes.map((n, i) => (
            <div key={i} className={`rounded-lg border px-0.5 py-2 text-center font-mono sm:px-1 transition-colors duration-300 ${nodeStyle(i)}`}>
              <p className="truncate text-[10px] font-semibold sm:text-xs">{n.name}</p>
              <p className={`mt-0.5 flex items-center justify-center gap-1 text-[9.5px] sm:text-[10.5px] ${i === 3 && !done ? "text-accent" : "text-subtle"}`}>
                {i === 3 && (done ? <UserX className="hidden size-3 shrink-0 sm:block" /> : <UserCheck className="hidden size-3 shrink-0 sm:block" />)}
                <span className="truncate">{n.sub}</span>
              </p>
            </div>
          ))}
        </div>

        {/* The wire: a stop under each box, and the request travelling between them. */}
        <div aria-hidden="true" className="relative h-9">
          <div className="absolute top-3 right-[12.5%] left-[12.5%] border-t border-dashed border-accent/40" />
          {[0, 1, 2, 3].map((i) => (
            <span key={i} style={{ left: `${12.5 + i * 25}%` }} className="absolute top-3 size-1.5 -translate-1/2 rounded-full bg-subtle/60" />
          ))}
          {phase !== "idle" && (
            <span
              key={run}
              style={{ left: `${12.5 + stop * 25}%` }}
              className={`absolute top-3 size-3 -translate-1/2 rounded-full transition-all duration-500 ${
                dropped ? "mt-5 bg-warn opacity-0 delay-150" : "bg-accent-2 shadow-[0_0_12px_var(--accent-2)]"
              }`}
            />
          )}
          {dropped && <p className="absolute top-5 left-[37.5%] -translate-x-1/2 font-mono text-[10.5px] whitespace-nowrap text-warn">✗ {demo.dropped}</p>}
        </div>

        <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-stretch">
          <pre className="overflow-x-auto rounded-lg border border-line bg-bg/70 px-3 py-2.5 font-mono text-[11px] leading-relaxed">
            <span className="text-subtle">SCIM URL …/scim/v2</span>
            {fixed && <span className="text-accent">?aadOptscim062020</span>}
            {"\n"}
            {'{ "op": '}
            <span className={changed}>{fixed ? '"replace"' : '"Replace"'}</span>
            {',\n  "path": "active",\n  "value": '}
            <span className={changed}>{fixed ? "false" : '"False"'}</span>
            {" }"}
          </pre>

          <div className="flex flex-wrap items-center justify-between gap-3 sm:flex-col sm:items-stretch sm:justify-center">
            <button
              type="button"
              role="switch"
              aria-checked={fixed}
              onClick={() => {
                setFixed(!fixed);
                send(!fixed);
              }}
              className="flex items-center gap-2 text-xs text-muted hover:text-fg"
            >
              <span className={`relative h-5 w-9 shrink-0 rounded-full border border-line transition-colors ${fixed ? "bg-accent" : "bg-fg/10"}`}>
                <span className={`absolute top-0.5 size-3.5 rounded-full bg-bg shadow transition-all ${fixed ? "left-[18px]" : "left-0.5"}`} />
              </span>
              {demo.flag}
            </button>
            <button
              type="button"
              onClick={() => send(fixed)}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-fg px-4 py-2 text-xs font-medium text-bg transition hover:opacity-90"
            >
              {phase === "idle" ? <Play className="size-3.5" /> : <RotateCcw className="size-3.5" />}
              {phase === "idle" ? demo.send : demo.again}
            </button>
          </div>
        </div>

        <p aria-live="polite" className="mt-3 min-h-[3.75rem] text-sm leading-relaxed text-pretty text-muted sm:min-h-[2.75rem]">
          {{ idle: demo.idle, sending: demo.sending, dropped: demo.broken, done: demo.fixed }[phase]}
        </p>
        <a
          href="/writing/entra-false/"
          onClick={(e) => openArticle(e, "entra-false")}
          className="inline-flex items-center gap-1 text-sm text-fg hover:text-accent"
        >
          {demo.story}
          <ArrowUpRight className="size-3.5" />
        </a>
      </div>
    </div>
  );
}
