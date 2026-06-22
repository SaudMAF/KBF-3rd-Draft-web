"use client";

import Image from "next/image";
import { useState } from "react";

/** Per-printer photo gallery: one large image + clickable thumbnails. */
export function PrinterGallery({ photos, alt }: { photos: string[]; alt: string }) {
  const [active, setActive] = useState(0);
  const current = photos[Math.min(active, photos.length - 1)];
  return (
    <div className="printer-gallery">
      <div className="printer-gallery-main">
        <Image
          src={current}
          alt={alt}
          fill
          sizes="(max-width: 560px) 88vw, (max-width: 960px) 44vw, 30vw"
          style={{ objectFit: "contain" }}
        />
      </div>
      {photos.length > 1 && (
        <div className="printer-gallery-thumbs">
          {photos.map((src, i) => (
            <button
              key={src}
              type="button"
              className={`printer-thumb${i === active ? " active" : ""}`}
              onClick={() => setActive(i)}
              aria-label={`${alt} — photo ${i + 1}`}
            >
              <Image src={src} alt="" fill sizes="60px" style={{ objectFit: "contain" }} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
