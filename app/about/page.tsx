"use client";

import Link from "next/link";
import { useT, usePageTitle } from "@/components/site-context";
import { ArrowIcon } from "@/components/icons";

export default function AboutPage() {
  const t = useT();
  usePageTitle("meta.about");

  const timeline = [1, 2, 3, 4, 5];

  return (
    <main className="about-page">
      {/* ============ PAGE HERO ============ */}
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">{t("nav.home")}</Link>
            <span style={{ margin: "0 6px" }}>/</span>
            <span>{t("nav.about")}</span>
          </div>
          <h1 className="display-xl reveal">{t("about.h1")}</h1>
          <p className="reveal">{t("about.lede")}</p>
        </div>
      </section>

      {/* ============ INTRO ============ */}
      <section>
        <div className="container">
          <div className="feature-row">
            <div className="feature-text reveal">
              <span className="eyebrow">{t("about.intro.eyebrow")}</span>
              <h2 className="display-lg">{t("about.intro.h2")}</h2>
              <p className="lede" style={{ fontSize: "16px", lineHeight: 1.65, margin: "0 0 18px" }}>{t("about.intro.p1")}</p>
              <p className="lede" style={{ fontSize: "16px", lineHeight: 1.65, margin: 0 }}>{t("about.intro.p2")}</p>
            </div>

            {/* Stat collage — frosted-glass floating card */}
            <div className="reveal frost-card" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
              <div className="card card-soft" style={{ padding: "28px 24px" }}>
                <div style={{ fontSize: "11px", color: "var(--primary)", fontWeight: 600, textTransform: "uppercase", letterSpacing: ".12em" }}>Founded</div>
                <div style={{ fontSize: "44px", fontWeight: 300, color: "var(--ink)", marginTop: "8px", letterSpacing: "-1.2px" }} className="tnum">1997</div>
                <div style={{ fontSize: "13px", color: "var(--ink-mute)", marginTop: "4px" }}>Kuwait City, Kuwait</div>
              </div>
              <div className="card card-dark" style={{ padding: "28px 24px" }}>
                <div style={{ fontSize: "11px", color: "var(--primary-soft)", fontWeight: 600, textTransform: "uppercase", letterSpacing: ".12em" }}>Solution lines</div>
                <div style={{ fontSize: "44px", fontWeight: 300, color: "#fff", marginTop: "8px", letterSpacing: "-1.2px" }} className="tnum"><span data-counter="4">0</span></div>
                <div style={{ fontSize: "13px", color: "#9ba3ad", marginTop: "4px" }}>End-to-end ownership</div>
              </div>
              <div className="card card-dark" style={{ padding: "28px 24px" }}>
                <div style={{ fontSize: "11px", color: "var(--primary-soft)", fontWeight: 600, textTransform: "uppercase", letterSpacing: ".12em" }}>Partners</div>
                <div style={{ fontSize: "44px", fontWeight: 300, color: "#fff", marginTop: "8px", letterSpacing: "-1.2px" }} className="tnum"><span data-counter="5">0</span></div>
                <div style={{ fontSize: "13px", color: "#9ba3ad", marginTop: "4px" }}>Evolis · ZKTeco · Teltonika · Ruptela · Panashi</div>
              </div>
              <div className="card card-soft" style={{ padding: "28px 24px" }}>
                <div style={{ fontSize: "11px", color: "var(--primary)", fontWeight: 600, textTransform: "uppercase", letterSpacing: ".12em" }}>Coverage</div>
                <div style={{ fontSize: "44px", fontWeight: 300, color: "var(--ink)", marginTop: "8px", letterSpacing: "-1.2px" }} className="tnum">24/7</div>
                <div style={{ fontSize: "13px", color: "var(--ink-mute)", marginTop: "4px" }}>Post-sale service</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ VISION / MISSION / EXPERIENCE ============ */}
      <section className="about-values">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">{t("about.values.eyebrow")}</span>
            <h2 className="display-lg">{t("about.values.h2")}</h2>
          </div>

          <div className="about-values-grid">
            <div className="card hoverable reveal icon-card">
              <div className="icon-wrap">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" /><circle cx="12" cy="12" r="3" /></svg>
              </div>
              <h3>{t("about.vision.title")}</h3>
              <p>{t("about.vision.body")}</p>
            </div>

            <div className="card card-dark reveal icon-card">
              <div className="icon-wrap" style={{ background: "rgba(243,146,0,0.15)", color: "var(--primary-soft)" }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" /></svg>
              </div>
              <h3 style={{ color: "#fff" }}>{t("about.mission.title")}</h3>
              <p style={{ color: "#cfd6e0" }}>{t("about.mission.body")}</p>
            </div>

            <div className="card hoverable reveal icon-card">
              <div className="icon-wrap">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22a10 10 0 1 1 0-20 10 10 0 0 1 0 20z" /><polyline points="12 6 12 12 16 14" /></svg>
              </div>
              <h3>{t("about.experience.title")}</h3>
              <p>{t("about.experience.body")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ============ TIMELINE ============ */}
      <section>
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">{t("about.timeline.eyebrow")}</span>
            <h2 className="display-lg">{t("about.timeline.h2")}</h2>
          </div>

          <div className="timeline">
            <div className="timeline-line" />
            {timeline.map((n) => (
              <div className="timeline-item reveal" key={n}>
                <div className="timeline-dot" />
                <div className="timeline-year tnum">{t(`about.timeline.${n}.year`)}</div>
                <div className="timeline-card">
                  <h4>{t(`about.timeline.${n}.title`)}</h4>
                  <p>{t(`about.timeline.${n}.body`)}</p>
                </div>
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
              <h2 className="display-lg" style={{ color: "#fff", margin: "0 0 14px" }}>{t("home.cta.h2")}</h2>
              <p style={{ color: "#9ba3ad", fontSize: "17px", lineHeight: 1.55, margin: 0 }}>{t("home.cta.lede")}</p>
            </div>
            <div style={{ position: "relative", zIndex: 1, display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <Link href="/contact" className="btn btn-primary btn-lg">
                <span>{t("home.cta.cta1")}</span>
                <ArrowIcon />
              </Link>
              <Link href="/solutions" className="btn btn-lg" style={{ background: "rgba(255,255,255,0.1)", color: "#fff", border: "1px solid rgba(255,255,255,0.2)" }}>
                <span>{t("home.cta.cta2")}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
