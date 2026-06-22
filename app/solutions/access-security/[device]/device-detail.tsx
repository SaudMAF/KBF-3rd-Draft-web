"use client";

import Link from "next/link";
import { useT, useSite, usePageTitle } from "@/components/site-context";
import { ArrowIcon, PhoneIcon } from "@/components/icons";
import { PrinterGallery } from "@/components/printer-gallery";
import { getDevice, ACCESS_PHOTOS, DEVICE_SPECS, DEVICE_OVERVIEW, ZK_URLS, ZK_HOME } from "@/lib/access-devices";

export function DeviceDetail({ id }: { id: string }) {
  const t = useT();
  const { lang } = useSite();
  usePageTitle("meta.access");

  const device = getDevice(id);
  if (!device) return null;

  const photos = ACCESS_PHOTOS[id] || [];
  const specs = DEVICE_SPECS[id] || [];
  const ov = DEVICE_OVERVIEW[id];
  const subject = `${t("access.inquire.subject")} ${device.name}`;
  const body = t("access.inquire.body").replace("{product}", device.name);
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
            <Link href="/solutions/access-security">{t("access.crumb")}</Link>
            <span style={{ margin: "0 6px" }}>/</span>
            <span>{device.name}</span>
          </div>

          <div className="printer-split">
            {/* LEFT — sticky gallery + quote card */}
            <aside className="printer-split-media">
              <div className="printer-split-sticky">
                <div className="printer-detail-gallery reveal">
                  {photos.length > 0 && <PrinterGallery photos={photos} alt={device.name} />}
                </div>
                <div className="printer-cta-card reveal">
                  <h3>{t("products.detail.cta.h").replace("{product}", device.name)}</h3>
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
              <span className="eyebrow reveal">{t("access.detail.eyebrow")}</span>
              <h1 className="display-lg reveal" style={{ margin: "12px 0 16px" }}>{device.name}</h1>
              <p className="reveal" style={{ fontSize: "17px", lineHeight: 1.65, color: "var(--ink-mute)", margin: "0 0 8px" }}>
                {t(`access.${id}.desc`)}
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
                    <div className="spec-row" key={row.labelEn + row.en}>
                      <div className="spec-label">{lang === "ar" ? row.labelAr : row.labelEn}</div>
                      <div className="spec-value">{lang === "ar" ? row.ar : row.en}</div>
                    </div>
                  ))}
                </div>
                <p className="reveal" style={{ color: "var(--ink-mute)", fontSize: "14px", marginTop: "16px" }}>
                  {t("access.detail.source")}
                </p>
              </div>

              <div className="printer-split-actions reveal">
                <Link href="/solutions/access-security" className="btn btn-secondary">
                  <span>{t("access.detail.back")}</span>
                </Link>
                <a className="btn btn-primary" href={ZK_URLS[id] || ZK_HOME} target="_blank" rel="noopener noreferrer">
                  <span>{t("access.zkteco.cta")}</span>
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
