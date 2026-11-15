import { about, career, contact, education } from "@/lib/portfolio";
import { pageMetadata, person } from "@/lib/seo";
import { site } from "@/lib/site";
import StructuredData from "../../structured-data";

export const metadata = pageMetadata("About & experience", "About Liem Luttrell (EpicLiem), a Boston University engineering student and software engineer. Work at Honeycake, Micropantry, HUMAN Security, and Good-Loop.", "/about");

export default function AboutPage() {
  return <>
    <StructuredData data={{ "@context": "https://schema.org", "@type": "ProfilePage", "@id": `${site.url}/about#webpage`, url: `${site.url}/about`, name: "About Liem Luttrell", mainEntity: person, isPartOf: { "@id": `${site.url}/#website` } }} />
    <h1>About Liem Luttrell</h1><p>{about}</p>
    <h2>Education</h2><p>{education.school}, {education.college}<br />{education.major} · {education.graduation}</p>
    <section className="document-experience" aria-labelledby="experience"><h2 id="experience">Experience</h2>{career.map(job => <article key={job.name}><h3>{job.name}</h3><p>{job.role}</p><p className="document-meta">{job.period}{job.location && ` · ${job.location}`}</p><ul>{job.lines.map(line => <li key={line}>{line}</li>)}</ul></article>)}</section>
    <section aria-labelledby="contact"><h2 id="contact">Contact</h2><ul className="document-links"><li><a href={`mailto:${contact.email}`}>{contact.email}</a></li><li><a href={contact.github}>GitHub</a></li><li><a href={contact.linkedin}>LinkedIn</a></li><li><a href={contact.devpost}>Devpost</a></li></ul></section>
  </>;
}
