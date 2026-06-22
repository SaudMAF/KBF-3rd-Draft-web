/* ============================================================
   KBF Website — decorative visual blocks
   These SVG illustrations / faux dashboards carry no translatable
   text in the prototype, so they are kept as verbatim markup and
   injected into their (styled) container via dangerouslySetInnerHTML.
   Each constant is the INNER content of its container element.
   ============================================================ */

/* Home hero — layered ID card / VTS / biometric stack */
export const HERO_VISUAL_INNER = `
<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;">
  <svg viewBox="0 0 520 520" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="cardGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#0d253d"/>
        <stop offset="100%" stop-color="#1c3a5e"/>
      </linearGradient>
      <linearGradient id="cardGrad2" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#F39200"/>
        <stop offset="100%" stop-color="#D77B00"/>
      </linearGradient>
      <linearGradient id="screenGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#fff"/>
        <stop offset="100%" stop-color="#f6f9fc"/>
      </linearGradient>
      <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="12" stdDeviation="18" flood-color="#003770" flood-opacity="0.15"/>
      </filter>
    </defs>

    <g transform="translate(60, 280) rotate(-12)" filter="url(#softShadow)">
      <rect width="240" height="150" rx="14" fill="url(#cardGrad2)"/>
      <circle cx="180" cy="38" r="14" fill="#fff" opacity="0.3"/>
      <rect x="20" y="100" width="120" height="6" rx="3" fill="#fff" opacity="0.7"/>
      <rect x="20" y="114" width="80" height="5" rx="2.5" fill="#fff" opacity="0.5"/>
      <text x="20" y="35" fill="#fff" font-family="Inter" font-size="10" font-weight="700" letter-spacing="1.4">KUWAIT BRITISH FACTORY</text>
      <text x="20" y="56" fill="#fff" font-family="Inter" font-size="14" font-weight="600">EMPLOYEE</text>
      <text x="20" y="72" fill="#fff" font-family="Inter" font-size="10" opacity="0.8">ID · KBF-4715</text>
    </g>

    <g transform="translate(150, 180) rotate(5)" filter="url(#softShadow)">
      <rect width="260" height="160" rx="14" fill="url(#cardGrad)"/>
      <rect x="22" y="80" width="38" height="28" rx="4" fill="#F39200"/>
      <rect x="26" y="84" width="30" height="20" rx="2" fill="none" stroke="#fff" stroke-width="1" opacity="0.4"/>
      <text x="22" y="34" fill="#F39200" font-family="Inter" font-size="9" font-weight="700" letter-spacing="1.4">KUWAIT BRITISH FACTORY</text>
      <text x="22" y="60" fill="#fff" font-family="Inter" font-size="16" font-weight="600">SECURE ACCESS</text>
      <text x="22" y="130" fill="#fff" font-family="Inter" font-size="11" letter-spacing="2" opacity="0.85">4715 0997 2812 2024</text>
      <text x="22" y="148" fill="#fff" font-family="Inter" font-size="8" opacity="0.6">VALID THRU 12/30</text>
      <g transform="translate(220, 80)" fill="none" stroke="#fff" stroke-width="1.5" opacity="0.7">
        <path d="M0 14 a14 14 0 0 1 14 -14" />
        <path d="M3 14 a11 11 0 0 1 11 -11" />
        <path d="M6 14 a8 8 0 0 1 8 -8" />
        <circle cx="14" cy="14" r="1.5" fill="#fff"/>
      </g>
    </g>

    <g transform="translate(280, 60)" filter="url(#softShadow)">
      <rect width="200" height="130" rx="12" fill="url(#screenGrad)" stroke="#e3e8ee"/>
      <rect width="200" height="22" rx="12" fill="#0d253d"/>
      <rect width="200" height="22" fill="#0d253d"/>
      <circle cx="14" cy="11" r="3.5" fill="#F39200"/>
      <text x="26" y="14" fill="#fff" font-family="Inter" font-size="9" font-weight="600">KBF VTS · Live</text>
      <text x="180" y="14" fill="#fff" font-family="Inter" font-size="9" opacity="0.7" text-anchor="end">12 fleet</text>
      <rect x="14" y="34" width="172" height="56" rx="6" fill="#eaf1f9"/>
      <path d="M 14 60 L 186 50" stroke="#cdd6e1" stroke-width="2" fill="none"/>
      <path d="M 60 34 L 90 90" stroke="#cdd6e1" stroke-width="2" fill="none"/>
      <path d="M 120 34 L 140 90" stroke="#cdd6e1" stroke-width="2" fill="none"/>
      <circle cx="50" cy="52" r="5" fill="#F39200"/>
      <circle cx="110" cy="68" r="5" fill="#F39200"/>
      <circle cx="160" cy="56" r="5" fill="#0d253d"/>
      <rect x="14" y="100" width="36" height="6" rx="3" fill="#e3e8ee"/>
      <rect x="14" y="100" width="26" height="6" rx="3" fill="#F39200"/>
      <rect x="60" y="100" width="36" height="6" rx="3" fill="#e3e8ee"/>
      <rect x="60" y="100" width="20" height="6" rx="3" fill="#0d253d"/>
      <rect x="106" y="100" width="36" height="6" rx="3" fill="#e3e8ee"/>
      <rect x="106" y="100" width="14" height="6" rx="3" fill="#cdd6e1"/>
      <text x="14" y="120" fill="#64748d" font-family="Inter" font-size="8">Moving · Idle · Stopped</text>
    </g>

    <g transform="translate(80, 60)" filter="url(#softShadow)">
      <rect width="100" height="100" rx="50" fill="#fff" stroke="#e3e8ee"/>
      <g transform="translate(50, 50)" fill="none" stroke="#F39200" stroke-width="2.4" stroke-linecap="round">
        <path d="M -22 6 a 22 22 0 1 1 44 0"/>
        <path d="M -16 4 a 16 16 0 1 1 32 0 v 14"/>
        <path d="M -10 2 a 10 10 0 0 1 20 0 v 20"/>
        <path d="M -4 0 a 4 4 0 0 1 8 0 v 22"/>
      </g>
    </g>
  </svg>
</div>`;

