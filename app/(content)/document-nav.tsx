"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { contact } from "@/lib/portfolio";
import { DesktopIcon } from "../desktop/desktop-icon";

const sections = [
  { href: "/projects", label: "Projects", icon: "projects" },
  { href: "/blog", label: "Blog", icon: "blog" },
  { href: "/about", label: "About", icon: "experience" },
];

export default function DocumentNav() {
  const pathname = usePathname();
  return <nav className="document-nav" aria-label="Portfolio">
    <Link className="document-home" href="/"><span className="document-cup" aria-hidden="true" />Home</Link>
    <div className="document-rail">
      {sections.map(({ href, label, icon }) => <Link key={href} href={href} aria-current={pathname === href ? "page" : pathname.startsWith(`${href}/`) ? "true" : undefined}><DesktopIcon name={icon} />{label}</Link>)}
      <a className="document-github" href={contact.github}><DesktopIcon name="github" />GitHub</a>
    </div>
  </nav>;
}
