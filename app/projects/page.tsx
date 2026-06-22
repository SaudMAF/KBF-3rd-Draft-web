"use client";

import Link from "next/link";
import Image from "next/image";
import { useT, usePageTitle } from "@/components/site-context";
import { ArrowIcon } from "@/components/icons";
import { LogoCell } from "@/components/logos";
import {
  PROJECTS_FEATURED_VISUAL_INNER,
  SOL_ACCESS_VISUAL_INNER,
  SOL_VTS_DASHBOARD_INNER,
  SOL_CARD_VISUAL_INNER,
} from "@/components/visuals";

/**
 * Selected case studies. Each shows a header visual + title/client/description.
 * The header falls back to a matching solution illustration; drop a real photo
 * into /public/assets/case-studies and register it in CASE_PHOTOS to swap it in.
 */
const CASE_PHOTOS: Record<string, string[]> = {
  "projects.case1": ["/assets/case-studies/municipality.jpg"],
  "projects.case2": ["/assets/case-studies/AlBabtain.jpg"],
  "projects.case3": ["/assets/case-studies/CBK.png"],
};

const CASES = [
  { id: "projects.case1", illus: SOL_ACCESS_VISUAL_INNER },
  { id: "projects.case2", illus: SOL_VTS_DASHBOARD_INNER },
  { id: "projects.case3", illus: SOL_CARD_VISUAL_INNER },
];

function CaseCard({ id, illus }: { id: string; illus: string }) {
  const t = useT();
  const photos = CASE_PHOTOS[id] || [];
  return (
    <div className="card hoverable reveal case-card">
      {photos.length > 0 ? (
        <div className="case-photo">
          <Image src={photos[0]} alt={t(`${id}.title`)} fill sizes="(max-width:700px) 100vw, 380px" style={{ objectFit: "contain" }} />
        </div>
      ) : (
        <div className="case-illus" aria-hidden="true" dangerouslySetInnerHTML={{ __html: illus }} />
      )}
      <div className="case-body">
        <span className="eyebrow">{t(`${id}.tag`)}</span>
        <h3>{t(`${id}.title`)}</h3>
        <div className="case-client">{t(`${id}.client`)}</div>
        <p>{t(`${id}.desc`)}</p>
      </div>
    </div>
  );
}