/* Home — faux VTS dashboard (12 vehicles, clock) */
export const HOME_VTS_DASHBOARD_INNER = `
<div style="background:#0d253d;border-radius:8px;padding:14px 16px;display:flex;justify-content:space-between;align-items:center;">
  <div style="display:flex;align-items:center;gap:8px;">
    <div style="width:8px;height:8px;border-radius:50%;background:#F39200;"></div>
    <span style="color:#fff;font-size:13px;font-weight:600;">KBF VTS Live · 12 vehicles</span>
  </div>
  <span style="color:#9ba3ad;font-size:11px;" class="tnum">23:42:18</span>
</div>

<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:16px;">
  <div style="padding:12px;background:#f6f9fc;border-radius:8px;">
    <div style="font-size:10px;color:#64748d;text-transform:uppercase;letter-spacing:.08em;">Moving</div>
    <div style="font-size:22px;font-weight:600;color:#0d253d;" class="tnum">8</div>
  </div>
  <div style="padding:12px;background:#f6f9fc;border-radius:8px;">
    <div style="font-size:10px;color:#64748d;text-transform:uppercase;letter-spacing:.08em;">Idle</div>
    <div style="font-size:22px;font-weight:600;color:#F39200;" class="tnum">3</div>
  </div>
  <div style="padding:12px;background:#f6f9fc;border-radius:8px;">
    <div style="font-size:10px;color:#64748d;text-transform:uppercase;letter-spacing:.08em;">Stopped</div>
    <div style="font-size:22px;font-weight:600;color:#0d253d;" class="tnum">1</div>
  </div>
  <div style="padding:12px;background:#f6f9fc;border-radius:8px;">
    <div style="font-size:10px;color:#64748d;text-transform:uppercase;letter-spacing:.08em;">Alerts</div>
    <div style="font-size:22px;font-weight:600;color:#ea2261;" class="tnum">2</div>
  </div>
</div>

<div style="margin-top:16px;height:170px;border-radius:8px;background:linear-gradient(135deg,#eaf1f9 0%,#f6f9fc 100%);position:relative;overflow:hidden;">
  <svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%;">
    <path d="M 20 100 Q 100 60 200 90 T 380 80" stroke="#cdd6e1" stroke-width="3" fill="none"/>
    <path d="M 60 20 L 140 180" stroke="#cdd6e1" stroke-width="2" fill="none"/>
    <path d="M 220 20 L 280 180" stroke="#cdd6e1" stroke-width="2" fill="none"/>
    <path d="M 320 30 Q 200 140 80 160" stroke="#cdd6e1" stroke-width="2" fill="none" opacity=".6"/>
    <circle cx="100" cy="78" r="7" fill="#F39200"/>
    <circle cx="100" cy="78" r="3" fill="#fff"/>
    <circle cx="220" cy="90" r="7" fill="#F39200"/>
    <circle cx="220" cy="90" r="3" fill="#fff"/>
    <circle cx="320" cy="80" r="7" fill="#0d253d"/>
    <circle cx="320" cy="80" r="3" fill="#fff"/>
    <circle cx="160" cy="140" r="7" fill="#ea2261"/>
    <circle cx="160" cy="140" r="3" fill="#fff"/>
  </svg>
</div>

<div style="margin-top:14px;border:1px solid #e3e8ee;border-radius:8px;overflow:hidden;">
  <div style="display:grid;grid-template-columns:1fr 1fr 0.8fr;padding:8px 12px;background:#f6f9fc;font-size:10px;text-transform:uppercase;letter-spacing:.08em;color:#64748d;">
    <div>Vehicle</div><div>Status</div><div style="text-align:right">Updated</div>
  </div>
  <div style="display:grid;grid-template-columns:1fr 1fr 0.8fr;padding:10px 12px;font-size:12px;border-top:1px solid #e3e8ee;align-items:center;">
    <div style="color:#0d253d;font-weight:500;" class="tnum">KW · 67-489</div>
    <div style="color:#2a7a4a;display:flex;align-items:center;gap:6px;"><span style="width:6px;height:6px;border-radius:50%;background:#2a7a4a;"></span>Moving · 64 km/h</div>
    <div style="color:#64748d;text-align:right;" class="tnum">2 min ago</div>
  </div>
  <div style="display:grid;grid-template-columns:1fr 1fr 0.8fr;padding:10px 12px;font-size:12px;border-top:1px solid #e3e8ee;align-items:center;">
    <div style="color:#0d253d;font-weight:500;" class="tnum">KW · 22-104</div>
    <div style="color:#F39200;display:flex;align-items:center;gap:6px;"><span style="width:6px;height:6px;border-radius:50%;background:#F39200;"></span>Idle · Ahmadi</div>
    <div style="color:#64748d;text-align:right;" class="tnum">5 min ago</div>
  </div>
  <div style="display:grid;grid-template-columns:1fr 1fr 0.8fr;padding:10px 12px;font-size:12px;border-top:1px solid #e3e8ee;align-items:center;">
    <div style="color:#0d253d;font-weight:500;" class="tnum">KW · 91-007</div>
    <div style="color:#ea2261;display:flex;align-items:center;gap:6px;"><span style="width:6px;height:6px;border-radius:50%;background:#ea2261;"></span>Speed alert</div>
    <div style="color:#64748d;text-align:right;" class="tnum">just now</div>
  </div>
</div>`;

