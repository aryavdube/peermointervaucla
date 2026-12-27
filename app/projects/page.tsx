import type { Metadata } from "next";
import Link from "next/link";
import { CreateProjectForm } from "@/features/projects/CreateProjectForm";
import { TopBar } from "@/features/shell/TopBar";
import { roleLabels } from "@/lib/labels";
import { listProjects } from "@/lib/projects";
import { requireUser } from "@/lib/request";

export const metadata: Metadata = { title: "Projects" };

export default async function ProjectsPage() {
  const user = await requireUser();
  const projects = listProjects(user);

  return (
    <>
      <TopBar user={user} />
      <main id="main" className="page">
        <div className="page-head">
          <div>
            <h1>Projects</h1>
            <p>
              Each project has its own members, manuals and records. You see
              only the projects you belong to.
            </p>
          </div>
        </div>
        {projects.length ? (
          <table className="table table-stack">
            <thead>
              <tr>
                <th>Project</th>
                <th>Your role</th>
                <th className="number">Members</th>
                <th className="number">Modules</th>
                <th>
                  <span className="visually-hidden">Action</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {projects.map((project) => (
                <tr key={project.slug}>
                  <td style={{ maxWidth: 520 }}>
                    <Link
                      className="table-title"
                      href={`/projects/${project.slug}`}
                    >
                      {project.name}
                    </Link>
                    <p className="small muted">{project.description}</p>
                  </td>
                  <td data-label="Your role">{roleLabels[project.role]}</td>
                  <td data-label="Members" className="number">
                    {project.memberCount}
                  </td>
                  <td data-label="Modules" className="number">
                    {project.moduleCount}
                  </td>
                  <td className="actions">
                    {user.isAdmin && (
                      <Link href={`/projects/${project.slug}/admin/members`}>
                        Members
                      </Link>
                    )}
                    <Link href={`/projects/${project.slug}`}>Open</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="empty">
            <strong>You are not in a project yet</strong>A site administrator
            can add your account on the project’s Members page.
          </div>
        )}
        {user.isAdmin && (
          <section className="section" style={{ marginTop: 44 }}>
            <h2>Create a project</h2>
            <p className="muted" style={{ margin: "4px 0 16px" }}>
              A new project starts empty. It does not copy manuals, members or
              records from another project. Use fictional details only.
            </p>
            <CreateProjectForm />
          </section>
        )}
      </main>
    </>
  );
}
