import type { Metadata } from "next";
import Link from "next/link";
import { DomainTabs } from "@/features/manuals/DomainTabs";
import styles from "@/features/manuals/Library.module.css";
import { kindLabels, moduleCode, modulePath } from "@/lib/labels";
import { listModules } from "@/lib/modules";
import { listDomains } from "@/lib/projects";
import { requireAccess } from "@/lib/request";
import type { ModuleSummary } from "@/lib/types";

export const metadata: Metadata = { title: "Manuals" };

export default async function ManualsPage({
  params,
}: {
  params: Promise<{ project: string }>;
}) {
  const access = await requireAccess((await params).project, "view");
  const { slug } = access.project;
  const domains = listDomains(access);
  const modules = listModules(access);

  return (
    <>
      <div className="page-head">
        <div>
          <h1>Manuals</h1>
          <p>
            Every module has a coach guide and a Veteran handout. The curriculum
            is proposed and is still open to stakeholder review. Shaded lines
            are review sessions and final plans.
          </p>
        </div>
      </div>
      <DomainTabs projectSlug={slug} domains={domains} />
      {domains.length ? (
        <div className={styles.contents}>
          {domains.map((domain) => (
            <section key={domain.id}>
              <div className={styles.manualHead}>
                <h2>
                  <Link href={`/projects/${slug}/manuals/${domain.slug}`}>
                    {domain.name}
                  </Link>
                </h2>
                <p>{domain.summary}</p>
              </div>
              <ModuleIndex
                projectSlug={slug}
                modules={modules.filter((item) => item.domain.id === domain.id)}
              />
            </section>
          ))}
        </div>
      ) : (
        <div className="empty">
          <strong>This project has no manuals yet</strong>
          Content editors can add one from the Content page.
        </div>
      )}
    </>
  );
}

function ModuleIndex({
  projectSlug,
  modules,
}: {
  projectSlug: string;
  modules: ModuleSummary[];
}) {
  if (!modules.length) {
    return (
      <p className="empty">No module in this manual has been published.</p>
    );
  }
  return (
    <ol className={styles.index}>
      {modules.map((item) => (
        <li key={item.id}>
          <Link
            href={modulePath(projectSlug, item.domain.slug, item.number)}
            className={item.kind === "session" ? undefined : styles.milestone}
          >
            <span>{moduleCode(item.number)}</span>
            <b>
              {item.title}
              {item.kind !== "session" && (
                <span className="visually-hidden">
                  {" "}
                  ({kindLabels[item.kind]})
                </span>
              )}
            </b>
          </Link>
        </li>
      ))}
    </ol>
  );
}
