"use client";

import { useEffect, useRef } from "react";

const SCENE = "https://prod.spline.design/CTiFSnMuloB4xh03/scene.splinecode";

/**
 * 3D Spline scene used as a decorative hero background (home only).
 * Lazy: the heavy 3D runtime + scene only load once the hero scrolls into
 * view, and even then it waits for the browser to be idle so it never blocks
 * initial page interactivity.
 */
export function HeroSpline() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;

    // Skip the heavy 3D on phones, slow / data-saver connections, and when the
    // visitor prefers reduced motion — they just see the hero gradient.
    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const isSmall = window.matchMedia?.("(max-width: 820px)").matches;
    const conn = (navigator as unknown as { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    const slow = !!conn && (conn.saveData === true || /(^|-)(2g|slow-2g)$/.test(conn.effectiveType || ""));
    if (reduceMotion || isSmall || slow) return;

    let app: { dispose?: () => void; stop?: () => void; play?: () => void } | undefined;
    let cancelled = false;
    let started = false;
    let visObserver: IntersectionObserver | undefined;
    let onVisibility: (() => void) | undefined;

    const start = () => {
      if (started || cancelled) return;
      started = true;
      const run = () =>
        import("@splinetool/runtime")
          .then(({ Application }) => {
            if (cancelled || !canvas) return;
            const instance = new Application(canvas);
            app = instance as unknown as { dispose?: () => void; stop?: () => void; play?: () => void };
            return instance.load(SCENE).then(() => {
              if (cancelled) return;
              // Pause the WebGL render loop whenever the hero is scrolled out of
              // view (or the tab is hidden) so it never steals GPU from the rest
              // of the page. The scene stays loaded — no re-fetch on return.
              if ("IntersectionObserver" in window && wrap) {
                visObserver = new IntersectionObserver(
                  (entries) => {
                    const onScreen = entries.some((e) => e.isIntersecting);
                    try {
                      if (onScreen && !document.hidden) app?.play?.();
                      else app?.stop?.();
                    } catch {
                      /* noop */
                    }
                  },
                  { threshold: 0 }
                );
                visObserver.observe(wrap);
              }
              onVisibility = () => {
                try {
                  if (document.hidden) app?.stop?.();
                  else app?.play?.();
                } catch {
                  /* noop */
                }
              };
              document.addEventListener("visibilitychange", onVisibility);
            });
          })
          .catch(() => {
            /* offline / blocked — leave the hero gradient */
          });
      // Defer to idle so it doesn't compete with first paint / interactivity.
      const ric = (window as unknown as {
        requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => void;
      }).requestIdleCallback;
      if (ric) ric(run, { timeout: 2000 });
      else setTimeout(run, 300);
    };

    let observer: IntersectionObserver | undefined;
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            observer?.disconnect();
            start();
          }
        },
        { rootMargin: "200px" }
      );
      observer.observe(wrap);
    } else {
      start();
    }

    return () => {
      cancelled = true;
      observer?.disconnect();
      visObserver?.disconnect();
      if (onVisibility) document.removeEventListener("visibilitychange", onVisibility);
      try {
        app?.dispose?.();
      } catch {
        /* noop */
      }
    };
  }, []);

  return (
    <div className="hero-spline" aria-hidden="true" ref={wrapRef}>
      <div className="hero-spline-scene">
        <canvas ref={canvasRef} />
      </div>
      <div className="hero-spline-fade" />
    </div>
  );
}
