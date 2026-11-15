import type { MetadataRoute } from "next";
import { isPreview, site } from "@/lib/site";
import { projects } from "@/lib/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  return isPreview ? [] : ["/", "/about", "/projects", ...projects.map(project => `/projects/${project.id}`)].map(path => ({ url: `${site.url}${path}` }));
}