/* Home — card issuance illustration */
export const HOME_CARD_VISUAL_INNER = `
<svg viewBox="0 0 360 280" width="100%" style="max-width:380px;" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <defs>
    <linearGradient id="card1" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0d253d"/>
      <stop offset="100%" stop-color="#1c3a5e"/>
    </linearGradient>
    <linearGradient id="card2" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#F39200"/>
      <stop offset="100%" stop-color="#D77B00"/>
    </linearGradient>
    <linearGradient id="card3" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#fff"/>
      <stop offset="100%" stop-color="#f6f9fc"/>
    </linearGradient>
    <filter id="sh2" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="8" stdDeviation="12" flood-color="#003770" flood-opacity="0.18"/>
    </filter>
  </defs>

  <g transform="translate(30,140) rotate(-8)" filter="url(#sh2)">
    <rect width="200" height="125" rx="12" fill="url(#card3)" stroke="#e3e8ee"/>
    <rect x="18" y="20" width="80" height="9" rx="2" fill="#0d253d"/>
    <rect x="18" y="34" width="50" height="6" rx="2" fill="#64748d"/>
    <rect x="18" y="56" width="50" height="58" rx="4" fill="#e3e8ee"/>
    <circle cx="43" cy="76" r="9" fill="#a8c3de"/>
    <path d="M 28 105 q 15 -16 30 0" fill="#a8c3de"/>
    <rect x="80" y="60" width="100" height="5" rx="2" fill="#e3e8ee"/>
    <rect x="80" y="73" width="80" height="5" rx="2" fill="#e3e8ee"/>
    <rect x="80" y="86" width="90" height="5" rx="2" fill="#e3e8ee"/>
    <rect x="80" y="99" width="70" height="5" rx="2" fill="#F39200"/>
  </g>

  <g transform="translate(100,100) rotate(2)" filter="url(#sh2)">
    <rect width="200" height="125" rx="12" fill="url(#card1)"/>
    <text x="18" y="28" fill="#F39200" font-family="Inter" font-size="8" font-weight="700" letter-spacing="1.4">EMPLOYEE ID</text>
    <text x="18" y="50" fill="#fff" font-family="Inter" font-size="13" font-weight="600">Saud Mohammad</text>
    <text x="18" y="64" fill="#9ba3ad" font-family="Inter" font-size="10">Engineering · KBF</text>
    <rect x="16" y="80" width="32" height="22" rx="3" fill="#F39200"/>
    <text x="18" y="113" fill="#fff" font-family="Inter" font-size="9" letter-spacing="2" opacity=".7">ID · 4715 2024</text>
    <g transform="translate(170, 88)" fill="none" stroke="#fff" stroke-width="1.4" opacity="0.65">
      <path d="M 0 10 a 10 10 0 0 1 10 -10"/>
      <path d="M 3 10 a 7 7 0 0 1 7 -7"/>
      <circle cx="10" cy="10" r="1.2" fill="#fff"/>
    </g>
  </g>

  <g transform="translate(160,60) rotate(10)" filter="url(#sh2)">
    <rect width="200" height="125" rx="12" fill="url(#card2)"/>
    <text x="18" y="28" fill="#fff" font-family="Inter" font-size="8" font-weight="700" letter-spacing="1.4">PREPAID · GIFT</text>
    <text x="18" y="56" fill="#fff" font-family="Inter" font-size="18" font-weight="700">KBF</text>
    <text x="18" y="96" fill="#fff" font-family="Inter" font-size="11" letter-spacing="2" opacity=".9">4715 0997 2812 2024</text>
    <text x="18" y="113" fill="#fff" font-family="Inter" font-size="8" opacity=".7">VALID THRU 12/30</text>
    <rect x="130" y="84" width="50" height="14" rx="3" fill="#fff" opacity=".22"/>
  </g>
</svg>`;

