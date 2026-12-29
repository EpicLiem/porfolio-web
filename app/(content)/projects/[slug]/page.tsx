import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/portfolio";
import { flowcastMedia, notebrewMedia } from "@/lib/project-media";
import { pageMetadata, person } from "@/lib/seo";
import { site } from "@/lib/site";
import StructuredData from "../../../structured-data";
import DocumentWindow from "../../document-window";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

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
  const index = projects.indexOf(project);
  const next = projects[index + 1];
  const [lead, ...details] = project.description;
  return <DocumentWindow path={[{ name: "projects", href: "/projects" }, { name: project.id }]} status={`${index + 1}/${projects.length}`}>
    <StructuredData data={{ "@context": "https://schema.org", "@graph": [
      { "@type": "CreativeWork", "@id": `${site.url}${path}#project`, url: `${site.url}${path}`, name: project.name, description: project.description.join(" "), creator: person, mainEntityOfPage: `${site.url}${path}` },
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Projects", item: `${site.url}/projects` }, { "@type": "ListItem", position: 2, name: project.name, item: `${site.url}${path}` }] },
    ] }} />
    <article className={`document-project document-project-${project.id}`}>
      <header className="document-project-header"><div><h1>{project.name}</h1><p className="document-meta">{project.category} · {project.date}</p></div>
        <div><p className="document-lead">{lead}</p>
          {project.links.length > 0 && <ul className="document-actions" aria-label="Project links">{project.links.map(link => <li key={link.href}><a href={link.href}>{link.label}</a></li>)}</ul>}
        </div>
      </header>
      {project.id === "flowcast" && <figure><a href={flowcastMedia.campus.src} aria-label="Open full-size Flowcast campus image"><Image {...flowcastMedia.campus} alt={flowcastMedia.campus.alt} sizes="(max-width: 639px) 88vw, 960px" loading="eager" /></a><figcaption>{project.summary}</figcaption></figure>}
      {project.id === "notebrew" && <figure className="document-phones"><div>{notebrewMedia.map(image => <a key={image.src} href={image.src} aria-label={`Open full-size screenshot: ${image.alt}`}><Image {...image} alt={image.alt} sizes="(max-width: 639px) 42vw, 260px" loading="eager" /></a>)}</div><figcaption>Coffee logs and Dial In.</figcaption></figure>}
      {details.length > 0 && <div className="document-details">{details.map(text => <p key={text}>{text}</p>)}</div>}
      {project.id === "flowcast" && <figure><a href={flowcastMedia.incident.src} aria-label="Open full-size Flowcast incident image"><Image {...flowcastMedia.incident} alt={flowcastMedia.incident.alt} sizes="(max-width: 639px) 88vw, 960px" /></a><figcaption>Incident simulation, from the Devpost gallery.</figcaption></figure>}
    </article>
    <p className="document-meta">Project work by <Link href="/about">Liem Luttrell</Link>.</p>
    <nav className="document-end" aria-label="Project navigation"><Link href="/projects">← All projects</Link>{next && <Link href={`/projects/${next.id}`}><small>Next project</small><span>{next.name}</span></Link>}</nav>
  </DocumentWindow>;
}
