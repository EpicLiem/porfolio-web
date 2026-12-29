import { readFileSync } from "node:fs";
import { join } from "node:path";

const posts = [
  {
    slug: "advanced-blur",
    date: "2026-12-28",
    summary: "I’m not really sure I can say I unblurred the image. I know what all 19 characters are, but I still can’t read any of them.",
  },
];

export const blogPosts = posts.map(post => {
  const source = readFileSync(join(process.cwd(), "content/blog", post.slug + ".md"), "utf8");
  const heading = /^# (.+)\r?\n/.exec(source);
  if (!heading) throw new Error(`Expected a title at the start of ${post.slug}.md`);
  return { ...post, title: heading[1].trim(), body: source.slice(heading[0].length) };
}).sort((a, b) => b.date.localeCompare(a.date));
