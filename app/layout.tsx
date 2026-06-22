import type { Metadata, Viewport } from "next";

/* Self-hosted fonts (bundled, no Google CDN dependency).
   Headings: Inter · Body: Inter Tight · Caption: JetBrains Mono · Arabic: Cairo
   Subset-scoped: only the Latin (UI) and Arabic (Cairo) glyphs are loaded — the
   Cyrillic/Greek/Vietnamese subsets the site never renders are skipped. */
import "@fontsource/inter/latin-400.css";
import "@fontsource/inter/latin-500.css";
import "@fontsource/inter/latin-600.css";
import "@fontsource/inter/latin-700.css";
import "@fontsource/inter-tight/latin-300.css";
import "@fontsource/inter-tight/latin-400.css";
import "@fontsource/inter-tight/latin-500.css";
import "@fontsource/inter-tight/latin-600.css";
import "@fontsource/inter-tight/latin-700.css";
import "@fontsource/jetbrains-mono/latin-400.css";
import "@fontsource/jetbrains-mono/latin-500.css";
import "@fontsource/jetbrains-mono/latin-600.css";
import "@fontsource/jetbrains-mono/latin-700.css";
import "@fontsource/cairo/arabic-300.css";
import "@fontsource/cairo/arabic-400.css";
import "@fontsource/cairo/arabic-500.css";
import "@fontsource/cairo/arabic-600.css";
import "@fontsource/cairo/arabic-700.css";

import "./globals.css";
import { SiteProvider } from "@/components/site-context";
import { TopBar, NavBar, Footer, TweaksPanel } from "@/components/site-chrome";

export const metadata: Metadata = {
  title: "Kuwait British Factory — Identity, security & tracking solutions",
  description:
    "From secure ID issuance to real-time fleet visibility, KBF delivers the platforms, partnerships, and post-sale support that public institutions and private enterprises in Kuwait rely on.",
  icons: {
    icon: [
      { url: "/assets/favicon.svg?v=3", type: "image/svg+xml" },
      { url: "/assets/kbf-logo.png?v=3", type: "image/png" },
    ],
    apple: "/assets/kbf-logo.png?v=3",
    shortcut: "/assets/favicon.svg?v=3",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <link rel="preconnect" href="https://prod.spline.design" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://prod.spline.design" />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var d=document.documentElement;var m=localStorage.getItem('kbf-mode')||'dark';d.setAttribute('data-mode',m);d.setAttribute('data-theme',localStorage.getItem('kbf-primary')||'orange');var lg=localStorage.getItem('kbf-lang')||'en';d.setAttribute('lang',lg);d.setAttribute('dir',lg==='ar'?'rtl':'ltr');}catch(e){}})();`,
          }}
        />
        <SiteProvider>
          <TopBar />
          <NavBar />
          {children}
          <Footer />
          <TweaksPanel />
        </SiteProvider>
      </body>
    </html>
  );
}
