"use client";

/* ============================================================
   KBF Website — shared chrome: top bar, nav header, footer,
   tweaks panel. Ported from the prototype's repeated markup.
   ============================================================ */

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment, useEffect, useState } from "react";
import { useSite, useT } from "@/components/site-context";
import { SiteSearch } from "@/components/site-search";
import {
  WhatsAppIcon,
  LinkedInIcon,
  InstagramIcon,
  GlobeIcon,
  SunIcon,
  MoonIcon,
} from "@/components/icons";

export function TopBar() {
  return (
    <div className="topbar">
      <div className="container topbar-inner">
        <div className="topbar-social">
          <a
            href="https://wa.me/96596961072"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="topbar-social-whatsapp"
          >
            <WhatsAppIcon />
          </a>
          <a href="https://www.linkedin.com/company/kbftec/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <LinkedInIcon />
          </a>
          <a href="https://www.instagram.com/kbftec/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <InstagramIcon />
          </a>
        </div>
      </div>
    </div>
  );
}

const NAV_LINKS: { href: string; key: string }[] = [
  { href: "/", key: "nav.home" },
  { href: "/about", key: "nav.about" },
  { href: "/solutions", key: "nav.solutions" },
  { href: "/projects", key: "nav.projects" },
  { href: "/contact", key: "nav.contact" },
];

const DROPDOWNS: Record<string, { href: string; key: string }[]> = {
  "/solutions": [
    { href: "/solutions#card", key: "sol.card.title" },
    { href: "/solutions#access", key: "sol.access.title" },
    { href: "/solutions#vts", key: "sol.vts.title" },
    { href: "/solutions#kiosk", key: "sol.kiosk.title" },
  ],
  "/projects": [
    { href: "/projects#government", key: "projects.group.government" },
    { href: "/projects#energy", key: "projects.group.energy" },
    { href: "/projects#finance", key: "projects.group.finance" },
    { href: "/projects#private", key: "projects.group.private" },
  ],
};