/* Solutions — Evolis card printer + cards */
export const SOL_CARD_VISUAL_INNER = `
<svg viewBox="0 0 380 300" width="100%" style="max-width:420px;" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <defs>
    <linearGradient id="printerBody" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fff"/>
      <stop offset="100%" stop-color="#e9eef4"/>
    </linearGradient>
    <linearGradient id="printerAccent" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#0d253d"/>
      <stop offset="100%" stop-color="#1c3a5e"/>
    </linearGradient>
    <linearGradient id="cardNavy" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0d253d"/>
      <stop offset="100%" stop-color="#1c3a5e"/>
    </linearGradient>
    <filter id="psh" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="10" stdDeviation="14" flood-color="#003770" flood-opacity="0.18"/>
    </filter>
  </defs>

  <!-- card printer -->
  <g transform="translate(46, 28)" filter="url(#psh)">
    <rect width="196" height="126" rx="14" fill="url(#printerBody)" stroke="#cdd6e1"/>
    <rect x="18" y="14" width="160" height="4" rx="2" fill="#cdd6e1"/>
    <rect x="0" y="44" width="196" height="3" fill="#F39200"/>
    <rect x="18" y="58" width="56" height="34" rx="4" fill="url(#printerAccent)"/>
    <text x="26" y="74" fill="#F39200" font-family="Inter" font-size="8" font-weight="700">READY</text>
    <text x="26" y="86" fill="#9ba3ad" font-family="Inter" font-size="7">Printing…</text>
    <text x="178" y="36" fill="#0d253d" font-family="Inter" font-size="10" font-weight="700" text-anchor="end">evolis</text>
    <rect x="90" y="100" width="92" height="6" rx="2" fill="#0d253d"/>
    <rect x="-8" y="48" width="6" height="38" rx="2" fill="#cdd6e1"/>
    <rect x="198" y="48" width="6" height="38" rx="2" fill="#cdd6e1"/>
  </g>

  <!-- card 1 — navy (behind) -->
  <g transform="translate(150, 150) rotate(-7)" filter="url(#psh)">
    <rect width="164" height="100" rx="12" fill="url(#cardNavy)"/>
    <text x="18" y="26" fill="#F39200" font-family="Inter" font-size="8" font-weight="700" letter-spacing="1.4">EMPLOYEE ID</text>
    <rect x="18" y="34" width="38" height="48" rx="4" fill="#22405f"/>
    <circle cx="37" cy="52" r="10" fill="#3d5b7c"/>
    <path d="M21 80 q16 -18 32 0" fill="#3d5b7c"/>
    <text x="66" y="46" fill="#ffffff" font-family="Inter" font-size="13" font-weight="600">Saud M</text>
    <text x="66" y="60" fill="#9ba3ad" font-family="Inter" font-size="9">Kuwait British Factory</text>
    <rect x="66" y="68" width="22" height="15" rx="3" fill="#F39200"/>
    <text x="94" y="80" fill="#ffffff" font-family="Inter" font-size="8" letter-spacing="1.5" opacity="0.8">ID · 4715</text>
  </g>

  <!-- card 2 — white (front) -->
  <g transform="translate(192, 170) rotate(6)" filter="url(#psh)">
    <rect width="164" height="100" rx="12" fill="#ffffff" stroke="#e3e8ee"/>
    <rect width="8" height="100" rx="4" fill="#F39200"/>
    <text x="22" y="26" fill="#0d253d" font-family="Inter" font-size="8" font-weight="700" letter-spacing="1.4">ACCESS CARD</text>
    <rect x="22" y="34" width="38" height="48" rx="4" fill="#e6eaf0"/>
    <circle cx="41" cy="52" r="10" fill="#b9c4d2"/>
    <path d="M25 80 q16 -18 32 0" fill="#b9c4d2"/>
    <text x="70" y="46" fill="#0d253d" font-family="Inter" font-size="13" font-weight="600">Saud M</text>
    <text x="70" y="60" fill="#64748d" font-family="Inter" font-size="9">Engineering · KBF</text>
    <rect x="70" y="68" width="22" height="15" rx="3" fill="#F39200"/>
    <g transform="translate(146, 66)" fill="none" stroke="#0d253d" stroke-width="1.3" opacity="0.6">
      <path d="M0 2 a7 7 0 0 1 0 12"/>
      <path d="M4 -1 a11 11 0 0 1 0 18"/>
    </g>
  </g>
</svg>`;

