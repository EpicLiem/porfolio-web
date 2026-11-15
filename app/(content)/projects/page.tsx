import Link from "next/link";
import { projects } from "@/lib/portfolio";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import StructuredData from "../../structured-data";

export const metadata = pageMetadata("Software & engineering projects", "Projects by Liem Luttrell: Flowcast campus simulation, NoteBrew coffee journal for iPhone and iPad, Micropantry AI pantry assistant, and electronics work.", "/projects");

export default function ProjectsPage() {
  return <>
    <StructuredData data={{ "@context": "https://schema.org", "@type": "CollectionPage", url: `${site.url}/projects`, name: "Software & engineering projects by Liem Luttrell", isPartOf: { "@id": `${site.url}/#website` }, mainEntity: { "@type": "ItemList", itemListElement: projects.map((project, index) => ({ "@type": "ListItem", position: index + 1, name: project.name, url: `${site.url}/projects/${project.id}` })) } }} />
    <h1>Software &amp; engineering projects</h1><p>Work by Liem Luttrell, from campus simulations to a coffee journal.</p>
    <ul className="document-projects">{projects.map(project => <li key={project.id}><h2><Link href={`/projects/${project.id}`}>{project.name}</Link></h2><p className="document-meta">{project.category} · {project.date}</p><p>{project.description[0]}</p></li>)}</ul>
  </>;
}
