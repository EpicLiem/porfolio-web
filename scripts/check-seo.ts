import { blogPosts } from "../lib/blog";
import assert from "node:assert/strict";
import { projects, career } from "../lib/portfolio";
import { site } from "../lib/site";

const base = process.argv.find(value => /^https?:\/\//.test(value)) ?? "http://localhost:3000";
const preview = process.argv.includes("--preview");
const paths = ["/", "/about", "/blog", ...blogPosts.map(post => `/blog/${post.slug}`), "/projects", ...projects.map(project => `/projects/${project.id}`)];
const titles = new Set<string>();
const descriptions = new Set<string>();
const images = new Set<string>();
const links = new Set<string>();

function decode(value: string) {
  return value.replaceAll("&amp;", "&").replaceAll("&quot;", '"').replaceAll("&#x27;", "'").replaceAll("&lt;", "<").replaceAll("&gt;", ">");
}

function attributes(tag: string) {
  return Object.fromEntries([...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map(([, name, value]) => [name, decode(value)]));
}

async function get(path: string, status = 200) {
  const response = await fetch(new URL(path, base));
  assert.equal(response.status, status, `${path}: HTTP status`);
  return response;
}

async function checkSeo() {
for (const path of paths) {
  const response = await get(path);
  const html = await response.text();
  const meta = [...html.matchAll(/<meta\b[^>]*>/g)].map(([tag]) => attributes(tag));
  const content = (name: string) => meta.find(tag => tag.name === name || tag.property === name)?.content;
  const canonical = [...html.matchAll(/<link\b[^>]*>/g)].map(([tag]) => attributes(tag)).filter(tag => tag.rel === "canonical");
  const expected = new URL(path, site.url).href;
  assert.equal(canonical.length, 1, `${path}: one canonical`);
  assert.equal(new URL(canonical[0].href).href, expected, `${path}: canonical origin and path`);
  assert.equal(new URL(content("og:url")!).href, expected, `${path}: Open Graph URL`);
  assert.match(content("robots") ?? "", preview ? /noindex/ : /(^|, )index(,|$)/, `${path}: robots`);
  if (preview) assert.match(content("googlebot") ?? "", /noindex/, `${path}: Googlebot preview protection`);
  assert.equal((html.match(/<h1\b/g) ?? []).length, 1, `${path}: one main heading`);
  const title = decode(html.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? "");
  const description = content("description") ?? "";
  assert.ok(title.includes("Liem Luttrell"), `${path}: owner in title`);
  assert.ok(description.length > 40, `${path}: descriptive snippet`);
  assert.ok(!titles.has(title), `${path}: unique title`);
  assert.ok(!descriptions.has(description), `${path}: unique description`);
  titles.add(title); descriptions.add(description);
  assert.equal(content("og:title"), title, `${path}: social title matches search title`);
  assert.equal(content("twitter:title"), title, `${path}: Twitter title`);
  assert.equal(content("og:description"), description, `${path}: social description`);
  assert.equal(content("twitter:description"), description, `${path}: Twitter description`);
  assert.equal(content("twitter:card"), "summary_large_image", `${path}: large social card`);
  for (const field of ["og:image", "twitter:image"]) {
    const image = new URL(content(field)!);
    assert.equal(image.origin, site.url, `${path}: ${field} canonical origin`);
    images.add(image.pathname + image.search);
  }
  const schemas = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(([, json]) => JSON.parse(json));
  assert.ok(schemas.length > 0 && schemas.every(schema => schema["@context"] === "https://schema.org"), `${path}: parseable JSON-LD`);
  const visible = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "").replace(/<style\b[^>]*>[\s\S]*?<\/style>/g, "");
  const anchors = [...visible.matchAll(/<a\b[^>]*>/g)].map(([tag]) => attributes(tag).href).filter((href): href is string => !!href?.startsWith("/") && !href.startsWith("//"));
  anchors.forEach(href => links.add(href));
  assert.ok(anchors.includes("/blog"), `${path}: crawlable blog index`);
  if (path === "/blog") for (const post of blogPosts) assert.ok(anchors.includes(`/blog/${post.slug}`));
  if (path === "/" || path === "/projects") assert.ok(anchors.includes("/projects"), `${path}: crawlable project index`);
  if (path === "/projects") for (const project of projects) assert.ok(anchors.includes(`/projects/${project.id}`), `${path}: link to ${project.id}`);
  if (path === "/about") for (const job of career) assert.ok(visible.includes(job.name), `${path}: ${job.name} rendered without JavaScript`);
  const project = projects.find(item => path === `/projects/${item.id}`);
  if (project) {
    assert.ok(decode(visible).includes(project.description[0]), `${path}: contribution rendered without JavaScript`);
    assert.ok(JSON.stringify(schemas).includes('"@type":"BreadcrumbList"'), `${path}: breadcrumb schema`);
  }
  console.log(`PASS ${path}: canonical, unique metadata, social cards, JSON-LD, server-rendered content`);
}

const sitemap = await (await get("/sitemap.xml")).text();
assert.deepEqual([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => decode(url)).sort(), preview ? [] : paths.map(path => new URL(path, site.url).href).sort(), "sitemap contains exactly the public canonical pages");
const robots = await (await get("/robots.txt")).text();
assert.match(robots, preview ? /Disallow: \/\s/ : /Allow: \/\s/, "crawler access matches environment");
assert.ok(robots.includes(`Sitemap: ${site.url}/sitemap.xml`));
const admin = await (await get("/admin")).text();
assert.match(admin, /name="robots" content="noindex, nofollow/, "admin stays noindex");
for (const path of ["/blog/does-not-exist", "/projects/does-not-exist", "/does-not-exist"]) {
  const html = await (await get(path, 404)).text();
  assert.match(html, /<h1>.*Page not found<\/h1>/, `${path}: custom error page`);
  assert.match(html, /name="robots" content="noindex/, `${path}: excluded from search`);
}
const redirect = await fetch(new URL("/desktop", base), { redirect: "manual" });
assert.equal(redirect.status, 308, "legacy desktop redirects permanently");
assert.equal(new URL(redirect.headers.get("location")!, base).pathname, "/");
for (const path of links) await get(path);
for (const path of images) {
  const response = await get(path);
  assert.match(response.headers.get("content-type") ?? "", /^image\/png/);
  const png = Buffer.from(await response.arrayBuffer());
  assert.equal(png.subarray(1, 4).toString(), "PNG");
  assert.equal(png.readUInt32BE(16), 1200);
  assert.equal(png.readUInt32BE(20), 630);
}
console.log(`PASS ${preview ? "preview" : "production"}: sitemap, robots, private-page exclusion, 404s, redirect, ${links.size} internal links, ${images.size} social image URLs`);
}

checkSeo().catch(error => { console.error(error); process.exitCode = 1; });
