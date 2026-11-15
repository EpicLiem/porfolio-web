import type { Metadata } from "next";
import { about, contact, education } from "./portfolio";
import { site } from "./site";

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const fullTitle = `${title} | Liem Luttrell`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website", locale: "en_US", siteName: "Liem Luttrell",
      title: fullTitle, description, url: path,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Liem Luttrell, software and engineering" }],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [{ url: "/opengraph-image", alt: "Liem Luttrell, software and engineering" }] },
  };
}

export const person = {
  "@type": "Person",
  "@id": `${site.url}/#person`,
  name: "Liem Luttrell",
  alternateName: "EpicLiem",
  url: site.url,
  description: about,
  affiliation: { "@type": "CollegeOrUniversity", name: education.school },
  sameAs: [contact.github, contact.linkedin, contact.devpost],
};
