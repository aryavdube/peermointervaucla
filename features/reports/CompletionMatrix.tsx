import { moduleCode } from "@/lib/labels";
import { groupTallies } from "@/lib/reports";
import type { Domain, ModuleSummary, SessionRecord } from "@/lib/types";
import styles from "./Report.module.css";

type Props = {
  domains: Domain[];
  modules: ModuleSummary[];
  records: SessionRecord[];
};

const darkestLevel = 3;

/** Completed sessions for every module. Shading repeats what the number says. */
export function CompletionMatrix({ domains, modules, records }: Props) {
  const byModule = groupTallies(records, (record) => String(record.moduleId));
  const byDomain = groupTallies(records, (record) => record.domainSlug);
  const columns = [...new Set(modules.map((item) => item.number))].sort(
    (a, b) => a - b,
  );

  return (
    <>
      <div
        className={styles.matrixWrap}
        tabIndex={0}
        aria-label="Completion table"
      >
        <table className={styles.matrix}>
          <thead>
            <tr>
              <th scope="col">Module</th>
              {columns.map((number) => (
                <th key={number} scope="col">
                  {number}
                </th>
              ))}
              <th scope="col">Completed</th>
            </tr>
          </thead>
          <tbody>
            {domains.map((domain) => {
              const total = byDomain.get(domain.slug);
              return (
                <tr key={domain.id}>
                  <th scope="row">{domain.name}</th>
                  {columns.map((number) => {
                    const item = modules.find(
                      (entry) =>
                        entry.domain.id === domain.id &&
                        entry.number === number,
                    );
                    if (!item) return <td key={number} />;
                    const counts = byModule.get(String(item.id));
                    return (
                      <td
                        key={number}
                        className={styles.cell}
                        data-level={
                          counts
                            ? Math.min(counts.completed, darkestLevel)
                            : undefined
                        }
                        title={`${moduleCode(number)} ${item.title}: ${counts?.completed ?? 0} completed, ${counts?.logged ?? 0} logged`}
                      >
                        {counts ? counts.completed : ""}
                        <span className="visually-hidden">
                          {counts
                            ? ` completed of ${counts.logged} logged`
                            : "No sessions"}
                        </span>
                      </td>
                    );
                  })}
                  <td>
                    {total ? `${total.completed} of ${total.logged}` : "None"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className={styles.key}>
        <span>
          <i style={{ background: "#7fb8b4" }} />
          Number of completed sessions, darker for more
        </span>
        <span>
          <i
            style={{
              background: "#fff",
              boxShadow: "inset 0 0 0 1.5px var(--control)",
            }}
          />
          Logged but not completed yet
        </span>
        <span>
          <i />
          No sessions
        </span>
      </div>
    </>
  );
}
