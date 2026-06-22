# Kuwait British Factory — Website (Next.js)

A pixel-faithful rebuild of the approved KBF design prototype, implemented in
**Next.js (App Router) + TypeScript + Tailwind CSS**. Five pages, fully
bilingual (English / Arabic with full RTL mirroring), with animated stat
counters, reveal-on-scroll, and an orange/indigo theme switch.

## Pages

- `/` — Home: hero with animated stats, 4-solution grid, VTS dashboard mockup,
  card-issuance feature, partner & client logo rows, CTA band
- `/about` — Vision / mission / experience cards + 1997→2023 timeline
- `/solutions` — Full detail for Card, Access, VTS, and Kiosk lines
- `/projects` — Featured deployment + clients grouped by sector
- `/contact` — Info card, form with success state, illustrated map

## How the design system is preserved

The KBF design tokens and component CSS are ported verbatim into
[app/globals.css](app/globals.css) so the visual output matches the prototype
exactly. Tailwind is configured in [tailwind.config.ts](tailwind.config.ts) with
the same colour tokens mirrored for utility use.

Behaviour from the prototype's `app.js` (language toggle + RTL, theme swap,
reveal-on-scroll, animated counters) lives in
[components/site-context.tsx](components/site-context.tsx). Translations are in
[lib/i18n.ts](lib/i18n.ts).

## Running it

1. Install dependencies: `npm install`
2. Start the dev server: `npm run dev`
3. Open `http://localhost:3000`

To create a production build: `npm run build` then `npm start`.

## Notes

- The brand logo lives at `public/assets/kbf-logo.png`.
- Client/partner logos are stylised monogram placeholders (in
  [components/logos.tsx](components/logos.tsx)) — swap for real brand artwork
  before going to production.
- The orange/indigo "Tweaks" panel is hidden by default; it only appears when
  the page is embedded in the design host (faithful to the prototype).