export function NavBar() {
  const t = useT();
  const { toggleLang, mode, toggleMode } = useSite();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  // Frost the nav once the page scrolls a little.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile drawer on navigation.
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Lock background scroll while the drawer is open.
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header className={`nav${scrolled ? " scrolled" : ""}`}>
        <div className="container nav-inner">
          <Link href="/" className="brand">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/kbf-logo.png"
              alt="KBF Technologies — Kuwait British Factory"
              className="brand-logo-img"
            />
            <span className="brand-fullname">
              <span className="brand-fullname-en" dir="ltr">Kuwait British Factory Co.</span>
              <span className="brand-fullname-ar" dir="rtl">شركة المصنع الكويتي البريطاني ذ.م.م</span>
            </span>
          </Link>

          <nav className="nav-links">
            {NAV_LINKS.map((l) => {
              const sub = DROPDOWNS[l.href];
              if (sub) {
                return (
                  <div className="nav-dropdown" key={l.href}>
                    <Link
                      href={l.href}
                      className={`nav-link${isActive(l.href) ? " active" : ""}`}
                    >
                      {t(l.key)}
                      <svg className="chev" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                    </Link>
                    <div className="nav-dropdown-menu" role="menu">
                      {sub.map((s) => (
                        <Link key={s.href} href={s.href} className="nav-dropdown-item" role="menuitem">
                          {t(s.key)}
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              }
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`nav-link${isActive(l.href) ? " active" : ""}`}
                >
                  {t(l.key)}
                </Link>
              );
            })}
          </nav>

          <div className="nav-actions">
            <SiteSearch variant="nav" />
            <button
              className="mode-toggle"
              aria-label={mode === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              onClick={toggleMode}
            >
              {mode === "dark" ? <MoonIcon /> : <SunIcon />}
            </button>
            <button className="lang-toggle" aria-label="Switch language" onClick={toggleLang}>
              <GlobeIcon />
              <span>{t("nav.lang")}</span>
            </button>
            <Link href="/contact" className="btn btn-primary btn-sm">
              <span>{t("nav.cta")}</span>
            </Link>
            <button
              className="nav-toggle"
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M3 6h18M3 12h18M3 18h18" /></svg>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile slide-out drawer */}
      <div
        className={`mobile-backdrop${mobileOpen ? " open" : ""}`}
        onClick={() => setMobileOpen(false)}
        aria-hidden="true"
      />
      <aside className={`mobile-drawer${mobileOpen ? " open" : ""}`} aria-hidden={!mobileOpen}>
        <div className="mobile-drawer-head">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/kbf-logo.png" alt="KBF" />
          <button className="drawer-close" aria-label="Close menu" onClick={() => setMobileOpen(false)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="m18 6-12 12M6 6l12 12" /></svg>
          </button>
        </div>

        <div className="mobile-search-wrap">
          <SiteSearch variant="drawer" />
        </div>

        <nav className="mobile-nav">
          {NAV_LINKS.map((l) => {
            const sub = DROPDOWNS[l.href];
            return (
              <Fragment key={l.href}>
                <Link
                  href={l.href}
                  className={`mobile-link${isActive(l.href) ? " active" : ""}`}
                  onClick={() => setMobileOpen(false)}
                >
                  {t(l.key)}
                </Link>
                {sub && (
                  <div className="mobile-subgroup">
                    {sub.map((s) => (
                      <Link
                        key={s.href}
                        href={s.href}
                        className="mobile-sublink"
                        onClick={() => setMobileOpen(false)}
                      >
                        {t(s.key)}
                      </Link>
                    ))}
                  </div>
                )}
              </Fragment>
            );
          })}
        </nav>

        <div className="mobile-drawer-foot">
          <button className="lang-toggle" aria-label="Switch language" onClick={toggleLang}>
            <GlobeIcon />
            <span>{t("nav.lang")}</span>
          </button>
          <Link href="/contact" className="btn btn-primary" onClick={() => setMobileOpen(false)}>
            <span>{t("nav.cta")}</span>
          </Link>
        </div>
      </aside>
    </>
  );
}

export function Footer() {
  const t = useT();
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="brand-block">
            <div className="footer-mark">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/kbf-logo.png"
                alt="KBF Technologies — Kuwait British Factory"
                className="brand-logo-img brand-logo-img--footer"
              />
            </div>
            <div className="footer-fullname">
              <span className="footer-fullname-en" dir="ltr">Kuwait British Factory Co.</span>
              <span className="footer-fullname-ar" dir="rtl">شركة المصنع الكويتي البريطاني ذ.م.م</span>
            </div>
            <p>{t("footer.tagline")}</p>
            <div style={{ display: "flex", gap: "10px" }}>
              <a
                href="https://wa.me/96596961072"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                style={{
                  width: "34px",
                  height: "34px",
                  borderRadius: "50%",
                  background: "rgba(255,255,255,0.06)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#25D366",
                }}
              >
                <WhatsAppIcon />
              </a>
              <a
                href="https://www.linkedin.com/company/kbftec/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                style={{
                  width: "34px",
                  height: "34px",
                  borderRadius: "50%",
                  background: "rgba(255,255,255,0.06)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#cfd6e0",
                }}
              >
                <LinkedInIcon />
              </a>
              <a
                href="https://www.instagram.com/kbftec/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                style={{
                  width: "34px",
                  height: "34px",
                  borderRadius: "50%",
                  background: "rgba(255,255,255,0.06)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#cfd6e0",
                }}
              >
                <InstagramIcon />
              </a>
            </div>
          </div>

          <div>
            <h4>{t("footer.solutions.h")}</h4>
            <ul>
              <li><Link href="/solutions#card">{t("sol.card.title")}</Link></li>
              <li><Link href="/solutions#access">{t("sol.access.title")}</Link></li>
              <li><Link href="/solutions#vts">{t("sol.vts.title")}</Link></li>
              <li><Link href="/solutions#kiosk">{t("sol.kiosk.title")}</Link></li>
            </ul>
          </div>

          <div>
            <h4>{t("footer.company.h")}</h4>
            <ul>
              <li><Link href="/about">{t("footer.about")}</Link></li>
              <li><Link href="/projects">{t("footer.projects")}</Link></li>
              <li><Link href="/solutions">{t("footer.partners")}</Link></li>
              <li><Link href="/contact">{t("footer.contact-link")}</Link></li>
            </ul>
          </div>

          <div>
            <h4>{t("footer.contact.h")}</h4>
            <ul>
              <li><a href="tel:+96524764747" className="tnum" dir="ltr">+965 2476 4747</a></li>
              <li><a href="https://wa.me/96596961072" target="_blank" rel="noopener noreferrer" className="tnum" dir="ltr">WhatsApp · +965 9696 1072</a></li>
              <li><a href="mailto:Support@ekbf.com">Support@ekbf.com</a></li>
              <li>
                <span style={{ color: "#7a838d", fontSize: "14px" }} className="tnum" dir="ltr">
                  Fax · +965 2471 1511
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>{t("footer.copy")}</span>
          <span>{t("footer.licence")}</span>
        </div>
      </div>
    </footer>
  );
}

/**
 * Tweaks panel — faithful to the prototype: hidden by default and only
 * revealed when an embedding design host posts __activate_edit_mode.
 * It lets the orange/indigo primary colour be swapped.
 */
export function TweaksPanel() {
  const t = useT();
  const { primary, setPrimary } = useSite();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onMessage(e: MessageEvent) {
      const data = e.data || {};
      if (data.type === "__activate_edit_mode") setOpen(true);
      else if (data.type === "__deactivate_edit_mode") setOpen(false);
    }
    window.addEventListener("message", onMessage);
    try {
      window.parent.postMessage({ type: "__edit_mode_available" }, "*");
    } catch {}
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return (
    <div className={`tweaks-panel${open ? " open" : ""}`}>
      <h4>
        <span>{t("tweaks.title")}</span>
        <button
          className="close"
          aria-label="Close tweaks"
          onClick={() => setOpen(false)}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="m18 6-12 12" />
            <path d="m6 6 12 12" />
          </svg>
        </button>
      </h4>
      <div className="tweak-group">
        <div className="tweak-label" style={{ marginBottom: "8px", textAlign: "left" }}>
          {t("tweaks.primary")}
        </div>
        <div className="swatch-row">
          <div>
            <div
              className={`swatch${primary === "orange" ? " active" : ""}`}
              style={{ background: "#F39200" }}
              onClick={() => setPrimary("orange")}
            />
            <div className="tweak-label">{t("tweaks.orange")}</div>
          </div>
          <div>
            <div
              className={`swatch${primary === "indigo" ? " active" : ""}`}
              style={{ background: "#533afd" }}
              onClick={() => setPrimary("indigo")}
            />
            <div className="tweak-label">{t("tweaks.indigo")}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
