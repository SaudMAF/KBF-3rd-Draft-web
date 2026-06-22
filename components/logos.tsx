/* ============================================================
   KBF Website — Logo library
   Stylized monogram badges for clients & partners. NOT exact
   reproductions of real logos — brand-color & initial-based
   placeholder marks. Ported verbatim from the prototype's logos.js.
   ============================================================ */

import Image from "next/image";

const W = 200;
const H = 80;

export const LOGOS: Record<string, string> = {
  /* =================== GOVERNMENT =================== */
  mod: `
    <svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(14, 14)">
        <rect width="52" height="52" rx="8" fill="#0d4d3d"/>
        <g transform="translate(26, 26)" fill="none" stroke="#c8a951" stroke-width="1.6" stroke-linecap="round">
          <path d="M 0 -14 L 4 -4 L 14 -4 L 6 3 L 9 13 L 0 7 L -9 13 L -6 3 L -14 -4 L -4 -4 Z" fill="#c8a951" stroke="none"/>
        </g>
      </g>
      <g transform="translate(80, 20)">
        <text x="0" y="14" font-family="Inter" font-size="11" font-weight="700" fill="#0d4d3d" letter-spacing="0.3">MINISTRY OF</text>
        <text x="0" y="30" font-family="Inter" font-size="14" font-weight="700" fill="#0d253d" letter-spacing="-0.2">DEFENSE</text>
        <text x="0" y="48" font-family="Inter" font-size="9" font-weight="500" fill="#64748d">State of Kuwait</text>
      </g>
    </svg>`,

  "crown-prince": `
    <svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(14, 14)">
        <rect width="52" height="52" rx="8" fill="#1a1a1a"/>
        <g transform="translate(26, 28)" fill="#c8a951">
          <path d="M -14 -4 L -10 -10 L -7 -4 L -4 -10 L 0 -6 L 4 -10 L 7 -4 L 10 -10 L 14 -4 L 14 6 L -14 6 Z"/>
          <rect x="-14" y="8" width="28" height="3" rx="1"/>
          <circle cx="-10" cy="-10" r="1.6"/>
          <circle cx="0" cy="-6" r="1.6"/>
          <circle cx="10" cy="-10" r="1.6"/>
        </g>
      </g>
      <g transform="translate(80, 22)">
        <text x="0" y="14" font-family="Inter" font-size="13" font-weight="700" fill="#1a1a1a" letter-spacing="-0.2">Crown Prince</text>
        <text x="0" y="30" font-family="Inter" font-size="13" font-weight="700" fill="#c8a951" letter-spacing="-0.2">Diwan</text>
        <text x="0" y="46" font-family="Inter" font-size="9" font-weight="500" fill="#64748d">State of Kuwait</text>
      </g>
    </svg>`,

  municipality: `
    <svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(14, 14)">
        <rect width="52" height="52" rx="8" fill="#0e6b3e"/>
        <g transform="translate(26, 26)" fill="#ffffff">
          <ellipse cx="-8" cy="-2" rx="4" ry="2.5"/>
          <rect x="-9" y="0" width="2" height="14"/>
          <ellipse cx="-8" cy="14" rx="3" ry="1.5"/>
          <ellipse cx="2" cy="-6" rx="5" ry="3"/>
          <rect x="1" y="-4" width="2" height="18"/>
          <ellipse cx="2" cy="14" rx="3.5" ry="1.5"/>
          <rect x="11" y="-4" width="2" height="18"/>
          <ellipse cx="12" cy="14" rx="2.5" ry="1.5"/>
        </g>
      </g>
      <g transform="translate(80, 24)">
        <text x="0" y="14" font-family="Inter" font-size="13" font-weight="700" fill="#0e6b3e" letter-spacing="-0.2">Kuwait</text>
        <text x="0" y="30" font-family="Inter" font-size="13" font-weight="700" fill="#0d253d" letter-spacing="-0.2">Municipality</text>
        <text x="0" y="46" font-family="Inter" font-size="9" font-weight="500" fill="#64748d">بلدية الكويت</text>
      </g>
    </svg>`,

  "national-guard": `
    <svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(14, 14)">
        <rect width="52" height="52" rx="8" fill="#0d253d"/>
        <g transform="translate(26, 28)" fill="none" stroke="#c8102e" stroke-width="2" stroke-linejoin="round">
          <path d="M 0 -14 L 12 -10 L 12 4 Q 12 12 0 16 Q -12 12 -12 4 L -12 -10 Z" fill="#c8102e" stroke="none"/>
          <g stroke="#fff" stroke-width="1.5" fill="none">
            <path d="M -5 -2 L 0 4 L 6 -4"/>
          </g>
        </g>
      </g>
      <g transform="translate(80, 22)">
        <text x="0" y="14" font-family="Inter" font-size="13" font-weight="700" fill="#0d253d" letter-spacing="-0.2">Kuwait</text>
        <text x="0" y="30" font-family="Inter" font-size="13" font-weight="700" fill="#c8102e" letter-spacing="-0.2">National Guard</text>
        <text x="0" y="46" font-family="Inter" font-size="9" font-weight="500" fill="#64748d">الحرس الوطني</text>
      </g>
    </svg>`,

  mew: `
    <svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(14, 14)">
        <rect width="52" height="52" rx="8" fill="#1c3a8a"/>
        <g transform="translate(26, 26)">
          <path d="M -2 -14 L -10 2 L -3 2 L -5 14 L 4 -2 L -2 -2 L 0 -14 Z" fill="#ffd400"/>
          <path d="M 10 -2 q -4 4 -4 8 a 4 4 0 0 0 8 0 q 0 -4 -4 -8 z" fill="#ffffff" opacity="0.85"/>
        </g>
      </g>
      <g transform="translate(80, 22)">
        <text x="0" y="14" font-family="Inter" font-size="11" font-weight="700" fill="#1c3a8a" letter-spacing="0.3">MINISTRY OF</text>
        <text x="0" y="30" font-family="Inter" font-size="13" font-weight="700" fill="#0d253d" letter-spacing="-0.2">Electricity &amp; Water</text>
        <text x="0" y="46" font-family="Inter" font-size="9" font-weight="500" fill="#64748d">MEW · Kuwait</text>
      </g>
    </svg>`,

  sab: `
    <svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(14, 14)">
        <rect width="52" height="52" rx="8" fill="#0d253d"/>
        <g transform="translate(26, 26)" fill="none" stroke="#c8a951" stroke-width="1.6" stroke-linecap="round">
          <line x1="0" y1="-14" x2="0" y2="14"/>
          <line x1="-12" y1="-10" x2="12" y2="-10"/>
          <path d="M -12 -10 L -16 0 L -8 0 Z" fill="#c8a951"/>
          <path d="M 12 -10 L 8 0 L 16 0 Z" fill="#c8a951"/>
          <line x1="-6" y1="14" x2="6" y2="14"/>
        </g>
      </g>
      <g transform="translate(80, 22)">
        <text x="0" y="14" font-family="Inter" font-size="13" font-weight="700" fill="#0d253d" letter-spacing="-0.2">State Audit</text>
        <text x="0" y="30" font-family="Inter" font-size="13" font-weight="700" fill="#c8a951" letter-spacing="-0.2">Bureau</text>
        <text x="0" y="46" font-family="Inter" font-size="9" font-weight="500" fill="#64748d">ديوان المحاسبة</text>
      </g>
    </svg>`,

  moj: `
    <svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(14, 14)">
        <rect width="52" height="52" rx="8" fill="#0d4d3d"/>
        <g transform="translate(26, 26)" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round">
          <line x1="-12" y1="6" x2="6" y2="-12"/>
          <rect x="2" y="-14" width="10" height="6" rx="1" transform="rotate(-45 7 -11)" fill="#fff"/>
          <line x1="-14" y1="8" x2="-6" y2="8" stroke-width="3"/>
        </g>
      </g>
      <g transform="translate(80, 22)">
        <text x="0" y="14" font-family="Inter" font-size="11" font-weight="700" fill="#0d4d3d" letter-spacing="0.3">MINISTRY OF</text>
        <text x="0" y="30" font-family="Inter" font-size="14" font-weight="700" fill="#0d253d" letter-spacing="-0.2">JUSTICE</text>
        <text x="0" y="46" font-family="Inter" font-size="9" font-weight="500" fill="#64748d">وزارة العدل</text>
      </g>
    </svg>`,

  /* =================== ENERGY =================== */
  koc: `
    <svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(14, 18)">
        <ellipse cx="26" cy="22" rx="26" ry="20" fill="#c8102e"/>
        <text x="26" y="29" font-family="Inter" font-size="18" font-weight="800" fill="#fff" text-anchor="middle" letter-spacing="-0.5">KOC</text>
      </g>
      <g transform="translate(80, 24)">
        <text x="0" y="14" font-family="Inter" font-size="13" font-weight="700" fill="#0d253d" letter-spacing="-0.2">Kuwait Oil</text>
        <text x="0" y="30" font-family="Inter" font-size="13" font-weight="700" fill="#c8102e" letter-spacing="-0.2">Company</text>
        <text x="0" y="46" font-family="Inter" font-size="9" font-weight="500" fill="#64748d">شركة نفط الكويت</text>
      </g>
    </svg>`,

  equate: `
    <svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(14, 18)">
        <rect width="52" height="44" rx="6" fill="#006e9f"/>
        <g transform="translate(26, 22)" fill="#ffffff">
          <circle cx="-10" cy="0" r="3.5"/>
          <circle cx="0" cy="-8" r="3.5"/>
          <circle cx="10" cy="0" r="3.5"/>
          <circle cx="0" cy="8" r="3.5"/>
          <line x1="-10" y1="0" x2="0" y2="-8" stroke="#fff" stroke-width="1.5"/>
          <line x1="0" y1="-8" x2="10" y2="0" stroke="#fff" stroke-width="1.5"/>
          <line x1="10" y1="0" x2="0" y2="8" stroke="#fff" stroke-width="1.5"/>
          <line x1="0" y1="8" x2="-10" y2="0" stroke="#fff" stroke-width="1.5"/>
        </g>
      </g>
      <g transform="translate(80, 30)">
        <text x="0" y="14" font-family="Inter" font-size="20" font-weight="600" fill="#006e9f" letter-spacing="-0.4">equate</text>
        <text x="0" y="32" font-family="Inter" font-size="9" font-weight="500" fill="#64748d">Petrochemical Co.</text>
      </g>
    </svg>`,

  kotc: `
    <svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(14, 14)">
        <rect width="52" height="52" rx="8" fill="#0a3d62"/>
        <g transform="translate(26, 30)" fill="#ffffff">
          <circle cx="0" cy="-8" r="2.5" fill="none" stroke="#fff" stroke-width="1.6"/>
          <line x1="0" y1="-5" x2="0" y2="10" stroke="#fff" stroke-width="1.6"/>
          <line x1="-5" y1="-2" x2="5" y2="-2" stroke="#fff" stroke-width="1.6"/>
          <path d="M -8 6 q 8 8 16 0" stroke="#F39200" stroke-width="1.8" fill="none" stroke-linecap="round"/>
        </g>
      </g>
      <g transform="translate(80, 22)">
        <text x="0" y="14" font-family="Inter" font-size="13" font-weight="700" fill="#0a3d62" letter-spacing="-0.2">Kuwait Oil</text>
        <text x="0" y="30" font-family="Inter" font-size="13" font-weight="700" fill="#F39200" letter-spacing="-0.2">Tanker Co.</text>
        <text x="0" y="46" font-family="Inter" font-size="9" font-weight="500" fill="#64748d">KOTC</text>
      </g>
    </svg>`,

  babtain: `
    <svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(14, 18)">
        <rect width="52" height="44" rx="6" fill="#1a1a1a"/>
        <text x="26" y="30" font-family="Inter" font-size="17" font-weight="800" fill="#c8a951" text-anchor="middle" letter-spacing="-0.5">AB</text>
      </g>
      <g transform="translate(80, 24)">
        <text x="0" y="14" font-family="Inter" font-size="13" font-weight="700" fill="#1a1a1a" letter-spacing="-0.2">AL-BABTAIN</text>
        <text x="0" y="30" font-family="Inter" font-size="13" font-weight="500" fill="#c8a951" letter-spacing="0.6">GROUP</text>
        <text x="0" y="46" font-family="Inter" font-size="9" font-weight="500" fill="#64748d">مجموعة البابطين</text>
      </g>
    </svg>`,

  /* =================== FINANCE =================== */
  altijari: `
    <svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(14, 18)">
        <rect width="52" height="44" rx="6" fill="#006938"/>
        <g transform="translate(26, 22)" fill="#7bc043">
          <circle cx="0" cy="0" r="3"/>
          <path d="M 0 0 L 0 -14 M 0 0 L 12 -8 M 0 0 L 14 0 M 0 0 L 12 8 M 0 0 L 0 14 M 0 0 L -12 8 M 0 0 L -14 0 M 0 0 L -12 -8" stroke="#7bc043" stroke-width="1.8" stroke-linecap="round"/>
        </g>
      </g>
      <g transform="translate(80, 26)">
        <text x="0" y="14" font-family="Inter" font-size="15" font-weight="700" fill="#006938" letter-spacing="-0.3">Al-Tijari</text>
        <text x="0" y="32" font-family="Inter" font-size="9" font-weight="500" fill="#64748d">Commercial Bank of Kuwait</text>
      </g>
    </svg>`,

  /* =================== PRIVATE =================== */
  tamdeen: `
    <svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(14, 14)">
        <polygon points="26,4 46,16 46,40 26,52 6,40 6,16" fill="#14998a"/>
        <text x="26" y="32" font-family="Inter" font-size="14" font-weight="800" fill="#ffffff" text-anchor="middle" letter-spacing="-0.4">T</text>
      </g>
      <g transform="translate(80, 24)">
        <text x="0" y="14" font-family="Inter" font-size="15" font-weight="700" fill="#14998a" letter-spacing="-0.3">Tamdeen</text>
        <text x="0" y="30" font-family="Inter" font-size="11" font-weight="500" fill="#0d253d" letter-spacing="-0.1">Group</text>
        <text x="0" y="46" font-family="Inter" font-size="9" font-weight="500" fill="#64748d">مجموعة تمدين</text>
      </g>
    </svg>`,

  automak: `
    <svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(14, 18)">
        <rect width="52" height="44" rx="6" fill="#f37021"/>
        <g transform="translate(26, 22)" fill="#ffffff">
          <rect x="-14" y="-2" width="28" height="8" rx="3"/>
          <path d="M -12 -2 L -8 -8 L 8 -8 L 12 -2 Z" fill="#ffffff"/>
          <circle cx="-8" cy="8" r="3" fill="#1a1a1a"/>
          <circle cx="8" cy="8" r="3" fill="#1a1a1a"/>
        </g>
      </g>
      <g transform="translate(80, 26)">
        <text x="0" y="16" font-family="Inter" font-size="18" font-weight="800" fill="#f37021" letter-spacing="-0.5">AUTOMAK</text>
        <text x="0" y="34" font-family="Inter" font-size="9" font-weight="500" fill="#64748d">Automotive Company</text>
      </g>
    </svg>`,

  hertz: `
    <svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(14, 18)">
        <rect width="52" height="44" rx="6" fill="#ffd400"/>
        <text x="26" y="30" font-family="Inter" font-style="italic" font-size="20" font-weight="800" fill="#1a1a1a" text-anchor="middle" letter-spacing="-0.4">Hz</text>
      </g>
      <g transform="translate(80, 26)">
        <text x="0" y="16" font-family="Inter" font-style="italic" font-size="20" font-weight="800" fill="#1a1a1a" letter-spacing="-0.4">Hertz</text>
        <text x="0" y="34" font-family="Inter" font-size="9" font-weight="500" fill="#64748d">Kuwait · Car Rental</text>
      </g>
    </svg>`,

  alessa: `
    <svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(14, 14)">
        <rect width="52" height="52" rx="8" fill="#0072bc"/>
        <g transform="translate(26, 26)" fill="#ffffff">
          <rect x="-3" y="-12" width="6" height="24" rx="1"/>
          <rect x="-12" y="-3" width="24" height="6" rx="1"/>
        </g>
      </g>
      <g transform="translate(80, 22)">
        <text x="0" y="14" font-family="Inter" font-size="13" font-weight="700" fill="#0072bc" letter-spacing="-0.2">Al-Essa</text>
        <text x="0" y="30" font-family="Inter" font-size="13" font-weight="700" fill="#0d253d" letter-spacing="-0.2">Medical</text>
        <text x="0" y="46" font-family="Inter" font-size="9" font-weight="500" fill="#64748d">العيسى الطبية</text>
      </g>
    </svg>`,

  /* =================== TELECOM / RETAIL (placeholders) =================== */
  zain: `
    <svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(14, 18)">
        <rect width="52" height="44" rx="10" fill="#5fb336"/>
        <text x="26" y="30" font-family="Inter" font-size="18" font-weight="800" fill="#ffffff" text-anchor="middle">Z</text>
      </g>
      <g transform="translate(80, 30)">
        <text x="0" y="14" font-family="Inter" font-size="22" font-weight="700" fill="#5fb336" letter-spacing="-0.5">zain</text>
        <text x="0" y="32" font-family="Inter" font-size="9" font-weight="500" fill="#64748d">Telecom</text>
      </g>
    </svg>`,

  ooredoo: `
    <svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(14, 18)">
        <rect width="52" height="44" rx="10" fill="#ed1c24"/>
        <text x="26" y="30" font-family="Inter" font-size="18" font-weight="800" fill="#ffffff" text-anchor="middle">O</text>
      </g>
      <g transform="translate(80, 30)">
        <text x="0" y="14" font-family="Inter" font-size="20" font-weight="700" fill="#ed1c24" letter-spacing="-0.5">ooredoo</text>
        <text x="0" y="32" font-family="Inter" font-size="9" font-weight="500" fill="#64748d">Telecom</text>
      </g>
    </svg>`,

  ikea: `
    <svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(14, 18)">
        <rect width="58" height="44" rx="8" fill="#0058a3"/>
        <text x="29" y="31" font-family="Inter" font-size="16" font-weight="800" fill="#ffd83d" text-anchor="middle" letter-spacing="-0.2">IKEA</text>
      </g>
      <g transform="translate(84, 34)">
        <text x="0" y="14" font-family="Inter" font-size="12" font-weight="600" fill="#64748d">Retail</text>
      </g>
    </svg>`,

  oxygengym: `
    <svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(14, 14)">
        <rect width="52" height="52" rx="10" fill="#0d253d"/>
        <text x="26" y="33" font-family="Inter" font-size="15" font-weight="800" fill="#e30613" text-anchor="middle">O2</text>
      </g>
      <g transform="translate(80, 26)">
        <text x="0" y="14" font-family="Inter" font-size="15" font-weight="700" fill="#0d253d" letter-spacing="-0.3">Oxygen</text>
        <text x="0" y="30" font-family="Inter" font-size="11" font-weight="600" fill="#e30613" letter-spacing="1.5">GYM</text>
      </g>
    </svg>`,

  /* =================== PARTNERS =================== */
  evolis: `
    <svg viewBox="0 0 ${W} 60" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(20, 30)">
        <text x="0" y="6" font-family="Inter" font-size="26" font-weight="700" fill="#1a1a1a" letter-spacing="-1">e</text>
        <text x="20" y="6" font-family="Inter" font-size="26" font-weight="700" fill="#e30613" letter-spacing="-1">v</text>
        <text x="38" y="6" font-family="Inter" font-size="26" font-weight="700" fill="#1a1a1a" letter-spacing="-1">olis</text>
        <text x="22" y="22" font-family="Inter" font-size="7" font-weight="500" fill="#64748d" letter-spacing="0.4">IDENTIFY WHAT MATTERS</text>
      </g>
    </svg>`,

  zkteco: `
    <svg viewBox="0 0 ${W} 60" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(20, 36)">
        <text x="0" y="0" font-family="Inter" font-size="26" font-weight="800" fill="#1862b3" letter-spacing="-1">ZK</text>
        <text x="36" y="0" font-family="Inter" font-size="22" font-weight="500" fill="#1a1a1a" letter-spacing="-0.6">Teco</text>
        <line x1="0" y1="6" x2="100" y2="6" stroke="#1862b3" stroke-width="1"/>
        <text x="0" y="18" font-family="Inter" font-size="7" font-weight="500" fill="#64748d" letter-spacing="0.4">SECURITY · BIOMETRICS</text>
      </g>
    </svg>`,

  teltonika: `
    <svg viewBox="0 0 ${W} 60" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(16, 38)">
        <circle cx="0" cy="-3" r="6" fill="#003e87"/>
        <circle cx="0" cy="-3" r="3" fill="#ffffff"/>
        <text x="14" y="2" font-family="Inter" font-size="20" font-weight="700" fill="#003e87" letter-spacing="-0.4">Teltonika</text>
        <text x="14" y="16" font-family="Inter" font-size="7" font-weight="500" fill="#64748d" letter-spacing="0.4">GPS · TELEMATICS</text>
      </g>
    </svg>`,

  ruptela: `
    <svg viewBox="0 0 ${W} 60" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(20, 36)">
        <path d="M 0 -10 L 8 -10 L 14 0 L 8 10 L 0 10 Z" fill="#e63946"/>
        <text x="22" y="2" font-family="Inter" font-size="20" font-weight="700" fill="#1a1a1a" letter-spacing="-0.4">Ruptela</text>
        <text x="22" y="16" font-family="Inter" font-size="7" font-weight="500" fill="#64748d" letter-spacing="0.4">FLEET TELEMATICS</text>
      </g>
    </svg>`,

  panashi: `
    <svg viewBox="0 0 ${W} 60" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(20, 26)">
        <rect width="6" height="6" rx="1" fill="#e63946"/>
        <rect x="8" width="6" height="6" rx="1" fill="#f37021"/>
        <rect width="6" height="6" y="8" rx="1" fill="#1862b3"/>
        <rect x="8" y="8" width="6" height="6" rx="1" fill="#14998a"/>
      </g>
      <g transform="translate(50, 38)">
        <text x="0" y="0" font-family="Inter" font-size="20" font-weight="700" fill="#1a1a1a" letter-spacing="-0.4">Panashi</text>
        <text x="0" y="14" font-family="Inter" font-size="7" font-weight="500" fill="#64748d" letter-spacing="0.4">TECHNOLOGY SOLUTIONS</text>
      </g>
    </svg>`,
};

