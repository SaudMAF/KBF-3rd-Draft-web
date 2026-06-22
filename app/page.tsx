"use client";

import Link from "next/link";
import { useT, usePageTitle } from "@/components/site-context";
import { ArrowIcon, CheckIcon } from "@/components/icons";
import { LogoMarquee } from "@/components/logo-marquee";
import { HeroSpline } from "@/components/hero-spline";
import {
  HERO_VISUAL_INNER,
  HOME_VTS_DASHBOARD_INNER,
  HOME_CARD_VISUAL_INNER,
} from "@/components/visuals";

const PARTNERS = [
  { logo: "evolis", title: "Evolis" },
  { logo: "zkteco", title: "ZKTeco" },
  { logo: "teltonika", title: "Teltonika" },
  { logo: "ruptela", title: "Ruptela" },
  { logo: "panashi", title: "Panashi" },
];

const CLIENTS = [
  { logo: "mod", title: "Ministry of Defense" },
  { logo: "municipality", title: "Kuwait Municipality" },
  { logo: "national-guard", title: "Kuwait National Guard" },
  { logo: "mew", title: "Ministry of Electricity & Water" },
  { logo: "koc", title: "Kuwait Oil Company" },
  { logo: "equate", title: "EQUATE" },
  { logo: "sab", title: "State Audit Bureau" },
  { logo: "moj", title: "Ministry of Justice" },
  { logo: "altijari", title: "Al-Tijari · CBK" },
  { logo: "tamdeen", title: "Tamdeen Group" },
];

const iconBox: React.CSSProperties = {
  width: "38px",
  height: "38px",
  borderRadius: "8px",
  background: "var(--primary)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  marginBottom: "14px",
};