/* Solutions — access & security devices */
export const SOL_ACCESS_VISUAL_INNER = `
<svg viewBox="0 0 380 280" width="100%" style="max-width:420px;" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <defs>
    <linearGradient id="bioBody" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#161b22"/>
      <stop offset="100%" stop-color="#0d1117"/>
    </linearGradient>
    <filter id="ash" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="10" stdDeviation="14" flood-color="#000" flood-opacity="0.4"/>
    </filter>
  </defs>

  <g transform="translate(40, 40)" filter="url(#ash)">
    <rect width="120" height="180" rx="14" fill="url(#bioBody)"/>
    <rect x="14" y="14" width="92" height="80" rx="6" fill="#0d253d"/>
    <ellipse cx="60" cy="50" rx="22" ry="26" fill="none" stroke="#F39200" stroke-width="1.6"/>
    <circle cx="52" cy="46" r="2" fill="#F39200"/>
    <circle cx="68" cy="46" r="2" fill="#F39200"/>
    <path d="M 52 60 q 8 6 16 0" stroke="#F39200" stroke-width="1.4" fill="none"/>
    <rect x="22" y="22" width="76" height="64" rx="3" fill="none" stroke="#F39200" stroke-width="0.8" stroke-dasharray="3 3" opacity="0.5"/>
    <g transform="translate(60, 130)" fill="none" stroke="#F39200" stroke-width="1.8" stroke-linecap="round">
      <path d="M -20 8 a 20 20 0 1 1 40 0"/>
      <path d="M -14 6 a 14 14 0 1 1 28 0 v 14"/>
      <path d="M -8 4 a 8 8 0 0 1 16 0 v 18"/>
      <path d="M -3 2 a 3 3 0 0 1 6 0 v 18"/>
    </g>
    <text x="60" y="172" fill="#9ba3ad" font-family="Inter" font-size="8" text-anchor="middle">ZKT · Bio</text>
  </g>

  <g transform="translate(180, 70)" filter="url(#ash)">
    <rect width="80" height="120" rx="10" fill="url(#bioBody)"/>
    <circle cx="40" cy="20" r="3" fill="#2a7a4a"/>
    <rect x="14" y="36" width="52" height="6" rx="3" fill="#f6f9fc" opacity="0.2"/>
    <rect x="14" y="48" width="40" height="6" rx="3" fill="#f6f9fc" opacity="0.1"/>
    <g transform="translate(40, 80)" fill="none" stroke="#F39200" stroke-width="1.4">
      <path d="M -10 0 a 10 10 0 0 1 20 0"/>
      <path d="M -6 0 a 6 6 0 0 1 12 0"/>
      <circle cx="0" cy="2" r="1.2" fill="#F39200"/>
    </g>
    <text x="40" y="110" fill="#9ba3ad" font-family="Inter" font-size="7" text-anchor="middle">RFID</text>
  </g>

  <g transform="translate(280, 50)" filter="url(#ash)">
    <ellipse cx="40" cy="40" rx="36" ry="20" fill="url(#bioBody)"/>
    <circle cx="40" cy="40" r="12" fill="#0d253d"/>
    <circle cx="40" cy="40" r="6" fill="#F39200" opacity="0.5"/>
    <circle cx="40" cy="40" r="3" fill="#F39200"/>
    <rect x="36" y="58" width="8" height="20" fill="#0d253d"/>
    <rect x="20" y="76" width="40" height="6" rx="2" fill="#0d253d"/>
    <circle cx="68" cy="32" r="2" fill="#ea2261"/>
  </g>

  <g transform="translate(220, 200)" filter="url(#ash)">
    <rect width="100" height="60" rx="10" fill="url(#bioBody)"/>
    <circle cx="30" cy="30" r="14" fill="none" stroke="#F39200" stroke-width="1.5"/>
    <rect x="24" y="26" width="12" height="10" rx="2" fill="#F39200"/>
    <path d="M 28 26 v -4 a 2 2 0 0 1 4 0 v 4" stroke="#F39200" stroke-width="1.5" fill="none"/>
    <rect x="56" y="20" width="34" height="6" rx="2" fill="#fff" opacity="0.2"/>
    <rect x="56" y="32" width="22" height="6" rx="2" fill="#fff" opacity="0.1"/>
    <text x="56" y="50" fill="#9ba3ad" font-family="Inter" font-size="7">Smart Lock</text>
  </g>
</svg>`;

