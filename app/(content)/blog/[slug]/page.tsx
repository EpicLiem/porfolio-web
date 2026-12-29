import Markdown from "react-markdown";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts } from "@/lib/blog";
import { pageMetadata, person } from "@/lib/seo";
import { site } from "@/lib/site";
import StructuredData from "../../../structured-data";
import DocumentWindow from "../../document-window";

function headingId(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map(({ slug }) => ({ slug }));
}

function getPost(slug: string) {
  return blogPosts.find(post => post.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props) {
  const post = getPost((await params).slug);
  return pageMetadata(post.title, post.summary, `/blog/${post.slug}`);
}

export default async function PostPage({ params }: Props) {
  const post = getPost((await params).slug);
  const outline = [...post.body.matchAll(/^## (.+)$/gm)].map(([, text]) => text.trim());
  return <DocumentWindow path={[{ name: "blog", href: "/blog" }, { name: post.slug }]} status={`${post.slug}.md`}><article className="document-post">
    <StructuredData data={{
      "@context": "https://schema.org", "@type": "BlogPosting", headline: post.title,
      datePublished: post.date, description: post.summary, author: person, url: `${site.url}/blog/${post.slug}`,
    }} />
    <header className="document-post-header"><h1>{post.title}</h1>
    <p className="document-meta">Liem Luttrell · <time dateTime={post.date}>{post.date}</time></p></header>
    {outline.length > 0 && <nav className="document-outline" aria-label="On this page"><ul>{outline.map(text => <li key={text}><a href={`#${headingId(text)}`}>{text}</a></li>)}</ul></nav>}
    <div className="document-prose"><Markdown components={{ h2: ({ children }) => <h2 id={headingId(String(children))}>{children}</h2> }}>{post.body}</Markdown></div>
  </article><nav className="document-end" aria-label="Blog navigation"><Link href="/blog">← All posts</Link></nav></DocumentWindow>;
}
