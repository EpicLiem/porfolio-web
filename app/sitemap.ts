import { blogPosts } from "@/lib/blog";
import type { MetadataRoute } from "next";
import { isPreview, site } from "@/lib/site";
import { projects } from "@/lib/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  return isPreview ? [] : ["/", "/about", "/blog", ...blogPosts.map(post => `/blog/${post.slug}`), "/projects", ...projects.map(project => `/projects/${project.id}`)].map(path => ({ url: `${site.url}${path}` }));
}
