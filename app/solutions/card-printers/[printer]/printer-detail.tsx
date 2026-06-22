"use client";

import Link from "next/link";
import { useT, useSite, usePageTitle } from "@/components/site-context";
import { ArrowIcon, PhoneIcon } from "@/components/icons";
import { PrinterGallery } from "@/components/printer-gallery";
import { getPrinter, PRINTER_PHOTOS, PRINTER_SPECS, PRINTER_OVERVIEW, EVOLIS_URLS, EVOLIS_HOME } from "@/lib/printers";

export function PrinterDetail({ id }: { id: string }) {
  const t = useT();
  const { lang } = useSite();
  usePageTitle("meta.products");

  const printer = getPrinter(id);
  if (!printer) return null;

  const photos = PRINTER_PHOTOS[id] || [];
  const specs = PRINTER_SPECS[id] || [];
  const ov = PRINTER_OVERVIEW[id];
  const subject = `${t("access.inquire.subject")} ${printer.name}`;
  const body = t("access.inquire.body").replace("{product}", printer.name);
  const mailto = `mailto:Support@ekbf.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  return (
    <main>
      <section style={{ paddingTop: "32px" }}>
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">{t("nav.home")}</Link>
            <span style={{ margin: "0 6px" }}>/</span>
            <Link href="/solutions">{t("nav.solutions")}</Link>
            <span style={{ margin: "0 6px" }}>/</span>
            <Link href="/solutions/card-printers">{t("products.crumb")}</Link>
            <span style={{ margin: "0 6px" }}>/</span>
            <span>{printer.name}</span>
          </div>

          <div className="printer-split">
            {/* LEFT — sticky gallery */}
            <aside className="printer-split-media">
              <div className="printer-split-sticky">
                <div className="printer-detail-gallery reveal">
                  {photos.length > 0 && <PrinterGallery photos={photos} alt={printer.name} />}
                </div>
                <div className="printer-cta-card reveal">
                  <h3>{t("products.detail.cta.h").replace("{product}", printer.name)}</h3>
                  <p>{t("products.detail.cta.sub")}</p>
                  <a className="btn btn-primary" href={mailto}>
                    <span>{t("access.inquire")}</span>
                  </a>
                  <a className="printer-cta-phone" href="tel:+96524764747" aria-label="Call KBF">
                    <PhoneIcon />
                    <span className="printer-cta-tip" dir="ltr">+965 2476 4747</span>
                  </a>
                </div>
              </div>
            </aside>

            {/* RIGHT — scrolling content */}
            <div className="printer-split-body">
              <span className="eyebrow reveal">{t("products.detail.eyebrow")}</span>
              <h1 className="display-lg reveal" style={{ margin: "12px 0 16px" }}>{printer.name}</h1>
              <p className="reveal" style={{ fontSize: "17px", lineHeight: 1.65, color: "var(--ink-mute)", margin: "0 0 8px" }}>
                {t(`products.${id}.desc`)}
              </p>

              {ov && (
                <div className="printer-split-section">
                  <h2 className="display-md reveal" style={{ margin: "0 0 16px" }}>{t("products.detail.overview.h")}</h2>
                  <p className="reveal" style={{ fontSize: "16px", lineHeight: 1.7, color: "var(--ink-mute)", margin: "0 0 24px" }}>
                    {lang === "ar" ? ov.overview.ar : ov.overview.en}
                  </p>
                  <ul className="printer-highlights reveal">
                    {ov.highlights.map((h, i) => (
                      <li key={i}>{lang === "ar" ? h.ar : h.en}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="printer-split-section">
                <h2 className="display-md reveal" style={{ margin: "0 0 18px" }}>{t("products.detail.specs.h")}</h2>
                <div className="spec-table reveal">
                  {specs.map((row) => (
                    <div className="spec-row" key={row.labelKey + row.en}>
                      <div className="spec-label">{t(row.labelKey)}</div>
                      <div className="spec-value">{lang === "ar" ? row.ar : row.en}</div>
                    </div>
                  ))}
                </div>
                <p className="reveal" style={{ color: "var(--ink-mute)", fontSize: "14px", marginTop: "16px" }}>
                  {t("products.detail.source")}
                </p>
              </div>

              <div className="printer-split-actions reveal">
                <Link href="/solutions/card-printers" className="btn btn-secondary">
                  <span>{t("products.detail.back")}</span>
                </Link>
                <a className="btn btn-primary" href={EVOLIS_URLS[id] || EVOLIS_HOME} target="_blank" rel="noopener noreferrer">
                  <span>{t("products.evolis.cta")}</span>
                  <ArrowIcon />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
