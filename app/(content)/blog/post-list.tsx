import Link from "next/link";
import { blogPosts } from "@/lib/blog";

export default function PostList() {
  if (!blogPosts.length) return <p>No posts yet. <Link href="/projects">Browse projects</Link></p>;

  return <ul className="document-projects">
    {blogPosts.map(post => <li key={post.slug}>
      <h2><Link href={`/blog/${post.slug}`}>{post.title}</Link></h2>
      <time className="document-meta" dateTime={post.date}>{post.date}</time>
      <p>{post.summary}</p>
    </li>)}
  </ul>;
}