/* Solutions — VTS dashboard (24 vehicles, "Live") */
export const SOL_VTS_DASHBOARD_INNER = `
<div style="background:#0d253d;border-radius:8px;padding:14px 16px;display:flex;justify-content:space-between;align-items:center;">
  <div style="display:flex;align-items:center;gap:8px;">
    <div style="width:8px;height:8px;border-radius:50%;background:#F39200;"></div>
    <span style="color:#fff;font-size:13px;font-weight:600;">KBF VTS · 24 vehicles</span>
  </div>
  <span style="color:#9ba3ad;font-size:11px;" class="tnum">Live</span>
</div>

<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:16px;">
  <div style="padding:12px;background:#f6f9fc;border-radius:8px;">
    <div style="font-size:10px;color:#64748d;text-transform:uppercase;letter-spacing:.08em;">Moving</div>
    <div style="font-size:22px;font-weight:600;color:#2a7a4a;" class="tnum">18</div>
  </div>
  <div style="padding:12px;background:#f6f9fc;border-radius:8px;">
    <div style="font-size:10px;color:#64748d;text-transform:uppercase;letter-spacing:.08em;">Idle</div>
    <div style="font-size:22px;font-weight:600;color:#F39200;" class="tnum">4</div>
  </div>
  <div style="padding:12px;background:#f6f9fc;border-radius:8px;">
    <div style="font-size:10px;color:#64748d;text-transform:uppercase;letter-spacing:.08em;">Stopped</div>
    <div style="font-size:22px;font-weight:600;color:#0d253d;" class="tnum">2</div>
  </div>
  <div style="padding:12px;background:#f6f9fc;border-radius:8px;">
    <div style="font-size:10px;color:#64748d;text-transform:uppercase;letter-spacing:.08em;">Alerts</div>
    <div style="font-size:22px;font-weight:600;color:#ea2261;" class="tnum">3</div>
  </div>
</div>

<div style="margin-top:16px;height:180px;border-radius:8px;background:linear-gradient(135deg,#eaf1f9 0%,#f6f9fc 100%);position:relative;overflow:hidden;">
  <svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%;">
    <path d="M 20 100 Q 100 60 200 90 T 380 80" stroke="#cdd6e1" stroke-width="3" fill="none"/>
    <path d="M 60 20 L 140 180" stroke="#cdd6e1" stroke-width="2" fill="none"/>
    <path d="M 220 20 L 280 180" stroke="#cdd6e1" stroke-width="2" fill="none"/>
    <path d="M 320 30 Q 200 140 80 160" stroke="#cdd6e1" stroke-width="2" fill="none" opacity=".6"/>
    <circle cx="100" cy="78" r="7" fill="#2a7a4a"/><circle cx="100" cy="78" r="3" fill="#fff"/>
    <circle cx="180" cy="110" r="7" fill="#F39200"/><circle cx="180" cy="110" r="3" fill="#fff"/>
    <circle cx="260" cy="60" r="7" fill="#2a7a4a"/><circle cx="260" cy="60" r="3" fill="#fff"/>
    <circle cx="320" cy="80" r="7" fill="#0d253d"/><circle cx="320" cy="80" r="3" fill="#fff"/>
    <circle cx="160" cy="160" r="7" fill="#ea2261"/><circle cx="160" cy="160" r="3" fill="#fff"/>
  </svg>
</div>`;

