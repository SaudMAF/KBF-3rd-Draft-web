"use client";

import Link from "next/link";
import { useT, usePageTitle } from "@/components/site-context";
import { ArrowIcon } from "@/components/icons";
import { PrinterGallery } from "@/components/printer-gallery";
import { PRINTERS, PRINTER_PHOTOS } from "@/lib/printers";

/** Stylised card-printer illustration (original artwork — fallback, not a photo). */
function PrinterArt({ uid, accent }: { uid: string; accent: string }) {
  return (
    <svg className="printer-svg" viewBox="0 0 320 190" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id={`pbody-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#e9eef4" />
        </linearGradient>
        <filter id={`psh-${uid}`} x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#003770" floodOpacity="0.18" />
        </filter>
      </defs>
      <g transform="translate(50,26)" filter={`url(#psh-${uid})`}>
        <rect width="220" height="120" rx="14" fill={`url(#pbody-${uid})`} stroke="#cdd6e1" />
        <rect x="20" y="14" width="180" height="4" rx="2" fill="#cdd6e1" />
        <rect x="0" y="42" width="220" height="3" fill={accent} />
        <rect x="20" y="58" width="62" height="36" rx="4" fill="#0d253d" />
        <text x="29" y="75" fill={accent} fontFamily="Inter" fontSize="8" fontWeight="700">READY</text>
        <text x="29" y="88" fill="#9ba3ad" fontFamily="Inter" fontSize="7">Card · KBF</text>
        <rect x="100" y="104" width="100" height="6" rx="2" fill="#0d253d" />
      </g>
      <g transform="translate(108,150) rotate(2)" filter={`url(#psh-${uid})`}>
        <rect width="120" height="46" rx="6" fill="#0d253d" />
        <text x="12" y="20" fill={accent} fontFamily="Inter" fontSize="7" fontWeight="700" letterSpacing="1">KBF · ID</text>
        <rect x="12" y="30" width="62" height="4" rx="2" fill="#ffffff" opacity="0.75" />
        <rect x="96" y="12" width="16" height="11" rx="2" fill={accent} />
      </g>
    </svg>
  );
}

export default function CardPrintersPage() {
  const t = useT();
  usePageTitle("meta.products");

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
            <span>{t("products.crumb")}</span>
          </div>
          <h1 className="display-xl reveal">{t("products.h1")}</h1>
          <p className="reveal">{t("products.lede")}</p>
        </div>
      </section>

      {/* ============ PRODUCT GRID ============ */}
      <section>
        <div className="container">
          <div className="product-grid">
            {PRINTERS.map((p) => {
              const photos = PRINTER_PHOTOS[p.id] || [];
              const subject = `${t("access.inquire.subject")} ${p.name}`;
              const body = t("access.inquire.body").replace("{product}", p.name);
              const mailto = `mailto:Support@ekbf.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
              return (
                <div className="card hoverable reveal icon-card" key={p.id}>
                  {photos.length > 0 ? (
                    <PrinterGallery photos={photos} alt={p.name} />
                  ) : (
                    <div className="printer-art">
                      <PrinterArt uid={p.id} accent={p.accent} />
                    </div>
                  )}
                  <h3>{p.name}</h3>
                  <p>{t(`products.${p.id}.desc`)}</p>
                  <div className="device-actions">
                    <Link className="read-more" href={`/solutions/card-printers/${p.id}`}>
                      <span>{t("products.readmore")}</span>
                      <ArrowIcon />
                    </Link>
                    <a className="btn btn-primary btn-sm" href={mailto}>
                      <span>{t("access.inquire")}</span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          <div
            style={{ display: "flex", justifyContent: "center", gap: "12px", flexWrap: "wrap", marginTop: "48px" }}
            className="reveal"
          >
            <Link href="/solutions" className="btn btn-secondary">
              <span>{t("products.backsolutions")}</span>
            </Link>
            <a
              href="https://www.evolis.com/card-printers"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <span>{t("products.viewmore")}</span>
              <ArrowIcon />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
