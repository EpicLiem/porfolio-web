import PostList from "./(content)/blog/post-list";
import ArchStartup from "./arch-startup";
import Link from "next/link";
import Desktop from "./desktop/desktop";
import type { Metadata } from "next";
import { site } from "@/lib/site";
import { person } from "@/lib/seo";
import StructuredData from "./structured-data";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": `${site.url}/#website`, url: site.url, name: "Liem Luttrell", alternateName: "EpicLiem", description: site.description, author: { "@id": person["@id"] } },
    person,
  ],
};

export default function Home() {
  return <><StructuredData data={structuredData} /><noscript><p className="portfolio-fallback">Read <Link href="/about">about Liem Luttrell</Link>, his <Link href="/blog">blog</Link>, and his <Link href="/projects">software and engineering projects</Link> without JavaScript.</p></noscript><ArchStartup><Desktop blog={<PostList />} /></ArchStartup></>;
}
