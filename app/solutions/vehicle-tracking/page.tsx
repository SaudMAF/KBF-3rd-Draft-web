"use client";

import Link from "next/link";
import { useT, usePageTitle } from "@/components/site-context";
import { ArrowIcon } from "@/components/icons";
import { SOL_VTS_DASHBOARD_INNER } from "@/components/visuals";

const FEATURES = [
  {
    id: "vts.f1",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>
    ),
  },
  {
    id: "vts.f2",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3v18h18" /><rect x="7" y="12" width="3" height="6" /><rect x="12" y="8" width="3" height="10" /><rect x="17" y="5" width="3" height="13" /></svg>
    ),
  },
  {
    id: "vts.f3",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" /></svg>
    ),
  },
  {
    id: "vts.f4",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" /><path d="m9 12 2 2 4-4" /></svg>
    ),
  },
  {
    id: "vts.f5",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M2 12h20" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z" /></svg>
    ),
  },
  {
    id: "vts.f6",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 22h12V4a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2Z" /><path d="M15 9h2a2 2 0 0 1 2 2v6a2 2 0 0 0 2 2 2 2 0 0 0 2-2v-9l-4-4" /><path d="M6 7h6" /></svg>
    ),
  },
];

const WHY = [
  {
    id: "vts.why1",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" /><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" /><path d="M4 22h16" /><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" /><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" /><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" /></svg>
    ),
  },
  {
    id: "vts.why2",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="6" rx="2" /><rect x="2" y="9" width="20" height="6" rx="2" /><path d="M6 6h.01M6 12h.01" /><path d="M8 19h8M12 15v4" /></svg>
    ),
  },
  {
    id: "vts.why3",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 0 1 15-6.7L21 8" /><path d="M21 3v5h-5" /><path d="M21 12a9 9 0 0 1-15 6.7L3 16" /><path d="M3 21v-5h5" /></svg>
    ),
  },
  {
    id: "vts.why4",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="m11 17 2 2a1 1 0 1 0 3-3" /><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" /><path d="m21 3 1 11h-2" /><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" /><path d="M3 4h8" /></svg>
    ),
  },
];

const INDUSTRIES = [
  {
    id: "vts.ind1",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" /><path d="M15 18H9" /><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62l-3.48-4.35A1 1 0 0 0 17.52 8H14" /><circle cx="17" cy="18" r="2" /><circle cx="7" cy="18" r="2" /></svg>
    ),
  },
  {
    id: "vts.ind2",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="2" width="16" height="20" rx="2" /><path d="M9 22v-4h6v4" /><path d="M8 6h.01M16 6h.01M8 10h.01M16 10h.01M8 14h.01M16 14h.01" /></svg>
    ),
  },
  {
    id: "vts.ind3",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" /><circle cx="7" cy="17" r="2" /><circle cx="17" cy="17" r="2" /></svg>
    ),
  },
  {
    id: "vts.ind4",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2s5 4.5 5 10a5 5 0 0 1-10 0c0-5.5 5-10 5-10Z" /></svg>
    ),
  },
  {
    id: "vts.ind5",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M2 18h20" /><path d="M4 18V9a1 1 0 0 1 1-1h2l2-3h4l2 3h2a1 1 0 0 1 1 1v9" /><circle cx="8" cy="20" r="1.5" /><circle cx="16" cy="20" r="1.5" /></svg>
    ),
  },
  {
    id: "vts.ind6",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="m7.5 4.27 9 5.15" /><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" /><path d="m3.3 7 8.7 5 8.7-5" /><path d="M12 22V12" /></svg>
    ),
  },
];

export default function VehicleTrackingPage() {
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
            <span>{t("vts.crumb")}</span>
          </div>
          <span className="eyebrow reveal">{t("vts.eyebrow")}</span>
          <h1 className="display-xl reveal">{t("vts.h1")}</h1>
          <p className="reveal">{t("vts.lede")}</p>
        </div>
      </section>

      {/* ============ STATS ============ */}
      <section style={{ paddingBottom: 0 }}>
        <div className="container">
          <div className="vts-stats reveal">
            {[1, 2, 3].map((n) => (
              <div className="vts-stat" key={n}>
                <div className="vts-stat-num tnum">{t(`vts.stat${n}.num`)}</div>
                <div className="vts-stat-label">{t(`vts.stat${n}.label`)}</div>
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
              <h2 className="display-lg">{t("vts.overview.h")}</h2>
              <p className="lede" style={{ fontSize: "16px", lineHeight: 1.7 }}>{t("vts.overview.p")}</p>
            </div>
            <div
              className="feature-visual reveal"
              style={{ padding: "24px", background: "#fff" }}
              dangerouslySetInnerHTML={{ __html: SOL_VTS_DASHBOARD_INNER }}
            />
          </div>
        </div>
      </section>

      {/* ============ FEATURES ============ */}
      <section style={{ background: "var(--canvas-soft)" }}>
        <div className="container">
          <div className="section-head reveal">
            <h2 className="display-lg">{t("vts.features.h")}</h2>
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
      <section>
        <div className="container">
          <div className="section-head reveal">
            <h2 className="display-lg">{t("vts.how.h")}</h2>
          </div>
          <div className="vts-steps">
            {[1, 2, 3].map((n) => (
              <div className="card reveal vts-step" key={n}>
                <div className="vts-step-num">{n}</div>
                <h3>{t(`vts.step${n}.title`)}</h3>
                <p>{t(`vts.step${n}.body`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ WHY KBF ============ */}
      <section style={{ background: "var(--canvas-soft)" }}>
        <div className="container">
          <div className="section-head reveal">
            <h2 className="display-lg">{t("vts.why.h")}</h2>
          </div>
          <div className="vts-why-grid">
            {WHY.map((w) => (
              <div className="card reveal vts-why-card" key={w.id}>
                <div className="icon-wrap">{w.icon}</div>
                <p>{t(w.id)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ INDUSTRIES ============ */}
      <section>
        <div className="container">
          <div className="section-head reveal">
            <h2 className="display-lg">{t("vts.industries.h")}</h2>
            <p>{t("vts.industries.sub")}</p>
          </div>
          <div className="vts-ind-grid">
            {INDUSTRIES.map((ind) => (
              <div className="card reveal vts-ind" key={ind.id}>
                <div className="icon-wrap">{ind.icon}</div>
                <span>{t(ind.id)}</span>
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
              <h2 className="display-lg" style={{ color: "#fff", margin: "0 0 14px" }}>{t("vts.cta.h")}</h2>
              <p style={{ color: "#9ba3ad", fontSize: "17px", lineHeight: 1.55, margin: 0 }}>{t("vts.cta.lede")}</p>
            </div>
            <div style={{ position: "relative", zIndex: 1, display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <Link href="/contact" className="btn btn-primary btn-lg">
                <span>{t("vts.cta.btn")}</span>
                <ArrowIcon />
              </Link>
              <Link href="/solutions" className="btn btn-lg" style={{ background: "rgba(255,255,255,0.1)", color: "#fff", border: "1px solid rgba(255,255,255,0.2)" }}>
                <span>{t("vts.back")}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
