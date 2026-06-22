"use client";

import Link from "next/link";
import Image from "next/image";
import { useT, usePageTitle } from "@/components/site-context";
import { ArrowIcon } from "@/components/icons";

const I = (children: React.ReactNode) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{children}</svg>
);

const TYPES = [
  { id: "kiosk.type1", icon: I(<><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" /><path d="M3 6h18" /><path d="M16 10a4 4 0 0 1-8 0" /></>) },
  { id: "kiosk.type2", icon: I(<><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20" /><path d="M6 15h4" /></>) },
  { id: "kiosk.type3", icon: I(<><circle cx="12" cy="12" r="10" /><path d="M12 16v-4" /><path d="M12 8h.01" /></>) },
];

const FEATURES = [
  { id: "kiosk.f1", icon: I(<><circle cx="13.5" cy="6.5" r=".5" fill="currentColor" /><circle cx="17.5" cy="10.5" r=".5" fill="currentColor" /><circle cx="8.5" cy="7.5" r=".5" fill="currentColor" /><circle cx="6.5" cy="12.5" r=".5" fill="currentColor" /><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2Z" /></>) },
  { id: "kiosk.f2", icon: I(<><path d="M12 3a6 6 0 0 0-6 6c0 2 1 3.5 2 4.5.6.6 1 1.4 1 2.5h6c0-1.1.4-1.9 1-2.5 1-1 2-2.5 2-4.5a6 6 0 0 0-6-6Z" /><path d="M9 21h6" /><path d="M10 18h4" /></>) },
  { id: "kiosk.f3", icon: I(<><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" /><path d="m13 9-4 5h3l-1 3" /></>) },
  { id: "kiosk.f4", icon: I(<><circle cx="12" cy="12" r="10" /><path d="M2 12h20" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z" /></>) },
  { id: "kiosk.f5", icon: I(<><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="4" /><path d="m4.93 4.93 4.24 4.24M14.83 14.83l4.24 4.24M14.83 9.17l4.24-4.24M14.83 9.17 18.36 5.64M4.93 19.07l4.24-4.24" /></>) },
  { id: "kiosk.f6", icon: I(<><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></>) },
];

const USES = [
  { id: "kiosk.use1", icon: I(<><path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7" /><path d="M4 7v13a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V7" /><path d="M2 7h20" /><path d="M12 21V11" /></>) },
  { id: "kiosk.use2", icon: I(<><line x1="3" x2="21" y1="22" y2="22" /><line x1="6" x2="6" y1="18" y2="11" /><line x1="10" x2="10" y1="18" y2="11" /><line x1="14" x2="14" y1="18" y2="11" /><line x1="18" x2="18" y1="18" y2="11" /><polygon points="12 2 20 7 4 7" /></>) },
  { id: "kiosk.use3", icon: I(<><rect x="4" y="2" width="16" height="20" rx="2" /><path d="M9 22v-4h6v4" /><path d="M8 6h.01M16 6h.01M8 10h.01M16 10h.01M8 14h.01M16 14h.01" /></>) },
  { id: "kiosk.use4", icon: I(<><path d="M11 2a2 2 0 0 0-2 2v5H4a2 2 0 0 0-2 2v2c0 1.1.9 2 2 2h5v5c0 1.1.9 2 2 2h2a2 2 0 0 0 2-2v-5h5a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-5V4a2 2 0 0 0-2-2Z" /></>) },
  { id: "kiosk.use5", icon: I(<><path d="M5 20h14" /><path d="M5 20v-4M9.5 20v-7M14 20V9M18.5 20V5" /></>) },
  { id: "kiosk.use6", icon: I(<><path d="M2 4v16" /><path d="M2 8h18a2 2 0 0 1 2 2v10" /><path d="M2 17h20" /><path d="M6 8v9" /></>) },
];

export default function KioskPage() {
  const t = useT();
  usePageTitle("meta.solutions");

  return (
    <main>
      {/* ============ PAGE HERO ============ */}
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">{t("nav.home")}</Link>
            <span style={{ margin: "0 6px" }}>/</span>
            <Link href="/solutions">{t("nav.solutions")}</Link>
            <span style={{ margin: "0 6px" }}>/</span>
            <span>{t("kiosk.crumb")}</span>
          </div>
          <span className="eyebrow reveal">{t("kiosk.eyebrow")}</span>
          <h1 className="display-xl reveal">{t("kiosk.h1")}</h1>
          <p className="reveal">{t("kiosk.lede")}</p>
        </div>
      </section>

      {/* ============ STATS ============ */}
      <section style={{ paddingBottom: 0 }}>
        <div className="container">
          <div className="vts-stats reveal">
            {[1, 2, 3].map((n) => (
              <div className="vts-stat" key={n}>
                <div className="vts-stat-num tnum">{t(`kiosk.stat${n}.num`)}</div>
                <div className="vts-stat-label">{t(`kiosk.stat${n}.label`)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ OVERVIEW ============ */}
      <section>
        <div className="container">
          <div className="feature-row">
            <div className="feature-text reveal">
              <h2 className="display-lg">{t("kiosk.overview.h")}</h2>
              <p className="lede" style={{ fontSize: "16px", lineHeight: 1.7 }}>{t("kiosk.overview.p")}</p>
            </div>
            <div className="feature-visual reveal kiosk-overview-photo">
              <Image
                src="/assets/kiosk/Kiosk1.jpeg"
                alt={t("kiosk.h1")}
                fill
                sizes="(max-width: 900px) 92vw, 46vw"
                style={{ objectFit: "cover" }}
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* ============ TYPES ============ */}
      <section style={{ background: "var(--canvas-soft)" }}>
        <div className="container">
          <div className="section-head reveal">
            <h2 className="display-lg">{t("kiosk.types.h")}</h2>
          </div>
          <div className="product-grid">
            {TYPES.map((c) => (
              <div className="card hoverable reveal icon-card" key={c.id}>
                <div className="icon-wrap">{c.icon}</div>
                <h3>{t(`${c.id}.title`)}</h3>
                <p>{t(`${c.id}.body`)}</p>
              </div>
            ))}
          </div>
          <div className="kiosk-gallery">
            <div className="kiosk-gallery-item reveal">
              <Image src="/assets/kiosk/cbk.jpg" alt={t("kiosk.types.h")} fill sizes="(max-width: 760px) 92vw, (max-width: 980px) 46vw, 31vw" style={{ objectFit: "contain" }} />
            </div>
            <div className="kiosk-gallery-item reveal">
              <Image src="/assets/kiosk/kuwait-national-guard.webp" alt={t("kiosk.types.h")} fill sizes="(max-width: 760px) 92vw, (max-width: 980px) 46vw, 31vw" style={{ objectFit: "contain" }} />
            </div>
            <div className="kiosk-gallery-item reveal">
              <Image src="/assets/kiosk/hh.PNG" alt={t("kiosk.types.h")} fill sizes="(max-width: 760px) 92vw, (max-width: 980px) 46vw, 31vw" style={{ objectFit: "contain" }} />
            </div>
          </div>
        </div>
      </section>

      {/* ============ FEATURES ============ */}
      <section>
        <div className="container">
          <div className="section-head reveal">
            <h2 className="display-lg">{t("kiosk.features.h")}</h2>
          </div>
          <div className="product-grid">
            {FEATURES.map((f) => (
              <div className="card hoverable reveal icon-card" key={f.id}>
                <div className="icon-wrap">{f.icon}</div>
                <h3>{t(`${f.id}.title`)}</h3>
                <p>{t(`${f.id}.body`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ HOW IT WORKS ============ */}
      <section style={{ background: "var(--canvas-soft)" }}>
        <div className="container">
          <div className="section-head reveal">
            <h2 className="display-lg">{t("kiosk.how.h")}</h2>
          </div>
          <div className="vts-steps">
            {[1, 2, 3].map((n) => (
              <div className="card reveal vts-step" key={n}>
                <div className="vts-step-num">{n}</div>
                <h3>{t(`kiosk.step${n}.title`)}</h3>
                <p>{t(`kiosk.step${n}.body`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ WHERE THEY FIT ============ */}
      <section>
        <div className="container">
          <div className="section-head reveal">
            <h2 className="display-lg">{t("kiosk.use.h")}</h2>
            <p>{t("kiosk.use.sub")}</p>
          </div>
          <div className="vts-ind-grid">
            {USES.map((u) => (
              <div className="card reveal vts-ind" key={u.id}>
                <div className="icon-wrap">{u.icon}</div>
                <span>{t(u.id)}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section style={{ padding: "72px 0" }}>
        <div className="container">
          <div
            className="card card-dark reveal cta-band"
          >
            <div style={{ position: "absolute", top: "-100px", right: "-100px", width: "340px", height: "340px", borderRadius: "50%", background: "radial-gradient(circle,var(--primary) 0%,transparent 70%)", opacity: 0.3, pointerEvents: "none" }} />
            <div style={{ position: "relative", zIndex: 1 }}>
              <h2 className="display-lg" style={{ color: "#fff", margin: "0 0 14px" }}>{t("kiosk.cta.h")}</h2>
              <p style={{ color: "#9ba3ad", fontSize: "17px", lineHeight: 1.55, margin: 0 }}>{t("kiosk.cta.lede")}</p>
            </div>
            <div style={{ position: "relative", zIndex: 1, display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <Link href="/contact" className="btn btn-primary btn-lg">
                <span>{t("kiosk.cta.btn")}</span>
                <ArrowIcon />
              </Link>
              <Link href="/solutions" className="btn btn-lg" style={{ background: "rgba(255,255,255,0.1)", color: "#fff", border: "1px solid rgba(255,255,255,0.2)" }}>
                <span>{t("kiosk.back")}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
