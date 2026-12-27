import Link from "next/link";
import { Suspense } from "react";
import { Menu } from "@/components/Menu";
import { findAccess, type ProjectAccess } from "@/lib/access";
import { modulePath, roleLabels } from "@/lib/labels";
import { listModules } from "@/lib/modules";
import { primaryProject } from "@/lib/paths";
import { listProjects, listStaff } from "@/lib/projects";
import type { User } from "@/lib/types";
import { signInAccounts } from "@/data/demo";
import { AccountMenu } from "./AccountMenu";
import { ModuleSearch } from "./ModuleSearch";
import { NavLinks } from "./NavLinks";
import { projectLinks } from "./navigation";
import styles from "./Shell.module.css";

export function DemoStrip() {
  return (
    <section className={`${styles.demo} no-print`} aria-label="Demo notice">
      Demo environment. Everything here is fictional.
    </section>
  );
}

/** Lists each demo account with the role it has in the project on screen. */
function accountOptions(projectSlug: string) {
  return listStaff().map((person) => {
    const role = findAccess(person, projectSlug)?.role;
    return {
      id: person.id,
      name: person.name,
      role: role ? roleLabels[role] : "Not in this project",
    };
  });
}

type Props = { user: User; access?: ProjectAccess };

export function TopBar({ user, access }: Props) {
  const accounts = accountOptions(
    access?.project.slug ?? primaryProject,
  ).filter(({ id }) => signInAccounts.includes(id) || id === user.id);
  const searchEntries = access
    ? listModules(access).map((item) => ({
        href: modulePath(access.project.slug, item.domain.slug, item.number),
        number: item.number,
        title: item.title,
        domain: item.domain.name,
      }))
    : [];

  return (
    <header className="no-print">
      <DemoStrip />
      <div className={styles.bar}>
        <div className={styles.inner}>
          <Link className={styles.brand} href="/projects">
            Peer Coaching
          </Link>
          <Menu label={access?.project.name ?? "Projects"}>
            <p className={styles.menuTitle}>Your projects</p>
            <ul className={styles.menuList}>
              {listProjects(user).map((project) => (
                <li key={project.slug}>
                  <Link
                    href={`/projects/${project.slug}`}
                    aria-current={
                      project.slug === access?.project.slug ? "true" : undefined
                    }
                  >
                    {project.name}
                    <small>{roleLabels[project.role]}</small>
                  </Link>
                </li>
              ))}
            </ul>
            <ul className={styles.menuList}>
              <li>
                <Link href="/projects">
                  {user.isAdmin ? "Manage projects" : "All projects"}
                </Link>
              </li>
            </ul>
          </Menu>
          {access && <NavLinks links={projectLinks(access)} />}
          <div className={styles.end}>
            {searchEntries.length > 0 && (
              <ModuleSearch entries={searchEntries} />
            )}
            <Suspense>
              <AccountMenu
                key={user.id}
                current={accounts.find((account) => account.id === user.id)!}
                accounts={accounts}
              />
            </Suspense>
          </div>
        </div>
      </div>
    </header>
  );
}
