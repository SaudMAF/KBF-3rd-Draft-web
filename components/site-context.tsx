"use client";

/* ============================================================
   KBF Website — client site context
   Ports the prototype's app.js behaviour into React:
   - Language switching (EN/AR + RTL mirror) with localStorage
   - Primary colour theme (orange/indigo) with localStorage
   - Reveal-on-scroll (IntersectionObserver)
   - Animated stat counters with Arabic-numeral localization
   ============================================================ */

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { usePathname } from "next/navigation";
import { I18N, type Lang } from "@/lib/i18n";

type Primary = "orange" | "indigo";
type Mode = "light" | "dark";

interface SiteCtx {
  lang: Lang;
  primary: Primary;
  mode: Mode;
  mounted: boolean;
  t: (key: string) => string;
  toggleLang: () => void;
  setPrimary: (p: Primary) => void;
  toggleMode: () => void;
}

const Ctx = createContext<SiteCtx | null>(null);

export function useSite(): SiteCtx {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useSite must be used within <SiteProvider>");
  return ctx;
}

export function useT() {
  return useSite().t;
}

/** Keeps document.title in sync with the active language for a page. */
export function usePageTitle(key: string) {
  const { t, lang } = useSite();
  useEffect(() => {
    document.title = t(key);
  }, [t, key, lang]);
}

const AR_DIGITS = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];

function localizeNum(n: number | string, lang: Lang): string {
  return lang === "ar"
    ? String(n)
        .split("")
        .map((c) => (/\d/.test(c) ? AR_DIGITS[+c] : c))
        .join("")
    : String(n);
}

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  const [primary, setPrimaryState] = useState<Primary>("orange");
  const [mode, setMode] = useState<Mode>("dark");
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();

  const langRef = useRef<Lang>(lang);
  langRef.current = lang;

  /* ---- load persisted state once ---- */
  useEffect(() => {
    const savedLang = (localStorage.getItem("kbf-lang") as Lang) || "en";
    const savedPrimary = (localStorage.getItem("kbf-primary") as Primary) || "orange";
    const savedMode = localStorage.getItem("kbf-mode") as Mode | null;
    setLang(savedLang === "ar" ? "ar" : "en");
    setPrimaryState(savedPrimary === "indigo" ? "indigo" : "orange");
    setMode((savedMode || "dark") === "light" ? "light" : "dark");
    setMounted(true);
  }, []);

  /* ---- reflect lang + dir onto <html> ---- */
  useEffect(() => {
    const html = document.documentElement;
    html.setAttribute("lang", lang);
    html.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    if (mounted) localStorage.setItem("kbf-lang", lang);
  }, [lang, mounted]);

  /* ---- reflect theme onto <html> ---- */
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", primary);
    if (mounted) localStorage.setItem("kbf-primary", primary);
  }, [primary, mounted]);

  /* ---- reflect light/dark mode onto <html> ---- */
  useEffect(() => {
    document.documentElement.setAttribute("data-mode", mode);
    if (mounted) localStorage.setItem("kbf-mode", mode);
  }, [mode, mounted]);

  /* ---- reveal-on-scroll (re-arm per page) ---- */
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    if (!els.length) return;
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [pathname]);

  /* ---- animated counters (re-arm per page) ---- */
  useEffect(() => {
    const counters = Array.from(document.querySelectorAll<HTMLElement>("[data-counter]"));
    if (!counters.length || !("IntersectionObserver" in window)) return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          const target = parseInt(el.getAttribute("data-counter") || "", 10);
          const suffix = el.getAttribute("data-suffix") || "";
          if (isNaN(target)) {
            obs.unobserve(el);
            return;
          }
          const duration = 1200;
          const start = performance.now();
          const tick = (time: number) => {
            const p = Math.min(1, (time - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            const val = Math.round(target * eased);
            el.textContent = localizeNum(val, langRef.current) + suffix;
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          obs.unobserve(el);
        });
      },
      { threshold: 0.4 }
    );
    counters.forEach((c) => obs.observe(c));
    return () => obs.disconnect();
  }, [pathname]);

  /* ---- re-localize already-drawn counters on lang change ---- */
  useEffect(() => {
    if (!mounted) return;
    document.querySelectorAll<HTMLElement>("[data-counter]").forEach((el) => {
      const target = parseInt(el.getAttribute("data-counter") || "", 10);
      if (isNaN(target)) return;
      const suffix = el.getAttribute("data-suffix") || "";
      el.textContent = localizeNum(target, lang) + suffix;
    });
  }, [lang, mounted]);

  const t = useCallback((key: string) => I18N[lang][key] ?? key, [lang]);
  const toggleLang = useCallback(
    () => setLang((l) => (l === "en" ? "ar" : "en")),
    []
  );
  const setPrimary = useCallback((p: Primary) => setPrimaryState(p), []);
  const toggleMode = useCallback(
    () => setMode((m) => (m === "light" ? "dark" : "light")),
    []
  );

  return (
    <Ctx.Provider
      value={{ lang, primary, mode, mounted, t, toggleLang, setPrimary, toggleMode }}
    >
      {children}
    </Ctx.Provider>
  );
}
