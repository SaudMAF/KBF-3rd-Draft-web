"use client";

/* ============================================================
   Lightweight client-side site search.
   Indexes the main pages, the four solution lines, every Evolis
   printer and every ZKTeco device — and routes to the match.
   ============================================================ */

import { useState, useRef, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { useT } from "@/components/site-context";
import { PRINTERS } from "@/lib/printers";
import { ALL_DEVICES } from "@/lib/access-devices";

type Item = { title: string; sub: string; href: string; keys: string };

function SearchIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="7" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  );
}

export function SiteSearch({ variant = "nav" }: { variant?: "nav" | "drawer" }) {
  const t = useT();
  const router = useRouter();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  const index = useMemo<Item[]>(() => {
    const pages: Item[] = [
      { title: t("nav.home"), sub: t("brand.name"), href: "/", keys: "home start" },
      { title: t("nav.about"), sub: t("brand.name"), href: "/about", keys: "about company history vision mission experience" },
      { title: t("sol.card.title"), sub: t("nav.solutions"), href: "/solutions/card-printers", keys: "card printer evolis id badge issuance consumable ribbon" },
      { title: t("sol.access.title"), sub: t("nav.solutions"), href: "/solutions/access-security", keys: "access security zkteco biometric cctv camera rfid turnstile gate lock attendance fingerprint face palm" },
      { title: t("sol.vts.title"), sub: t("nav.solutions"), href: "/solutions/vehicle-tracking", keys: "vts vehicle tracking gps fleet telematics teltonika ruptela" },
      { title: t("sol.kiosk.title"), sub: t("nav.solutions"), href: "/solutions/kiosk", keys: "kiosk self service panashi payment" },
      { title: t("nav.solutions"), sub: t("brand.name"), href: "/solutions", keys: "solutions products" },
      { title: t("nav.projects"), sub: t("brand.name"), href: "/projects", keys: "projects clients case studies" },
      { title: t("nav.contact"), sub: t("brand.name"), href: "/contact", keys: "contact phone email whatsapp location address map" },
    ];
    const printers: Item[] = PRINTERS.map((p) => ({
      title: p.name,
      sub: t("sol.card.title"),
      href: `/solutions/card-printers/${p.id}`,
      keys: `${p.name} printer evolis card`,
    }));
    const devices: Item[] = ALL_DEVICES.map((d) => ({
      title: d.name,
      sub: t("sol.access.title"),
      href: `/solutions/access-security/${d.id}`,
      keys: `${d.name} zkteco access security`,
    }));
    return [...pages, ...printers, ...devices];
  }, [t]);

  const results = useMemo<Item[]>(() => {
    const query = q.trim().toLowerCase();
    if (!query) return [];
    return index
      .filter((it) => `${it.title} ${it.sub} ${it.keys}`.toLowerCase().includes(query))
      .slice(0, 8);
  }, [q, index]);

  useEffect(() => setActive(0), [q]);

  /* close on outside click */
  useEffect(() => {
    function onDown(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  function go(href: string) {
    setOpen(false);
    setQ("");
    router.push(href);
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Escape") {
      setOpen(false);
      return;
    }
    if (!results.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => (a + 1) % results.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => (a - 1 + results.length) % results.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      go(results[active].href);
    }
  }

  const showResults = open && q.trim().length > 0;

  return (
    <div className={`site-search site-search--${variant}`} ref={ref}>
      <div className="site-search-field">
        <SearchIcon />
        <input
          type="text"
          value={q}
          placeholder={t("search.placeholder")}
          aria-label={t("search.placeholder")}
          onChange={(e) => {
            setQ(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
        />
      </div>
      {showResults && (
        <div className="site-search-results" role="listbox">
          {results.length === 0 ? (
            <div className="site-search-empty">{t("search.empty")}</div>
          ) : (
            results.map((it, i) => (
              <button
                key={it.href}
                type="button"
                role="option"
                aria-selected={i === active}
                className={`site-search-item${i === active ? " active" : ""}`}
                onMouseEnter={() => setActive(i)}
                onMouseDown={(e) => {
                  e.preventDefault();
                  go(it.href);
                }}
              >
                <span className="t">{it.title}</span>
                <span className="s">{it.sub}</span>
              </button>
            ))
          )}
        </div>
      )}
    </div>
  );
}
