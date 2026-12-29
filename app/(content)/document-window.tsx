import type { ReactNode } from "react";
import Link from "next/link";

type PathPart = { name: string; href?: string };

export default function DocumentWindow({ path, status, children }: { path: PathPart[]; status: string; children: ReactNode }) {
  return <div className="document-window">
    <div className="document-titlebar">
      <nav className="document-path" aria-label="Breadcrumb"><ol>
        <li><Link href="/" aria-label="Home">~</Link></li>
        {path.map(({ name, href }) => <li key={name}>{href ? <Link href={href}>{name}</Link> : <span aria-current="page">{name}</span>}</li>)}
      </ol></nav>
      <Link className="document-owner" href="/about">Liem Luttrell</Link>
    </div>
    <div className="document-body">{children}</div>
    <div className="document-status"><span>epicliem.com</span><span>{status}</span></div>
  </div>;
}
