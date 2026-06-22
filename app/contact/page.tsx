"use client";

import Link from "next/link";
import { useState } from "react";
import { useT, usePageTitle } from "@/components/site-context";
import {
  ArrowIcon,
  PhoneIcon,
  MailIcon,
  WhatsAppIcon,
  LinkedInIcon,
  InstagramIcon,
} from "@/components/icons";

export default function ContactPage() {
  const t = useT();
  usePageTitle("meta.contact");
  const [submitted, setSubmitted] = useState(false);

  return (
    <main>
      {/* ============ PAGE HERO ============ */}
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">{t("nav.home")}</Link>
            <span style={{ margin: "0 6px" }}>/</span>
            <span>{t("nav.contact")}</span>
          </div>
          <h1 className="display-xl reveal">{t("contact.h1")}</h1>
          <p className="reveal">{t("contact.lede")}</p>
        </div>
      </section>

      {/* ============ CONTACT GRID ============ */}
      <section>
        <div className="container">
          <div className="contact-grid">
            {/* Info card */}
            <div className="contact-info-card reveal">
              <h3>{t("contact.info.h3")}</h3>
              <p className="lede">{t("contact.info.lede")}</p>

              <div className="info-row">
                <div className="icon-wrap">
                  <PhoneIcon width="16" height="16" />
                </div>
                <div>
                  <div className="label">{t("contact.info.phone.label")}</div>
                  <a href="tel:+96524764747" className="value tnum">{t("topbar.phone")}</a>
                </div>
              </div>

              <div className="info-row">
                <div className="icon-wrap">
                  <MailIcon width="16" height="16" />
                </div>
                <div>
                  <div className="label">{t("contact.info.email.label")}</div>
                  <a href="mailto:Support@ekbf.com" className="value">{t("topbar.email")}</a>
                </div>
              </div>

              <div className="info-row">
                <div className="icon-wrap">
                  <WhatsAppIcon width="16" height="16" />
                </div>
                <div>
                  <div className="label">{t("contact.info.whatsapp.label")}</div>
                  <a href="https://wa.me/96596961072" target="_blank" rel="noopener noreferrer" className="value tnum" dir="ltr">{t("topbar.whatsapp")}</a>
                </div>
              </div>

              <div className="info-row">
                <div className="icon-wrap">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 6 2 18 2 18 9" /><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" /><rect width="12" height="8" x="6" y="14" /></svg>
                </div>
                <div>
                  <div className="label">{t("contact.info.fax.label")}</div>
                  <div className="value tnum">{t("topbar.fax")}</div>
                </div>
              </div>

              <div className="info-row">
                <div className="icon-wrap">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>
                </div>
                <div>
                  <div className="label">{t("contact.info.address.label")}</div>
                  <div className="value">{t("contact.info.address.value")}</div>
                </div>
              </div>

              <div className="social-row">
                <a href="https://www.linkedin.com/company/kbftec/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <LinkedInIcon width="16" height="16" />
                </a>
                <a href="https://www.instagram.com/kbftec/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                  <InstagramIcon width="16" height="16" />
                </a>
              </div>
            </div>

            {/* Form */}
            <div className="reveal">
              <form
                id="contact-form"
                className="contact-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
              >
                <div className="form-row">
                  <div className="form-field">
                    <label htmlFor="name">{t("contact.form.name")}</label>
                    <input id="name" name="name" type="text" required disabled={submitted} />
                  </div>
                  <div className="form-field">
                    <label htmlFor="company">{t("contact.form.company")}</label>
                    <input id="company" name="company" type="text" disabled={submitted} />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-field">
                    <label htmlFor="email">{t("contact.form.email")}</label>
                    <input id="email" name="email" type="email" required disabled={submitted} />
                  </div>
                  <div className="form-field">
                    <label htmlFor="phone">{t("contact.form.phone")}</label>
                    <input id="phone" name="phone" type="tel" disabled={submitted} />
                  </div>
                </div>

                <div className="form-field full">
                  <label htmlFor="interest">{t("contact.form.interest")}</label>
                  <select id="interest" name="interest" disabled={submitted} defaultValue="">
                    <option value="">{t("contact.form.interest.placeholder")}</option>
                    <option value="card">{t("contact.form.interest.card")}</option>
                    <option value="access">{t("contact.form.interest.access")}</option>
                    <option value="vts">{t("contact.form.interest.vts")}</option>
                    <option value="kiosk">{t("contact.form.interest.kiosk")}</option>
                    <option value="other">{t("contact.form.interest.other")}</option>
                  </select>
                </div>

                <div className="form-field full">
                  <label htmlFor="message">{t("contact.form.message")}</label>
                  <textarea
                    id="message"
                    name="message"
                    placeholder={t("contact.form.message.placeholder")}
                    disabled={submitted}
                  />
                </div>

                <button type="submit" className="btn btn-primary btn-lg" style={{ marginTop: "8px" }} disabled={submitted}>
                  <span>{t("contact.form.submit")}</span>
                  <ArrowIcon />
                </button>

                <div
                  className="form-success"
                  style={{
                    display: submitted ? "flex" : "none",
                    alignItems: "center",
                    gap: "12px",
                    padding: "14px 18px",
                    marginTop: "18px",
                    background: "#e8f5ed",
                    color: "#2a7a4a",
                    borderRadius: "8px",
                    fontSize: "14px",
                  }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                  <span>{t("contact.form.submitted")}</span>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ============ MAP / LOCATION ============ */}
      <section style={{ padding: "0 0 96px 0" }}>
        <div className="container">
          <div
            className="reveal"
            style={{ borderRadius: "16px", overflow: "hidden", position: "relative", height: "340px", border: "1px solid var(--hairline)" }}
          >
            <iframe
              title="KBF location map"
              src="https://www.google.com/maps?q=Kuwait%20British%20Factory%20KBF%2C%20Al%20Rai%2C%20Kuwait&output=embed"
              style={{ border: 0, width: "100%", height: "100%", display: "block" }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <a
              href="https://www.google.com/maps/search/?api=1&query=Kuwait%20British%20Factory%20KBF%2C%20Al%20Rai%2C%20Kuwait"
              target="_blank"
              rel="noopener noreferrer"
              style={{ position: "absolute", top: "24px", left: "24px", background: "#fff", padding: "14px 20px", borderRadius: "10px", boxShadow: "var(--elev-2)", textDecoration: "none" }}
            >
              <div style={{ fontSize: "11px", color: "var(--primary)", textTransform: "uppercase", letterSpacing: ".12em", fontWeight: 600 }}>KBF Headquarters</div>
              <div style={{ fontSize: "15px", color: "var(--ink)", fontWeight: 500, marginTop: "4px" }}>Al Rai, Block 1529 — Kuwait</div>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
