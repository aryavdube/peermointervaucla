import { findAccess } from "@/lib/access";
import { roleLabels } from "@/lib/labels";
import { primaryProject } from "@/lib/paths";
import { listStaff } from "@/lib/projects";
import type { Role } from "@/lib/types";
import { SubmitButton } from "@/components/ActionForm";
import { signInAs } from "./actions";
import styles from "./Account.module.css";

const roleSummaries: Record<Role, string> = {
  coach: "Runs sessions with the manual and keeps their own session log.",
  editor: "Edits and publishes manual content and handouts.",
  investigator: "Reads the manuals and reviews coaching activity.",
  admin: "Manages projects, members, content and reports.",
};

/** Each row signs in as one fictional account. */
export function AccountTable({ next }: { next: string }) {
  return (
    <table className={`table table-stack ${styles.table}`}>
      <thead>
        <tr>
          <th>Role in Mobile Monitoring</th>
          <th>Demo account</th>
          <th>
            <span className="visually-hidden">Action</span>
          </th>
        </tr>
      </thead>
      <tbody>
        {listStaff().map((person) => {
          const role = findAccess(person, primaryProject)?.role;
          return (
            <tr key={person.id}>
              <td>
                <span className={styles.role}>
                  {role ? roleLabels[role] : "Not assigned"}
                </span>
                <span className="small muted">
                  {role
                    ? roleSummaries[role]
                    : "An administrator can add this account to the project."}
                </span>
              </td>
              <td className="nowrap">{person.name}</td>
              <td className="actions">
                <form action={signInAs}>
                  <input type="hidden" name="userId" value={person.id} />
                  <input type="hidden" name="next" value={next} />
                  <SubmitButton className="button" pendingLabel="Signing in…">
                    Sign in
                    <span className="visually-hidden"> as {person.name}</span>
                  </SubmitButton>
                </form>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
