import Image from "next/image";
import Link from "next/link";
import { projects } from "@/lib/portfolio";
import { flowcastMedia, notebrewMedia } from "@/lib/project-media";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import StructuredData from "../../structured-data";
import DocumentWindow from "../document-window";

const previews: Record<string, typeof notebrewMedia> = { flowcast: [flowcastMedia.campus], notebrew: notebrewMedia };

export const metadata = pageMetadata("Software & engineering projects", "Projects by Liem Luttrell: Flowcast campus simulation, NoteBrew coffee journal for iPhone and iPad, Micropantry AI pantry assistant, and electronics work.", "/projects");

export default function ProjectsPage() {
  return <DocumentWindow path={[{ name: "projects" }]} status={`${projects.length} projects`}>
    <StructuredData data={{ "@context": "https://schema.org", "@type": "CollectionPage", url: `${site.url}/projects`, name: "Software & engineering projects by Liem Luttrell", isPartOf: { "@id": `${site.url}/#website` }, mainEntity: { "@type": "ItemList", itemListElement: projects.map((project, index) => ({ "@type": "ListItem", position: index + 1, name: project.name, url: `${site.url}/projects/${project.id}` })) } }} />
    <h1>Software &amp; engineering projects</h1><p>Work by Liem Luttrell, from campus simulations to a coffee journal.</p>
    <ul className="document-gallery">{projects.map(project => <li key={project.id} className={`document-card-${project.id}`}>
      <div className="document-card-copy"><div><h2><Link href={`/projects/${project.id}`}>{project.name}</Link></h2><p className="document-meta">{project.category} · {project.date}</p></div><p>{project.description[0]}</p></div>
      {previews[project.id] && <div className="document-card-media">{previews[project.id].map(image => <Image key={image.src} {...image} alt={image.alt} sizes={project.id === "flowcast" ? "(max-width: 639px) 88vw, 960px" : "(max-width: 639px) 42vw, 220px"} loading={project.id === "flowcast" ? "eager" : "lazy"} />)}</div>}
    </li>)}</ul>
  </DocumentWindow>;
}
