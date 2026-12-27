import type { Metadata } from "next";
import Form from "next/form";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PublicationMark } from "@/components/Status";
import { DomainTabs } from "@/features/manuals/DomainTabs";
import styles from "@/features/manuals/Library.module.css";
import { kindLabels, moduleCode, modulePath } from "@/lib/labels";
import { listModules, matchesSearch } from "@/lib/modules";
import { listDomains } from "@/lib/projects";
import { requireAccess } from "@/lib/request";

type Props = {
  params: Promise<{ project: string; domain: string }>;
  searchParams: Promise<{ q?: string | string[] }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { project, domain: domainSlug } = await params;
  const access = await requireAccess(project, "view");
  const domain = listDomains(access).find((item) => item.slug === domainSlug);
  return { title: domain?.name ?? "Manual" };
}

export default async function DomainPage({ params, searchParams }: Props) {
  const { project, domain: domainSlug } = await params;
  const access = await requireAccess(project, "view");
  const { slug } = access.project;
  const domains = listDomains(access);
  const domain = domains.find((item) => item.slug === domainSlug);
  if (!domain) notFound();

  const { q } = await searchParams;
  const search = typeof q === "string" ? q.trim() : "";
  const modules = listModules(access).filter(
    (item) => item.domain.id === domain.id,
  );
  const shown = search
    ? modules.filter((item) => matchesSearch(item, search))
    : modules;
  const base = `/projects/${slug}/manuals/${domain.slug}`;

  return (
    <>
      <div className="page-head">
        <div>
          <h1>{domain.name}</h1>
          <p>{domain.summary}</p>
        </div>
        <Form action={base} className="row" role="search" key={search}>
          <input
            className="input"
            style={{ width: 260 }}
            type="search"
            name="q"
            defaultValue={search}
            aria-label={`Search ${domain.name}`}
            placeholder={`Search ${domain.name}`}
          />
          <button className="button">Search</button>
        </Form>
      </div>
      <DomainTabs projectSlug={slug} domains={domains} current={domain.slug} />

      {search ? (
        <p style={{ marginBottom: 16 }}>
          {shown.length} of {modules.length} modules match “{search}”.{" "}
          <Link href={base}>Show all</Link>
        </p>
      ) : (
        modules.length > 1 && (
          <nav className={styles.sequence} aria-label="Jump to a module">
            {modules.map((item) => (
              <Link
                key={item.id}
                href={modulePath(slug, domain.slug, item.number)}
                title={item.title}
                className={
                  item.kind === "session" ? undefined : styles.milestone
                }
              >
                <span aria-hidden="true">{item.number}</span>
                <span className="visually-hidden">
                  Module {item.number}, {item.title}
                </span>
              </Link>
            ))}
          </nav>
        )
      )}

      {shown.length ? (
        <ol className={styles.modules}>
          {shown.map((item) => (
            <li
              key={item.id}
              className={item.kind === "session" ? undefined : styles.milestone}
            >
              <span className={styles.number} aria-hidden="true">
                {moduleCode(item.number)}
              </span>
              <div>
                {item.kind !== "session" && (
                  <span className={styles.kind}>{kindLabels[item.kind]}</span>
                )}
                <h2>
                  <Link href={modulePath(slug, domain.slug, item.number)}>
                    {item.title}
                  </Link>
                </h2>
                <p>{item.summary}</p>
              </div>
              <div className={styles.state}>
                <PublicationMark published={item.published} />
              </div>
            </li>
          ))}
        </ol>
      ) : (
        <div className="empty">
          <strong>
            {search
              ? "No module matches that search"
              : "Nothing published here yet"}
          </strong>
          {search
            ? "Try a shorter word, or a module number."
            : "Modules appear once an editor publishes them."}
        </div>
      )}
    </>
  );
}
