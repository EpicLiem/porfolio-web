import type { CSSProperties, ReactNode } from "react";
import { palettes } from "../desktop/themes";
import DocumentNav from "./document-nav";
import "./content.css";

export default function ContentLayout({ children }: { children: ReactNode }) {
  return <div className="portfolio-document" style={Object.fromEntries(Object.entries(palettes[0].colors).map(([key, value]) => [`--${key}`, value])) as CSSProperties}>
    <a className="document-skip" href="#content">Skip to content</a>
    <header className="document-header"><div className="document-masthead" aria-hidden="true"><span>LIEM / POCKET</span><i /></div><DocumentNav /></header>
    <main id="content" tabIndex={-1}>{children}</main>
    <div className="document-horizon" aria-hidden="true" />
  </div>;
}
