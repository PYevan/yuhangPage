import { useEffect, useRef } from "react";
import { useTheme } from "../hooks/useTheme";

const GAP = 26;
const RADIUS = 170;

/**
 * A field of dots that ripples slowly and lights up (and parts) around the cursor.
 * Pauses when off-screen or the tab is hidden; draws one static frame for reduced motion.
 */
export function DotGrid({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const theme = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const styles = getComputedStyle(document.documentElement);
    const dot = styles.getPropertyValue("--dot").trim().split(" ").join(",");
    const glow = styles.getPropertyValue("--glow").trim().split(" ").join(",");
    const baseAlpha = theme === "dark" ? 0.13 : 0.16;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let frame = 0;
    let running = false;
    const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999 };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!running) draw(0);
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, width, height);
      pointer.x += (pointer.tx - pointer.x) * 0.15;
      pointer.y += (pointer.ty - pointer.y) * 0.15;
      const time = t / 1000;

      for (let y = GAP / 2; y < height; y += GAP) {
        for (let x = GAP / 2; x < width; x += GAP) {
          const wave = reduce ? 0 : Math.sin(x * 0.012 + y * 0.008 - time * 0.9) * 0.5 + 0.5;
          const dx = x - pointer.x;
          const dy = y - pointer.y;
          const dist = Math.hypot(dx, dy);
          const near = Math.max(0, 1 - dist / RADIUS);
          const ease = near * near;

          const push = ease * 10;
          const px = x + (dist > 0 ? (dx / dist) * push : 0);
          const py = y + (dist > 0 ? (dy / dist) * push : 0);
          const r = 0.9 + wave * 0.35 + ease * 1.5;

          ctx.beginPath();
          ctx.arc(px, py, r, 0, Math.PI * 2);
          if (ease > 0.02) {
            ctx.fillStyle = `rgba(${glow},${Math.min(1, 0.25 + ease * 0.85)})`;
          } else {
            ctx.fillStyle = `rgba(${dot},${baseAlpha + wave * 0.07})`;
          }
          ctx.fill();
        }
      }
    };

    const loop = (t: number) => {
      draw(t);
      frame = requestAnimationFrame(loop);
    };
    const start = () => {
      if (running || reduce) return;
      running = true;
      frame = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(frame);
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.tx = e.clientX - rect.left;
      pointer.ty = e.clientY - rect.top;
    };
    const onLeave = () => {
      pointer.tx = pointer.ty = -9999;
    };

    let onScreen = false;
    const visibility = new IntersectionObserver(([entry]) => {
      onScreen = !!entry?.isIntersecting;
      if (onScreen) start();
      else stop();
    });
    const sizeObserver = new ResizeObserver(resize);
    // Coming back to the tab only restarts the loop if the canvas is still on screen.
    const onVisibility = () => (document.hidden || !onScreen ? stop() : start());

    resize();
    visibility.observe(canvas);
    sizeObserver.observe(canvas);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      stop();
      visibility.disconnect();
      sizeObserver.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [theme]);

  return <canvas ref={canvasRef} aria-hidden="true" className={`pointer-events-none ${className}`} />;
}
