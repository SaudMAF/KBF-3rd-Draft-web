"use client";

/**
 * App Router template — re-mounts on every navigation, so the mount
 * animation below runs as a smooth page transition between routes.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-transition">{children}</div>;
}
