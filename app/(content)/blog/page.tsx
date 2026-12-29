import { pageMetadata, person } from "@/lib/seo";
import { site } from "@/lib/site";
import { blogPosts } from "@/lib/blog";
import StructuredData from "../../structured-data";
import DocumentWindow from "../document-window";
import PostList from "./post-list";

export const metadata = pageMetadata("Blog", "Blog posts by Liem Luttrell, collected alongside his software and engineering projects.", "/blog");

export default function BlogPage() {
  return <DocumentWindow path={[{ name: "blog" }]} status={`${blogPosts.length} ${blogPosts.length === 1 ? "post" : "posts"}`}>
    <StructuredData data={{ "@context": "https://schema.org", "@type": "Blog", name: "Liem Luttrell’s blog", url: `${site.url}/blog`, author: person }} />
    <h1>Blog</h1>
    <PostList />
  </DocumentWindow>;
}
