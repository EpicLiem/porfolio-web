import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { palettes } from "../desktop/themes";
import "./content.css";

export default function ContentLayout({ children }: { children: ReactNode }) {
  return <div className="portfolio-document" style={Object.fromEntries(Object.entries(palettes[0].colors).map(([key, value]) => [`--${key}`, value])) as CSSProperties}>
    <a className="document-skip" href="#content">Skip to content</a>
    <header className="document-header"><Link href="/">Liem Luttrell</Link><nav aria-label="Portfolio"><Link href="/projects">Projects</Link><Link href="/about">About &amp; experience</Link><Link href="/">Portfolio desktop</Link></nav></header>
    <main id="content" tabIndex={-1}>{children}</main>
  </div>;
}
