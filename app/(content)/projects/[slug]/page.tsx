import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/portfolio";
import { pageMetadata, person } from "@/lib/seo";
import { site } from "@/lib/site";
import StructuredData from "../../../structured-data";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(project => ({ slug: project.id }));
}

function getProject(slug: string) {
  return projects.find(project => project.id === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props) {
  const project = getProject((await params).slug);
  return pageMetadata(`${project.name}: ${project.category}`, `${project.name} by Liem Luttrell. ${project.description[0]}`, `/projects/${project.id}`);
}

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  const path = `/projects/${project.id}`;
  return <>
    <StructuredData data={{ "@context": "https://schema.org", "@graph": [
      { "@type": "CreativeWork", "@id": `${site.url}${path}#project`, url: `${site.url}${path}`, name: project.name, description: project.description.join(" "), creator: person, mainEntityOfPage: `${site.url}${path}` },
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Projects", item: `${site.url}/projects` }, { "@type": "ListItem", position: 2, name: project.name, item: `${site.url}${path}` }] },
    ] }} />
    <nav className="document-breadcrumbs" aria-label="Breadcrumb"><ol><li><Link href="/projects">Projects</Link></li><li aria-current="page">{project.name}</li></ol></nav>
    <article><h1>{project.name}</h1><p className="document-meta">{project.category} · {project.date}</p>{project.description.map(text => <p key={text}>{text}</p>)}
      {project.links.length > 0 && <><h2>Project links</h2><ul className="document-links">{project.links.map(link => <li key={link.href}><a href={link.href}>{link.label}</a></li>)}</ul></>}
    </article>
    <p>Project work by <Link href="/about">Liem Luttrell</Link>.</p>
  </>;
}
