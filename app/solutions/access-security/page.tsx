"use client";

import Link from "next/link";
import { useT, usePageTitle } from "@/components/site-context";
import { ArrowIcon } from "@/components/icons";
import { PhotoGallery } from "@/components/photo-gallery";
import { ATTENDANCE, GATES, ACCESS_PHOTOS, ZK_URLS, ZK_HOME, hasDetail, type DeviceType, type Device } from "@/lib/access-devices";

/** Wrapper for the original device illustrations (not ZKTeco photos). */
function Art({ children }: { children: React.ReactNode }) {
  return (
    <svg
      className="device-svg"
      viewBox="0 0 120 140"
      xmlns="http://www.w3.org/2000/svg"
      style={{ filter: "drop-shadow(0 8px 16px rgba(13,37,61,0.18))" }}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

function DeviceArt({ type }: { type: DeviceType }) {
  switch (type) {
    case "finger":
      return (
        <Art>
          <rect x="28" y="10" width="64" height="112" rx="12" fill="#ffffff" stroke="#cdd6e1" />
          <rect x="38" y="20" width="44" height="26" rx="5" fill="#0d253d" />
          <rect x="44" y="28" width="24" height="4" rx="2" fill="#1862b3" />
          <rect x="44" y="36" width="18" height="3" rx="1.5" fill="#9fb2c8" />
          <circle cx="60" cy="76" r="20" fill="#eef2f8" stroke="#cdd6e1" />
          <g transform="translate(60,76)" fill="none" stroke="#1862b3" strokeWidth="1.8" strokeLinecap="round">
            <path d="M-12 4 a12 12 0 1 1 24 0" />
            <path d="M-8 3 a8 8 0 1 1 16 0 v6" />
            <path d="M-4 2 a4 4 0 0 1 8 0 v9" />
            <path d="M0 1 v10" />
          </g>
          <rect x="40" y="104" width="40" height="6" rx="3" fill="#e6eaf0" />
        </Art>
      );
    case "barrier":
      return (
        <Art>
          <line x1="14" y1="112" x2="106" y2="112" stroke="#cdd6e1" strokeWidth="3" strokeLinecap="round" />
          <rect x="28" y="54" width="16" height="58" rx="3" fill="#ffffff" stroke="#cdd6e1" />
          <rect x="28" y="54" width="16" height="12" rx="3" fill="#1862b3" />
          <circle cx="36" cy="66" r="4" fill="#0d253d" />
          <g transform="rotate(-30 36 66)">
            <rect x="36" y="61" width="66" height="9" rx="4" fill="#ffffff" stroke="#cdd6e1" />
            <rect x="48" y="61.5" width="9" height="8" fill="#e63946" />
            <rect x="68" y="61.5" width="9" height="8" fill="#e63946" />
            <rect x="88" y="61.5" width="9" height="8" fill="#e63946" />
          </g>
        </Art>
      );
    case "turnstile":
      return (
        <Art>
          <rect x="18" y="48" width="22" height="64" rx="8" fill="#ffffff" stroke="#cdd6e1" />
          <rect x="80" y="48" width="22" height="64" rx="8" fill="#ffffff" stroke="#cdd6e1" />
          <rect x="22" y="52" width="14" height="9" rx="2" fill="#0d253d" />
          <rect x="84" y="52" width="14" height="9" rx="2" fill="#0d253d" />
          <path d="M26 58 l3 -3 l3 3" fill="none" stroke="#2a7a4a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="40" y="74" width="40" height="30" rx="3" fill="#1862b3" fillOpacity="0.16" stroke="#1862b3" strokeOpacity="0.5" />
          <path d="M52 116 l8 6 l8 -6" fill="none" stroke="#2a7a4a" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </Art>
      );
    case "tripod":
      return (
        <Art>
          <path d="M42 64 L78 64 L86 116 L34 116 Z" fill="#ffffff" stroke="#cdd6e1" />
          <rect x="42" y="56" width="36" height="10" rx="4" fill="#1862b3" />
          <g transform="translate(60,74)" stroke="#0d253d" strokeWidth="6" strokeLinecap="round">
            <line x1="0" y1="0" x2="32" y2="2" />
            <line x1="0" y1="0" x2="-16" y2="20" />
            <line x1="0" y1="0" x2="-14" y2="-22" />
          </g>
          <circle cx="60" cy="74" r="5" fill="#0d253d" />
        </Art>
      );
    case "lock":
      return (
        <Art>
          <rect x="34" y="14" width="52" height="112" rx="8" fill="#ffffff" stroke="#cdd6e1" />
          <rect x="46" y="52" width="28" height="40" rx="6" fill="#0d253d" />
          <path d="M52 52 v-7 a8 8 0 0 1 16 0 v7" fill="none" stroke="#1862b3" strokeWidth="3" />
          <circle cx="60" cy="68" r="5" fill="#1862b3" />
          <rect x="58" y="71" width="4" height="11" rx="2" fill="#1862b3" />
          <rect x="40" y="100" width="14" height="5" rx="2.5" fill="#cdd6e1" />
        </Art>
      );
    case "metal":
      return (
        <Art>
          <line x1="20" y1="122" x2="100" y2="122" stroke="#cdd6e1" strokeWidth="2" strokeLinecap="round" />
          <rect x="24" y="22" width="12" height="100" rx="3" fill="#ffffff" stroke="#cdd6e1" />
          <rect x="84" y="22" width="12" height="100" rx="3" fill="#ffffff" stroke="#cdd6e1" />
          <rect x="24" y="16" width="72" height="14" rx="4" fill="#1862b3" />
          <circle cx="33" cy="44" r="2" fill="#1862b3" />
          <circle cx="33" cy="64" r="2" fill="#1862b3" />
          <circle cx="33" cy="84" r="2" fill="#1862b3" />
          <circle cx="60" cy="56" r="8" fill="#9fb2c8" />
          <rect x="52" y="66" width="16" height="28" rx="7" fill="#9fb2c8" />
          <rect x="54" y="92" width="5" height="22" rx="2.5" fill="#9fb2c8" />
          <rect x="61" y="92" width="5" height="22" rx="2.5" fill="#9fb2c8" />
        </Art>
      );
    case "face":
    default:
      return (
        <Art>
          <rect x="30" y="8" width="60" height="116" rx="12" fill="#ffffff" stroke="#cdd6e1" />
          <circle cx="60" cy="14" r="1.6" fill="#1862b3" />
          <rect x="38" y="22" width="44" height="62" rx="6" fill="#0d253d" />
          <g stroke="#3a8bd6" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d="M46 34 v-4 a2 2 0 0 1 2 -2 h4" />
            <path d="M68 28 h4 a2 2 0 0 1 2 2 v4" />
            <path d="M74 70 v4 a2 2 0 0 1 -2 2 h-4" />
            <path d="M52 76 h-4 a2 2 0 0 1 -2 -2 v-4" />
          </g>
          <circle cx="55" cy="48" r="1.5" fill="#7fb3e6" />
          <circle cx="65" cy="48" r="1.5" fill="#7fb3e6" />
          <path d="M55 58 q5 4 10 0" fill="none" stroke="#7fb3e6" strokeWidth="1.8" strokeLinecap="round" />
          <rect x="44" y="92" width="32" height="6" rx="3" fill="#1862b3" />
          <circle cx="60" cy="110" r="6" fill="#e6eaf0" />
        </Art>
      );
  }
}

function DeviceCard({ d }: { d: Device }) {
  const t = useT();
  const photos = ACCESS_PHOTOS[d.id] || [];
  const subject = `${t("access.inquire.subject")} ${d.name}`;
  const body = t("access.inquire.body").replace("{product}", d.name);
  const mailto = `mailto:Support@ekbf.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  return (
    <div className="card hoverable reveal icon-card">
      {photos.length > 0 ? (
        <PhotoGallery photos={photos} alt={d.name} />
      ) : (
        <div className="device-art">
          <DeviceArt type={d.type} />
        </div>
      )}
      <h3>{d.name}</h3>
      <p>{t(`access.${d.id}.desc`)}</p>
      <div className="device-actions">
        {hasDetail(d.id) ? (
          <Link className="read-more" href={`/solutions/access-security/${d.id}`}>
            <span>{t("access.readmore")}</span>
            <ArrowIcon />
          </Link>
        ) : (
          <a className="read-more zkteco-link" href={ZK_URLS[d.id] || ZK_HOME} target="_blank" rel="noopener noreferrer">
            <span>{t("access.zkteco.cta")}</span>
            <ArrowIcon />
          </a>
        )}
        <a className="btn btn-primary btn-sm" href={mailto}>
          <span>{t("access.inquire")}</span>
        </a>
      </div>
    </div>
  );
}

export default function AccessSecurityPage() {
  const t = useT();
  usePageTitle("meta.access");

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
            <span>{t("access.crumb")}</span>
          </div>
          <h1 className="display-xl reveal">{t("access.h1")}</h1>
          <p className="reveal">{t("access.lede")}</p>
        </div>
      </section>

      {/* ============ TIME ATTENDANCE & ACCESS CONTROL ============ */}
      <section>
        <div className="container">
          <h2 className="display-md reveal" style={{ margin: "0 0 28px" }}>{t("access.cat.attendance")}</h2>
          <div className="product-grid">
            {ATTENDANCE.map((d) => (
              <DeviceCard key={d.id} d={d} />
            ))}
          </div>
        </div>
      </section>

      {/* ============ GATES & BARRIERS ============ */}
      <section style={{ background: "var(--canvas-soft)" }}>
        <div className="container">
          <h2 className="display-md reveal" style={{ margin: "0 0 12px" }}>{t("access.cat.gates")}</h2>
          <p className="reveal" style={{ color: "var(--ink-mute)", fontSize: "17px", maxWidth: "60ch", margin: "0 0 28px" }}>
            {t("access.gates.note")}
          </p>
          <div className="product-grid">
            {GATES.map((d) => (
              <DeviceCard key={d.id} d={d} />
            ))}
          </div>
          <div style={{ display: "flex", justifyContent: "center", gap: "12px", flexWrap: "wrap", marginTop: "40px" }} className="reveal">
            <Link href="/solutions" className="btn btn-secondary">
              <span>{t("access.backsolutions")}</span>
            </Link>
            <a href={ZK_HOME} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              <span>{t("access.viewmore")}</span>
              <ArrowIcon />
            </a>
          </div>
        </div>
      </section>

    </main>
  );
}
