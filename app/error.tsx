"use client";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main id="main" className="page page-narrow stack">
      <h1>This page could not be loaded</h1>
      <p>
        Nothing you saved was lost. If this happened right after an update, the
        demo database may be from an older version. Run{" "}
        <code>npm run reset</code> on the server, then try again.
      </p>
      <button className="button button-primary" onClick={reset}>
        Try again
      </button>
    </main>
  );
}