export default function ProjectsPage() {
  const t = useT();
  usePageTitle("meta.projects");

  return (
    <main>
      {/* ============ PAGE HERO ============ */}
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">{t("nav.home")}</Link>
            <span style={{ margin: "0 6px" }}>/</span>
            <span>{t("nav.projects")}</span>
          </div>
          <h1 className="display-xl reveal">{t("projects.h1")}</h1>
          <p className="reveal">{t("projects.lede")}</p>
        </div>
      </section>

      {/* ============ FEATURED DEPLOYMENT ============ */}
      <section style={{ padding: "64px 0" }}>
        <div className="container">
          <div className="card reveal featured-split" style={{ padding: 0, overflow: "hidden", borderRadius: "16px" }}>
            {/* Left: text */}
            <div style={{ padding: "48px" }}>
              <span className="eyebrow">{t("projects.featured.eyebrow")}</span>
              <h2 className="display-lg" style={{ margin: "14px 0 18px" }}>{t("projects.featured.h2")}</h2>
              <p style={{ fontSize: "16px", lineHeight: 1.65, color: "var(--ink-mute)", margin: "0 0 32px" }}>{t("projects.featured.p")}</p>

              <div className="featured-stats">
                <div>
                  <div style={{ fontSize: "28px", fontWeight: 300, color: "var(--ink)", letterSpacing: "-0.6px" }} className="tnum">{t("projects.featured.stat1.num")}</div>
                  <div style={{ fontSize: "13px", color: "var(--ink-mute)", marginTop: "4px" }}>{t("projects.featured.stat1.label")}</div>
                </div>
                <div>
                  <div style={{ fontSize: "28px", fontWeight: 300, color: "var(--ink)", letterSpacing: "-0.6px" }} className="tnum">{t("projects.featured.stat2.num")}</div>
                  <div style={{ fontSize: "13px", color: "var(--ink-mute)", marginTop: "4px" }}>{t("projects.featured.stat2.label")}</div>
                </div>
                <div>
                  <div style={{ fontSize: "28px", fontWeight: 300, color: "var(--ink)", letterSpacing: "-0.6px" }} className="tnum">{t("projects.featured.stat3.num")}</div>
                  <div style={{ fontSize: "13px", color: "var(--ink-mute)", marginTop: "4px" }}>{t("projects.featured.stat3.label")}</div>
                </div>
              </div>
            </div>
            {/* Right: visual */}
            <div
              style={{ background: "linear-gradient(135deg,#0d253d 0%,#1c3a5e 100%)", padding: "48px", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden" }}
              dangerouslySetInnerHTML={{ __html: PROJECTS_FEATURED_VISUAL_INNER }}
            />
          </div>
        </div>
      </section>

      {/* ============ CASE STUDIES ============ */}
      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <h2 className="display-md reveal" style={{ margin: "0 0 8px" }}>{t("projects.cases.h2")}</h2>
          <p className="reveal" style={{ color: "var(--ink-mute)", fontSize: "17px", maxWidth: "60ch", margin: "0 0 32px" }}>
            {t("projects.cases.lede")}
          </p>
          <div className="case-grid">
            {CASES.map((c) => (
              <CaseCard key={c.id} id={c.id} illus={c.illus} />
            ))}
          </div>
        </div>
      </section>

      {/* ============ CLIENTS GROUPED ============ */}
      <section style={{ background: "var(--canvas-soft)" }}>
        <div className="container">
          <div className="industry-group reveal" id="government">
            <h3>{t("projects.group.government")}</h3>
            <div className="logo-row logo-row-4">
              <LogoCell logo="mod" title="Ministry of Defense" />
              <LogoCell logo="crown-prince" title="Diwan of HH the Crown Prince" />
              <LogoCell logo="municipality" title="Kuwait Municipality" />
              <LogoCell logo="national-guard" title="Kuwait National Guard" />
              <LogoCell logo="mew" title="Ministry of Electricity & Water" />
              <LogoCell logo="sab" title="State Audit Bureau" />
              <LogoCell logo="moj" title="Ministry of Justice" />
              <LogoCell logo="moh" title="Ministry of Health" />
            </div>
          </div>

          <div className="industry-group reveal" id="energy">
            <h3>{t("projects.group.energy")}</h3>
            <div className="logo-row logo-row-4">
              <LogoCell logo="koc" title="Kuwait Oil Company" />
              <LogoCell logo="equate" title="EQUATE" />
              <LogoCell logo="kotc" title="Kuwait Oil Tanker Co." />
              <LogoCell logo="babtain" title="Al-Babtain Group" />
            </div>
          </div>

          <div className="industry-group reveal" id="finance">
            <h3>{t("projects.group.finance")}</h3>
            <div className="logo-row logo-row-4">
              <LogoCell logo="altijari" title="Al-Tijari · Commercial Bank of Kuwait" />
            </div>
          </div>

          <div className="industry-group reveal" id="telecom">
            <h3>{t("projects.group.telecom")}</h3>
            <div className="logo-row logo-row-4">
              <LogoCell logo="zain" title="Zain" />
              <LogoCell logo="ooredoo" title="Ooredoo" />
            </div>
          </div>

          <div className="industry-group reveal" id="private">
            <h3>{t("projects.group.private")}</h3>
            <div className="logo-row logo-row-4">
              <LogoCell logo="tamdeen" title="Tamdeen Group" />
              <LogoCell logo="automak" title="Automak Automotive" />
              <LogoCell logo="hertz" title="Hertz Kuwait" />
              <LogoCell logo="alessa" title="Al-Essa Medical" />
              <LogoCell logo="ikea" title="IKEA" />
              <LogoCell logo="oxygengym" title="Oxygen Gym" />
            </div>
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
              <h2 className="display-lg" style={{ color: "#fff", margin: "0 0 14px" }}>{t("projects.cta.h2")}</h2>
              <p style={{ color: "#9ba3ad", fontSize: "17px", lineHeight: 1.55, margin: 0 }}>{t("projects.cta.lede")}</p>
            </div>
            <div style={{ position: "relative", zIndex: 1, display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <Link href="/contact" className="btn btn-primary btn-lg">
                <span>{t("projects.cta.btn")}</span>
                <ArrowIcon />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
