"use client";

import Link from "next/link";
import { useT, usePageTitle } from "@/components/site-context";
import { ArrowIcon, CheckIcon } from "@/components/icons";
import { LogoMarquee } from "@/components/logo-marquee";

const PARTNERS = [
  { logo: "evolis", title: "Evolis" },
  { logo: "zkteco", title: "ZKTeco" },
  { logo: "teltonika", title: "Teltonika" },
  { logo: "ruptela", title: "Ruptela" },
  { logo: "panashi", title: "Panashi" },
];
import {
  SOL_CARD_VISUAL_INNER,
  SOL_ACCESS_VISUAL_INNER,
  SOL_VTS_DASHBOARD_INNER,
  SOL_KIOSK_VISUAL_INNER,
} from "@/components/visuals";

function FeatureList({ prefix }: { prefix: string }) {
  const t = useT();
  return (
    <ul className="feature-twocol">
      {[1, 2, 3, 4, 5, 6].map((n) => (
        <li key={n}>
          <span className="check"><CheckIcon /></span>
          <span>{t(`${prefix}.f${n}`)}</span>
        </li>
      ))}
    </ul>
  );
}

export default function SolutionsPage() {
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
            <span>{t("nav.solutions")}</span>
          </div>
          <h1 className="display-xl reveal">{t("solutions.h1")}</h1>
          <p className="reveal">{t("solutions.lede")}</p>

          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginTop: "32px", justifyContent: "center" }} className="reveal">
            <a href="#card" className="btn btn-secondary btn-sm">{t("sol.card.title")}</a>
            <a href="#access" className="btn btn-secondary btn-sm">{t("sol.access.title")}</a>
            <a href="#vts" className="btn btn-secondary btn-sm">{t("sol.vts.title")}</a>
            <a href="#kiosk" className="btn btn-secondary btn-sm">{t("sol.kiosk.title")}</a>
          </div>
        </div>
      </section>

      {/* ============ CARD ISSUANCE ============ */}
      <section id="card" className="solution-section">
        <div className="container">
          <div className="feature-row">
            <div className="feature-text reveal">
              <span className="partner-badge">{t("sol.card.partner")}</span>
              <span className="eyebrow">{t("sol.card.eyebrow")}</span>
              <h2 className="display-lg">{t("sol.card.h2")}</h2>
              <p className="lede">{t("sol.card.lede")}</p>
              <FeatureList prefix="sol.card" />
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                <Link href="/contact" className="btn btn-primary">
                  <span>{t("nav.cta")}</span>
                  <ArrowIcon />
                </Link>
                <Link href="/solutions/card-printers" className="btn btn-secondary">
                  <span>{t("sol.card.products")}</span>
                  <ArrowIcon />
                </Link>
              </div>
            </div>

            <div
              className="feature-visual reveal"
              style={{ background: "linear-gradient(135deg,#fff4e1 0%,#ffe8c4 100%)", padding: "36px", display: "flex", alignItems: "center", justifyContent: "center" }}
              dangerouslySetInnerHTML={{ __html: SOL_CARD_VISUAL_INNER }}
            />
          </div>
        </div>
      </section>

      {/* ============ ACCESS & SECURITY ============ */}
      <section id="access" className="solution-section" style={{ background: "var(--canvas-soft)" }}>
        <div className="container">
          <div className="feature-row reverse">
            <div className="feature-text reveal">
              <span className="partner-badge">{t("sol.access.partner")}</span>
              <span className="eyebrow">{t("sol.access.eyebrow")}</span>
              <h2 className="display-lg">{t("sol.access.h2")}</h2>
              <p className="lede">{t("sol.access.lede")}</p>
              <FeatureList prefix="sol.access" />
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                <Link href="/contact" className="btn btn-primary">
                  <span>{t("nav.cta")}</span>
                  <ArrowIcon />
                </Link>
                <Link href="/solutions/access-security" className="btn btn-secondary">
                  <span>{t("sol.access.products")}</span>
                  <ArrowIcon />
                </Link>
              </div>
            </div>

            <div
              className="feature-visual reveal"
              style={{ background: "#0d253d", padding: "36px", display: "flex", alignItems: "center", justifyContent: "center" }}
              dangerouslySetInnerHTML={{ __html: SOL_ACCESS_VISUAL_INNER }}
            />
          </div>
        </div>
      </section>

      {/* ============ VEHICLE TRACKING ============ */}
      <section id="vts" className="solution-section">
        <div className="container">
          <div className="feature-row">
            <div className="feature-text reveal">
              <span className="partner-badge">{t("sol.vts.partner")}</span>
              <span className="eyebrow">{t("sol.vts.eyebrow")}</span>
              <h2 className="display-lg">{t("sol.vts.h2")}</h2>
              <p className="lede">{t("sol.vts.lede")}</p>
              <FeatureList prefix="sol.vts" />
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                <Link href="/contact" className="btn btn-primary">
                  <span>{t("nav.cta")}</span>
                  <ArrowIcon />
                </Link>
                <Link href="/solutions/vehicle-tracking" className="btn btn-secondary">
                  <span>{t("sol.vts.readmore")}</span>
                  <ArrowIcon />
                </Link>
              </div>
            </div>

            <div
              className="feature-visual reveal"
              style={{ padding: "24px", background: "#fff" }}
              dangerouslySetInnerHTML={{ __html: SOL_VTS_DASHBOARD_INNER }}
            />
          </div>
        </div>
      </section>

      {/* ============ KIOSK ============ */}
      <section id="kiosk" className="solution-section" style={{ background: "var(--canvas-soft)" }}>
        <div className="container">
          <div className="feature-row reverse">
            <div className="feature-text reveal">
              <span className="partner-badge">{t("sol.kiosk.partner")}</span>
              <span className="eyebrow">{t("sol.kiosk.eyebrow")}</span>
              <h2 className="display-lg">{t("sol.kiosk.h2")}</h2>
              <p className="lede">{t("sol.kiosk.lede")}</p>
              <FeatureList prefix="sol.kiosk" />
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                <Link href="/contact" className="btn btn-primary">
                  <span>{t("nav.cta")}</span>
                  <ArrowIcon />
                </Link>
                <Link href="/solutions/kiosk" className="btn btn-secondary">
                  <span>{t("sol.kiosk.readmore")}</span>
                  <ArrowIcon />
                </Link>
              </div>
            </div>

            <div
              className="feature-visual reveal"
              style={{ background: "linear-gradient(135deg,#fff4e1 0%,#ffe8c4 100%)", padding: "36px", display: "flex", alignItems: "center", justifyContent: "center" }}
              dangerouslySetInnerHTML={{ __html: SOL_KIOSK_VISUAL_INNER }}
            />
          </div>
        </div>
      </section>

      {/* ============ PARTNERS LOGO BAND ============ */}
      <section style={{ padding: "64px 0" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "32px" }} className="reveal">
            <span className="eyebrow">{t("home.partners.eyebrow")}</span>
          </div>
          <LogoMarquee items={PARTNERS} label={t("home.partners.eyebrow")} duration={34} />
        </div>
      </section>
    </main>
  );
}
