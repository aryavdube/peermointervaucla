import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main id="main" className="page page-narrow stack">
      <h1>This page does not exist</h1>
      <p>
        The address may be mistyped, or the module or record may have been
        removed.
      </p>
      <p className="row">
        <Link className="button button-primary" href="/projects">
          Go to projects
        </Link>
        <Link className="button" href="/demo">
          Presentation links
        </Link>
      </p>
    </main>
  );
}
