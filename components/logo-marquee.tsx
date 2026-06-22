import type { CSSProperties } from "react";
import { LogoCell } from "@/components/logos";

type Item = { logo: string; title: string };

/**
 * An auto-looping horizontal strip of logos. The set is rendered three times
 * so the translateX(-33.33%) loop is seamless. Pauses on hover, fades at the
 * edges, and honours prefers-reduced-motion (see .logo-marquee in globals.css).
 */
export function LogoMarquee({
  items,
  label,
  duration,
}: {
  items: Item[];
  label?: string;
  duration?: number;
}) {
  const style = duration
    ? ({ "--marquee-duration": `${duration}s` } as CSSProperties)
    : undefined;

  return (
    <div className="logo-marquee reveal" aria-label={label} style={style}>
      <div className="logo-marquee-track">
        {Array.from({ length: 3 }).flatMap((_, copy) =>
          items.map((p) => (
            <div
              className="logo-marquee-item"
              key={`${copy}-${p.logo}`}
              aria-hidden={copy > 0}
            >
              <LogoCell logo={p.logo} title={p.title} />
            </div>
          ))
        )}
      </div>
    </div>
  );
}