/* Solutions — kiosk illustration */
export const SOL_KIOSK_VISUAL_INNER = `
<svg viewBox="0 0 380 280" width="100%" style="max-width:380px;" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <defs>
    <linearGradient id="kioskBody" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fff"/>
      <stop offset="100%" stop-color="#e9eef4"/>
    </linearGradient>
    <filter id="ksh" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="12" stdDeviation="16" flood-color="#003770" flood-opacity="0.18"/>
    </filter>
  </defs>

  <g transform="translate(130, 30)" filter="url(#ksh)">
    <path d="M 0 0 L 120 0 L 130 200 L -10 200 Z" fill="url(#kioskBody)" stroke="#cdd6e1"/>
    <rect x="10" y="14" width="100" height="130" rx="6" fill="#0d253d"/>
    <rect x="10" y="14" width="100" height="22" rx="6" fill="#0d253d"/>
    <rect x="10" y="28" width="100" height="8" fill="#0d253d"/>
    <text x="60" y="28" fill="#F39200" font-family="Inter" font-size="8" font-weight="700" text-anchor="middle">SWISS · CHECK-IN</text>
    <rect x="20" y="50" width="80" height="22" rx="3" fill="#F39200"/>
    <text x="60" y="64" fill="#fff" font-family="Inter" font-size="9" font-weight="600" text-anchor="middle">Select language</text>
    <rect x="20" y="80" width="80" height="18" rx="3" fill="#f6f9fc"/>
    <text x="60" y="92" fill="#0d253d" font-family="Inter" font-size="8" text-anchor="middle">English</text>
    <rect x="20" y="104" width="80" height="18" rx="3" fill="#f6f9fc" opacity="0.4"/>
    <text x="60" y="116" fill="#fff" font-family="Inter" font-size="8" text-anchor="middle">العربية</text>
    <rect x="20" y="128" width="80" height="12" rx="3" fill="#f6f9fc" opacity="0.2"/>
    <rect x="30" y="160" width="60" height="3" rx="1.5" fill="#0d253d"/>
    <text x="60" y="178" fill="#64748d" font-family="Inter" font-size="7" text-anchor="middle">Insert card</text>
    <rect x="-20" y="200" width="160" height="8" rx="2" fill="#cdd6e1"/>
  </g>

  <g transform="translate(240, 110)" fill="#0d253d">
    <path d="M 0 0 c -8 -4 -8 -18 0 -22 c 6 -2 12 2 12 6 c 0 4 -4 4 -4 8 c 0 6 8 12 8 24 c 0 16 -16 16 -22 4 z" opacity="0.85"/>
    <circle cx="-6" cy="-4" r="6" fill="none" stroke="#F39200" stroke-width="1.8" opacity="0.7"/>
    <circle cx="-6" cy="-4" r="11" fill="none" stroke="#F39200" stroke-width="1.4" opacity="0.4"/>
  </g>
</svg>`;

