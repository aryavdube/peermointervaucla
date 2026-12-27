import type { Metadata } from "next";
import Link from "next/link";
import { ActionForm, SubmitButton } from "@/components/ActionForm";
import { RoleForm } from "@/features/admin/RoleForm";
import { addStaffAction, addStudyIdAction } from "@/features/projects/actions";
import { listMembers, listStudyIds } from "@/lib/projects";
import { requireAccess } from "@/lib/request";

export const metadata: Metadata = { title: "Members and study IDs" };

const roleDescriptions = [
  ["Coach", "Uses the manuals. Records sessions and sees only their own."],
  [
    "Content editor",
    "Edits, publishes and uploads. Cannot see session records.",
  ],
  ["Investigator", "Reads the manuals and the session report."],
  [
    "Site administrator",
    "Has every permission in every project except recording sessions.",
  ],
];

export default async function MembersPage({
  params,
}: {
  params: Promise<{ project: string }>;
}) {
  const access = await requireAccess((await params).project, "manageProject");
  const { project } = access;
  const members = listMembers(access);
  const studyIds = listStudyIds(access);

  return (
    <>
      <div className="page-head">
        <div>
          <h1>Members and study IDs</h1>
          <p>
            Applies to {project.name} only. A role change takes effect on the
            person’s next click, because the server checks every request.
          </p>
        </div>
        <Link href="/projects">All projects</Link>
      </div>

      <div className="columns">
        <div>
          <section className="section">
            <h2>Staff accounts</h2>
            <table className="table table-stack">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Role in this project</th>
                </tr>
              </thead>
              <tbody>
                {members.map(({ user, role }) => (
                  <tr key={user.id}>
                    <td
                      className="table-title"
                      style={{ verticalAlign: "middle" }}
                    >
                      {user.name}
                    </td>
                    <td>
                      {role === "admin" ? (
                        "Site administrator, in every project"
                      ) : (
                        <RoleForm
                          key={role ?? "none"}
                          projectSlug={project.slug}
                          projectName={project.name}
                          userId={user.id}
                          name={user.name}
                          role={role}
                        />
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <h3 style={{ margin: "24px 0 8px" }}>Add a demo account</h3>
            <ActionForm
              action={addStaffAction.bind(null, project.slug)}
              className="form-row"
              resetOnSuccess
            >
              <label className="field">
                <span>Fictional name</span>
                <input className="input" name="name" required maxLength={60} />
              </label>
              <SubmitButton className="button" pendingLabel="Adding…">
                Add account
              </SubmitButton>
            </ActionForm>
          </section>

          <section className="section">
            <h2>Study IDs</h2>
            <p className="muted" style={{ margin: "4px 0 14px" }}>
              Coaches choose from this list. The site stores the code and
              nothing else about a participant. Use made-up codes in the demo.
            </p>
            {studyIds.length ? (
              <p style={{ marginBottom: 16 }}>{studyIds.join(", ")}</p>
            ) : (
              <p className="empty" style={{ marginBottom: 16 }}>
                <strong>No study IDs yet</strong>
                Coaches cannot start a session until you add one.
              </p>
            )}
            <ActionForm
              action={addStudyIdAction.bind(null, project.slug)}
              className="form-row"
              resetOnSuccess
            >
              <label className="field">
                <span>New study ID</span>
                <input
                  className="input"
                  name="studyId"
                  required
                  maxLength={10}
                  placeholder="MM-1201"
                />
              </label>
              <SubmitButton className="button" pendingLabel="Adding…">
                Add study ID
              </SubmitButton>
            </ActionForm>
          </section>
        </div>
        <section className="section">
          <h2>What each role can do</h2>
          <dl className="stack" style={{ marginTop: 12 }}>
            {roleDescriptions.map(([role, description]) => (
              <div key={role}>
                <dt>
                  <strong>{role}</strong>
                </dt>
                <dd className="muted">{description}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </>
  );
}
