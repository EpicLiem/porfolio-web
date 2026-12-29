import Link from "next/link";
import DocumentWindow from "./document-window";

export const metadata = { title: "404 — Page not found" };

export default function NotFound() {
  return <DocumentWindow path={[{ name: "404" }]} status="HTTP 404">
    <div className="document-missing">
      <h1><span>404</span>Page not found</h1>
      <p>There’s nothing at this path.</p>
      <Link href="/">← Back home</Link>
    </div>
  </DocumentWindow>;
}