/* Projects — featured deployment visual (inner of the navy gradient cell) */
export const PROJECTS_FEATURED_VISUAL_INNER = `
<div style="position:absolute;width:300px;height:300px;border-radius:50%;background:radial-gradient(circle,var(--primary) 0%,transparent 70%);opacity:.35;top:-60px;right:-60px;"></div>
<svg viewBox="0 0 320 240" width="100%" style="max-width:340px;position:relative;z-index:1;" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <defs>
    <filter id="pfsh" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="10" stdDeviation="14" flood-color="#000" flood-opacity="0.3"/>
    </filter>
  </defs>
  <g transform="translate(50, 60)" filter="url(#pfsh)">
    <rect width="220" height="150" rx="6" fill="#fff"/>
    <rect width="220" height="32" fill="#F39200"/>
    <text x="14" y="20" fill="#fff" font-family="Inter" font-size="10" font-weight="700" letter-spacing="1.2">MINISTRY · IDENTITY ISSUANCE</text>
    <g transform="translate(14, 46)">
      <rect width="60" height="38" rx="3" fill="#0d253d"/>
      <rect x="6" y="6" width="20" height="26" rx="2" fill="#F39200"/>
      <rect x="32" y="8" width="24" height="4" rx="1" fill="#fff" opacity="0.8"/>
      <rect x="32" y="16" width="20" height="3" rx="1" fill="#fff" opacity="0.4"/>
      <rect x="32" y="22" width="24" height="3" rx="1" fill="#fff" opacity="0.4"/>
      <rect x="32" y="28" width="16" height="3" rx="1" fill="#fff" opacity="0.4"/>
    </g>
    <g transform="translate(78, 46)">
      <rect width="60" height="38" rx="3" fill="#0d253d"/>
      <rect x="6" y="6" width="20" height="26" rx="2" fill="#F39200"/>
      <rect x="32" y="8" width="24" height="4" rx="1" fill="#fff" opacity="0.8"/>
      <rect x="32" y="16" width="20" height="3" rx="1" fill="#fff" opacity="0.4"/>
      <rect x="32" y="22" width="24" height="3" rx="1" fill="#fff" opacity="0.4"/>
      <rect x="32" y="28" width="16" height="3" rx="1" fill="#fff" opacity="0.4"/>
    </g>
    <g transform="translate(142, 46)">
      <rect width="60" height="38" rx="3" fill="#0d253d"/>
      <rect x="6" y="6" width="20" height="26" rx="2" fill="#F39200"/>
      <rect x="32" y="8" width="24" height="4" rx="1" fill="#fff" opacity="0.8"/>
      <rect x="32" y="16" width="20" height="3" rx="1" fill="#fff" opacity="0.4"/>
      <rect x="32" y="22" width="24" height="3" rx="1" fill="#fff" opacity="0.4"/>
      <rect x="32" y="28" width="16" height="3" rx="1" fill="#fff" opacity="0.4"/>
    </g>
    <g transform="translate(14, 100)">
      <rect width="192" height="38" rx="3" fill="#f6f9fc"/>
      <text x="8" y="14" fill="#64748d" font-family="Inter" font-size="7" font-weight="600">CARDS ISSUED · 12-MONTH</text>
      <polyline points="8,32 28,28 48,26 68,22 88,24 108,18 128,14 148,16 168,10 188,8" stroke="#F39200" stroke-width="1.8" fill="none"/>
      <circle cx="188" cy="8" r="2" fill="#F39200"/>
    </g>
  </g>
</svg>`;

/* Contact — gridded map placeholder (inner of the map container) */
export const CONTACT_MAP_INNER = `
<svg viewBox="0 0 1200 340" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%;">
  <defs>
    <pattern id="mapGrid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#cdd6e1" stroke-width="0.5" opacity="0.5"/>
    </pattern>
  </defs>
  <rect width="100%" height="100%" fill="url(#mapGrid)"/>
  <path d="M 0 180 Q 300 100 600 170 T 1200 150" stroke="#a8c3de" stroke-width="3" fill="none"/>
  <path d="M 400 0 L 500 340" stroke="#cdd6e1" stroke-width="2" fill="none"/>
  <path d="M 800 0 L 750 340" stroke="#cdd6e1" stroke-width="2" fill="none"/>
  <path d="M 200 0 L 220 340" stroke="#e3e8ee" stroke-width="2" fill="none"/>
  <path d="M 1000 0 L 1050 340" stroke="#e3e8ee" stroke-width="2" fill="none"/>
  <path d="M 0 80 L 1200 60" stroke="#e3e8ee" stroke-width="1.5" fill="none"/>
  <path d="M 0 260 L 1200 270" stroke="#e3e8ee" stroke-width="1.5" fill="none"/>
  <g transform="translate(600, 170)">
    <circle r="40" fill="#F39200" opacity="0.18"/>
    <circle r="22" fill="#F39200" opacity="0.4"/>
    <path d="M 0 -28 a 14 14 0 1 1 0 28 a 14 14 0 1 1 0 -28 z M 0 -2 v 36" fill="#F39200" stroke="#fff" stroke-width="2"/>
    <circle cx="0" cy="-14" r="5" fill="#fff"/>
  </g>
</svg>`;
