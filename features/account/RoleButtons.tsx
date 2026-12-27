import { ArrowRight } from "lucide-react";
import { SubmitButton } from "@/components/ActionForm";
import { signInAccounts } from "@/data/demo";
import { findAccess } from "@/lib/access";
import { roleLabels } from "@/lib/labels";
import { primaryProject } from "@/lib/paths";
import { listStaff } from "@/lib/projects";
import { signInAs } from "./actions";
import { roleSummaries } from "./roles";
import styles from "./Login.module.css";

/** One button for each role. Each signs in as a different fictional person. */
export function RoleButtons({ next }: { next: string }) {
  const people = listStaff().filter(({ id }) => signInAccounts.includes(id));
  return (
    <ul className={styles.roles}>
      {people.map((person) => {
        const role = findAccess(person, primaryProject)?.role;
        return (
          <li key={person.id}>
            <form action={signInAs}>
              <input type="hidden" name="userId" value={person.id} />
              <input type="hidden" name="next" value={next} />
              <SubmitButton className={styles.role} pendingLabel="Signing in…">
                <span className={styles.roleText}>
                  <strong>{role ? roleLabels[role] : "Not assigned"}</strong>
                  <span>{person.name}</span>
                  <small>
                    {role
                      ? roleSummaries[role]
                      : "The administrator can add this person to the project."}
                  </small>
                </span>
                <ArrowRight size={20} aria-hidden="true" />
              </SubmitButton>
            </form>
          </li>
        );
      })}
    </ul>
  );
}