export default function HomePage() {
  const t = useT();
  usePageTitle("meta.home");

  return (
    <main>
      {/* ============ HERO ============ */}
      <section className="hero" style={{ padding: 0 }}>
        <HeroSpline />
        <div className="container">
          <div className="hero-inner">
            <div className="hero-text reveal">
              <span className="eyebrow">{t("home.hero.eyebrow")}</span>
              <h1 className="display-xxl">
                {t("home.hero.h1.pre")}
                <span className="text-gradient">{t("home.hero.h1.accent")}</span>
              </h1>
              <p className="lede">{t("home.hero.lede")}</p>
              <div className="hero-actions">
                <Link href="/solutions" className="btn btn-primary btn-lg">
                  <span>{t("home.hero.cta1")}</span>
                  <ArrowIcon />
                </Link>
                <Link href="/contact" className="btn btn-secondary btn-lg">
                  <span>{t("home.hero.cta2")}</span>
                </Link>
              </div>
            </div>

            <div
              className="hero-visual reveal"
              dangerouslySetInnerHTML={{ __html: HERO_VISUAL_INNER }}
            />
          </div>

          {/* stat strip */}
          <div className="hero-stats reveal">
            <div className="stat">
              <div className="num">
                <span className="tnum" data-counter="28" data-suffix="+">0</span>
                <span className="unit">{t("home.stat1.unit")}</span>
              </div>
              <div className="label">{t("home.stat1.label")}</div>
            </div>
            <div className="stat">
              <div className="num">
                <span className="tnum" data-counter="5">0</span>
                <span className="unit">{t("home.stat2.unit")}</span>
              </div>
              <div className="label">{t("home.stat2.label")}</div>
            </div>
            <div className="stat">
              <div className="num">
                <span className="tnum" data-counter="3000" data-suffix="+">0</span>
                <span className="unit" />
              </div>
              <div className="label">{t("home.stat3.label")}</div>
            </div>
            <div className="stat">
              <div className="num">
                <span className="tnum">{t("home.stat4.num")}</span>
                <span className="unit" />
              </div>
              <div className="label">{t("home.stat4.label")}</div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ SOLUTIONS GRID ============ */}
      <section style={{ background: "var(--canvas-soft)" }}>
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">{t("home.solutions.eyebrow")}</span>
            <h2 className="display-lg">{t("home.solutions.h2")}</h2>
            <p>{t("home.solutions.lede")}</p>
          </div>

          <div className="solutions-grid">
            <Link href="/solutions#card" className="solution-tile reveal">
              <div className="tile-bg" style={{ background: "linear-gradient(135deg,#0d253d 0%,#1c3a5e 100%)" }} />

              {/* Evolis brand-red glow */}
              <div style={{ position: "absolute", top: "-50px", right: "-50px", width: "190px", height: "190px", borderRadius: "50%", background: "radial-gradient(circle, rgba(227,6,19,0.42) 0%, transparent 70%)", zIndex: 1, pointerEvents: "none" }} />

              {/* Decorative smart-ID-card graphic (chip · contactless · photo) */}
              <svg viewBox="0 0 220 150" aria-hidden="true" style={{ position: "absolute", top: "14%", left: "50%", transform: "translateX(-48%)", width: "68%", zIndex: 1, pointerEvents: "none", filter: "drop-shadow(0 14px 24px rgba(0,0,0,0.42))" }}>
                <g transform="translate(42,46) rotate(-9)">
                  <rect width="150" height="92" rx="13" fill="#ffffff" opacity="0.15" />
                </g>
                <g transform="translate(18,22) rotate(5)">
                  <rect width="158" height="98" rx="13" fill="#ffffff" />
                  <rect width="9" height="98" rx="4" fill="#e30613" />
                  <rect x="24" y="20" width="24" height="18" rx="3" fill="#e7be53" />
                  <line x1="24" y1="29" x2="48" y2="29" stroke="#bd942f" strokeWidth="1" />
                  <line x1="36" y1="20" x2="36" y2="38" stroke="#bd942f" strokeWidth="1" />
                  <g transform="translate(58,21)" fill="none" stroke="#0d253d" strokeWidth="1.6" strokeLinecap="round" opacity="0.75">
                    <path d="M0 2 a7 7 0 0 1 0 14" />
                    <path d="M4 -2 a12 12 0 0 1 0 22" />
                  </g>
                  <rect x="24" y="46" width="32" height="36" rx="4" fill="#e6eaf0" />
                  <circle cx="40" cy="59" r="7" fill="#b9c4d2" />
                  <path d="M29 80 q11 -13 22 0" fill="#b9c4d2" />
                  <rect x="64" y="48" width="76" height="7" rx="3.5" fill="#0d253d" />
                  <rect x="64" y="61" width="58" height="5" rx="2.5" fill="#9fb0c2" />
                  <rect x="64" y="71" width="68" height="5" rx="2.5" fill="#cdd6e1" />
                  <rect x="24" y="88" width="104" height="5" rx="2.5" fill="#e30613" opacity="0.4" />
                </g>
              </svg>

              {/* Evolis logo chip */}
              <div style={{ position: "absolute", top: "16px", left: "16px", zIndex: 3, background: "#fff", borderRadius: "8px", padding: "6px 10px", boxShadow: "0 4px 14px rgba(0,0,0,0.3)", pointerEvents: "none" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/assets/logos/evolis.webp" alt="Evolis" style={{ height: "16px", width: "auto", display: "block" }} />
              </div>

              <div className="tile-content">
                <div style={iconBox}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="14" x="2" y="5" rx="2" /><line x1="2" x2="22" y1="10" y2="10" /></svg>
                </div>
                <h3>{t("sol.card.title")}</h3>
                <p>{t("sol.card.sub")}</p>
              </div>
            </Link>

            <Link href="/solutions#access" className="solution-tile reveal">
              <div className="tile-bg" style={{ background: "linear-gradient(135deg,#241608 0%,#3d2811 100%)" }} />

              {/* ZKTeco brand-blue glow */}
              <div style={{ position: "absolute", top: "-50px", right: "-50px", width: "190px", height: "190px", borderRadius: "50%", background: "radial-gradient(circle, rgba(24,98,179,0.5) 0%, transparent 70%)", zIndex: 1, pointerEvents: "none" }} />

              {/* Access graphic: car gate · fingerprint · Face ID */}
              <svg viewBox="0 0 240 76" aria-hidden="true" style={{ position: "absolute", top: "18%", left: "50%", transform: "translateX(-50%)", width: "82%", zIndex: 1, pointerEvents: "none", filter: "drop-shadow(0 10px 18px rgba(0,0,0,0.35))" }}>
                {/* Car gate */}
                <g transform="translate(0,6)">
                  <rect width="64" height="64" rx="14" fill="#ffffff" fillOpacity="0.1" stroke="#ffffff" strokeOpacity="0.16" />
                  <line x1="16" y1="46" x2="48" y2="46" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
                  <rect x="18" y="22" width="5" height="24" rx="2" fill="#ffffff" />
                  <circle cx="20.5" cy="22" r="3" fill="#5aa0ff" />
                  <rect x="20" y="18.5" width="30" height="6" rx="3" fill="#5aa0ff" transform="rotate(-26 20.5 21.5)" />
                </g>
                {/* Fingerprint */}
                <g transform="translate(88,6)">
                  <rect width="64" height="64" rx="14" fill="#ffffff" fillOpacity="0.1" stroke="#ffffff" strokeOpacity="0.16" />
                  <g transform="translate(32,36)" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round">
                    <path d="M -16 4 a 16 16 0 1 1 32 0" stroke="#5aa0ff" />
                    <path d="M -11 4 a 11 11 0 1 1 22 0 v 8" />
                    <path d="M -6 4 a 6 6 0 0 1 12 0 v 12" />
                    <path d="M -1 4 a 1 1 0 0 1 2 0 v 12" />
                  </g>
                </g>
                {/* Face ID */}
                <g transform="translate(176,6)">
                  <rect width="64" height="64" rx="14" fill="#ffffff" fillOpacity="0.1" stroke="#ffffff" strokeOpacity="0.16" />
                  <g transform="translate(17,17)" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2 12 V5 a3 3 0 0 1 3 -3 H12" stroke="#5aa0ff" />
                    <path d="M18 2 H25 a3 3 0 0 1 3 3 V12" stroke="#5aa0ff" />
                    <path d="M28 18 V25 a3 3 0 0 1 -3 3 H18" stroke="#5aa0ff" />
                    <path d="M12 28 H5 a3 3 0 0 1 -3 -3 V18" stroke="#5aa0ff" />
                    <circle cx="11" cy="13" r="1.4" fill="#ffffff" stroke="none" />
                    <circle cx="19" cy="13" r="1.4" fill="#ffffff" stroke="none" />
                    <path d="M11 19 q4 3.5 8 0" />
                  </g>
                </g>
              </svg>

              {/* ZKTeco logo chip */}
              <div style={{ position: "absolute", top: "16px", left: "16px", zIndex: 3, background: "#fff", borderRadius: "8px", padding: "6px 10px", boxShadow: "0 4px 14px rgba(0,0,0,0.3)", pointerEvents: "none" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/assets/logos/zkteco.png" alt="ZKTeco" style={{ height: "16px", width: "auto", display: "block" }} />
              </div>

              <div className="tile-content">
                <div style={iconBox}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M20 13c0 5-3.5 7.5-8 8.5-4.5-1-8-3.5-8-8.5V5l8-3 8 3z" /></svg>
                </div>
                <h3>{t("sol.access.title")}</h3>
                <p>{t("sol.access.sub")}</p>
              </div>
            </Link>

            <Link href="/solutions#vts" className="solution-tile reveal">
              <div className="tile-bg" style={{ background: "linear-gradient(135deg,#1a1f2e 0%,#0d253d 100%)" }} />

              {/* Live-tracking glow */}
              <div style={{ position: "absolute", top: "-50px", right: "-50px", width: "190px", height: "190px", borderRadius: "50%", background: "radial-gradient(circle, rgba(243,146,0,0.4) 0%, transparent 70%)", zIndex: 1, pointerEvents: "none" }} />

              {/* GPS map graphic: route + pins + navigation marker */}
              <svg viewBox="0 0 200 130" aria-hidden="true" style={{ position: "absolute", top: "16%", left: "50%", transform: "translateX(-50%)", width: "78%", zIndex: 1, pointerEvents: "none", filter: "drop-shadow(0 12px 22px rgba(0,0,0,0.4))" }}>
                <rect width="200" height="130" rx="14" fill="#0b1a2e" stroke="#ffffff" strokeOpacity="0.12" />
                <path d="M10 42 Q 70 22 120 50 T 196 62" stroke="#ffffff" strokeOpacity="0.12" strokeWidth="2" fill="none" />
                <path d="M44 6 L 72 124" stroke="#ffffff" strokeOpacity="0.08" strokeWidth="2" fill="none" />
                <path d="M150 6 L 132 124" stroke="#ffffff" strokeOpacity="0.08" strokeWidth="2" fill="none" />
                {/* route */}
                <path d="M28 102 C 60 74, 92 96, 120 70 S 168 42, 182 36" stroke="#F39200" strokeWidth="3" fill="none" strokeDasharray="2 8" strokeLinecap="round" />
                {/* start pin */}
                <circle cx="28" cy="102" r="6" fill="#2a7a4a" />
                <circle cx="28" cy="102" r="2.4" fill="#ffffff" />
                {/* mid pin */}
                <circle cx="120" cy="70" r="5" fill="#5aa0ff" />
                <circle cx="120" cy="70" r="2" fill="#ffffff" />
                {/* current vehicle marker + pulse + nav arrow */}
                <circle cx="182" cy="36" r="15" fill="#F39200" opacity="0.18" />
                <circle cx="182" cy="36" r="10" fill="#F39200" />
                <path d="M182 30 l6 12 l-6 -3.5 l-6 3.5 z" fill="#ffffff" />
              </svg>

              {/* Teltonika + Ruptela logo chip */}
              <div style={{ position: "absolute", top: "16px", left: "16px", zIndex: 3, background: "#fff", borderRadius: "8px", padding: "6px 9px", display: "flex", flexDirection: "column", gap: "4px", boxShadow: "0 4px 14px rgba(0,0,0,0.3)", pointerEvents: "none" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/assets/logos/teltonika.webp" alt="Teltonika" style={{ height: "13px", width: "auto", display: "block" }} />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/assets/logos/ruptela.png" alt="Ruptela" style={{ height: "13px", width: "auto", display: "block" }} />
              </div>

              <div className="tile-content">
                <div style={iconBox}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="10" r="3" /><path d="M12 2a8 8 0 0 0-8 8c0 1.892.402 3.13 1.5 4.5L12 22l6.5-7.5c1.098-1.37 1.5-2.608 1.5-4.5a8 8 0 0 0-8-8z" /></svg>
                </div>
                <h3>{t("sol.vts.title")}</h3>
                <p>{t("sol.vts.sub")}</p>
              </div>
            </Link>

            <Link href="/solutions#kiosk" className="solution-tile reveal">
              <div className="tile-bg" style={{ background: "linear-gradient(135deg,#2a1a35 0%,#3d2845 100%)" }} />

              {/* Panashi brand-teal glow */}
              <div style={{ position: "absolute", top: "-50px", right: "-50px", width: "190px", height: "190px", borderRadius: "50%", background: "radial-gradient(circle, rgba(20,153,138,0.45) 0%, transparent 70%)", zIndex: 1, pointerEvents: "none" }} />

              {/* Self-service kiosk graphic with Panashi-coloured app tiles + touch ripple */}
              <svg viewBox="0 0 170 150" aria-hidden="true" style={{ position: "absolute", top: "14%", left: "50%", transform: "translateX(-50%)", width: "62%", zIndex: 1, pointerEvents: "none", filter: "drop-shadow(0 12px 22px rgba(0,0,0,0.42))" }}>
                <rect x="42" y="8" width="86" height="112" rx="12" fill="#0f1424" stroke="#ffffff" strokeOpacity="0.14" />
                <rect x="50" y="16" width="70" height="88" rx="6" fill="#13243d" />
                <rect x="50" y="16" width="70" height="15" rx="6" fill="#1c3a5e" />
                <rect x="50" y="25" width="70" height="6" fill="#1c3a5e" />
                <circle cx="58" cy="23.5" r="2.5" fill="#14998a" />
                <rect x="66" y="21" width="34" height="5" rx="2.5" fill="#ffffff" opacity="0.5" />
                <rect x="58" y="40" width="20" height="20" rx="5" fill="#e63946" />
                <rect x="82" y="40" width="20" height="20" rx="5" fill="#f37021" />
                <rect x="58" y="64" width="20" height="20" rx="5" fill="#1862b3" />
                <rect x="82" y="64" width="20" height="20" rx="5" fill="#14998a" />
                <rect x="58" y="90" width="44" height="10" rx="5" fill="#14998a" />
                <rect x="80" y="120" width="10" height="14" fill="#0f1424" />
                <rect x="60" y="134" width="50" height="6" rx="3" fill="#0f1424" />
                <g transform="translate(101,95)">
                  <circle r="12" fill="none" stroke="#5ad6c6" strokeWidth="1.5" opacity="0.45" />
                  <circle r="6" fill="none" stroke="#5ad6c6" strokeWidth="1.6" opacity="0.9" />
                </g>
              </svg>

              {/* Panashi logo chip */}
              <div style={{ position: "absolute", top: "16px", left: "16px", zIndex: 3, background: "#fff", borderRadius: "8px", padding: "6px 10px", boxShadow: "0 4px 14px rgba(0,0,0,0.3)", pointerEvents: "none" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/assets/logos/panashi.jpg" alt="Panashi" style={{ height: "21px", width: "auto", display: "block" }} />
              </div>

              <div className="tile-content">
                <div style={iconBox}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="20" x="5" y="2" rx="2" /><path d="M12 18h.01" /></svg>
                </div>
                <h3>{t("sol.kiosk.title")}</h3>
                <p>{t("sol.kiosk.sub")}</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* ============ FEATURE — VTS ============ */}
      <section className="dot-pattern">
        <div className="container">
          <div className="feature-row reverse">
            <div className="feature-text reveal">
              <span className="eyebrow">{t("home.vts.eyebrow")}</span>
              <h2 className="display-lg">{t("home.vts.h2")}</h2>
              <p className="lede">{t("home.vts.lede")}</p>
              <ul>
                {["home.vts.b1", "home.vts.b2", "home.vts.b3", "home.vts.b4", "home.vts.b5"].map((k) => (
                  <li key={k}>
                    <span className="check"><CheckIcon /></span>
                    <span>{t(k)}</span>
                  </li>
                ))}
              </ul>
              <Link href="/solutions#vts" className="btn btn-primary">
                <span>{t("home.vts.cta")}</span>
                <ArrowIcon />
              </Link>
            </div>

            <div
              className="feature-visual reveal"
              style={{ padding: "24px", background: "#fff" }}
              dangerouslySetInnerHTML={{ __html: HOME_VTS_DASHBOARD_INNER }}
            />
          </div>
        </div>
      </section>

      {/* ============ FEATURE — Card issuance ============ */}
      <section className="dot-pattern" style={{ background: "var(--canvas-soft)" }}>
        <div className="container">
          <div className="feature-row">
            <div
              className="feature-visual reveal"
              style={{
                background: "linear-gradient(135deg,#fff4e1 0%,#ffe8c4 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "36px",
              }}
              dangerouslySetInnerHTML={{ __html: HOME_CARD_VISUAL_INNER }}
            />

            <div className="feature-text reveal">
              <span className="eyebrow">{t("home.card.eyebrow")}</span>
              <h2 className="display-lg">{t("home.card.h2")}</h2>
              <p className="lede">{t("home.card.lede")}</p>
              <ul>
                {["home.card.b1", "home.card.b2", "home.card.b3", "home.card.b4", "home.card.b5"].map((k) => (
                  <li key={k}>
                    <span className="check"><CheckIcon /></span>
                    <span>{t(k)}</span>
                  </li>
                ))}
              </ul>
              <Link href="/solutions#card" className="btn btn-primary">
                <span>{t("home.card.cta")}</span>
                <ArrowIcon />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ============ PARTNERS ============ */}
      <section>
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">{t("home.partners.eyebrow")}</span>
            <h2 className="display-lg">{t("home.partners.h2")}</h2>
            <p>{t("home.partners.lede")}</p>
          </div>

          <LogoMarquee items={PARTNERS} label={t("home.partners.eyebrow")} duration={34} />
        </div>
      </section>

      {/* ============ CLIENT SAMPLER ============ */}
      <section style={{ background: "var(--canvas-soft)" }}>
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">{t("home.clients.eyebrow")}</span>
            <h2 className="display-lg">{t("home.clients.h2")}</h2>
            <p>{t("home.clients.lede")}</p>
          </div>

          <LogoMarquee items={CLIENTS} label={t("home.clients.eyebrow")} duration={52} />

          <div style={{ textAlign: "center", marginTop: "48px" }} className="reveal">
            <Link href="/projects" className="btn btn-secondary">
              <span>{t("home.clients.cta")}</span>
              <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>

      {/* ============ CTA BAND ============ */}
      <section style={{ padding: "72px 0" }}>
        <div className="container">
          <div
            className="card card-dark reveal shimmer cta-band"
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