/**
 * Official logo files. Register a real logo here once its file is added to
 * `public/assets/logos/` and it will be used in place of the monogram badge.
 * Key = logo id (same as the monogram keys above); value = path under /public.
 *
 * Example once you've dropped in the files:
 *   evolis: "/assets/logos/evolis.svg",
 *   koc:    "/assets/logos/koc.png",
 */
export const LOGO_FILES: Record<string, string> = {
  // Partners
  evolis: "/assets/logos/evolis.webp",
  zkteco: "/assets/logos/zkteco.png",
  teltonika: "/assets/logos/teltonika.webp",
  ruptela: "/assets/logos/ruptela.png",
  panashi: "/assets/logos/panashi.jpg",
  // Clients / projects
  mod: "/assets/projects/mod.png",
  "crown-prince": "/assets/projects/crown-prince.png",
  municipality: "/assets/projects/municipality.jpg",
  "national-guard": "/assets/projects/national-guard.jpg",
  mew: "/assets/projects/mew.png",
  sab: "/assets/projects/sab.jpg",
  moj: "/assets/projects/moj.png",
  koc: "/assets/projects/KOC.webp",
  equate: "/assets/projects/equate.png",
  kotc: "/assets/projects/kotc.png",
  babtain: "/assets/projects/babtain.png",
  altijari: "/assets/projects/altijari.png",
  tamdeen: "/assets/projects/tamdeen.png",
  automak: "/assets/projects/automak.avif",
  hertz: "/assets/projects/hertz.png",
  alessa: "/assets/projects/alessa.png",
  moh: "/assets/projects/moh.png",
  zain: "/assets/projects/zain.png",
  ooredoo: "/assets/projects/ooredoo.png",
  ikea: "/assets/projects/ikea.jpg",
  oxygengym: "/assets/projects/oxygengym.png",
};

export function LogoCell({ logo, title }: { logo: string; title: string }) {
  // Prefer an official logo file when one has been registered.
  const file = LOGO_FILES[logo];
  if (file) {
    return (
      <div className="logo-cell logo-cell--branded" data-logo={logo} title={title}>
        <span className="logo-cell-img">
          <Image src={file} alt={title} fill sizes="220px" style={{ objectFit: "contain" }} />
        </span>
      </div>
    );
  }

  // Fallback: stylised monogram badge.
  const svg = LOGOS[logo];
  if (!svg) {
    return <div className="logo-cell" title={title} />;
  }
  return (
    <div
      className="logo-cell logo-cell--branded"
      title={title}
      dangerouslySetInnerHTML={{ __html: svg.trim() }}
    />
  );
}
