import { formatDate } from "@/lib/dates";
import { tally } from "@/lib/reports";
import type { SessionRecord } from "@/lib/types";

/** Activity for each coach. Records arrive newest first. */
export function CoachTable({ records }: { records: SessionRecord[] }) {
  const names = [...new Set(records.map((record) => record.coachName))].sort();
  return (
    <table className="table">
      <thead>
        <tr>
          <th>Coach</th>
          <th className="number">Completed</th>
          <th className="number">Logged</th>
          <th className="number">Last session</th>
        </tr>
      </thead>
      <tbody>
        {names.map((name) => {
          const own = records.filter((record) => record.coachName === name);
          const counts = tally(own);
          return (
            <tr key={name}>
              <td>{name}</td>
              <td className="number">{counts.completed}</td>
              <td className="number">{counts.logged}</td>
              <td className="number nowrap">
                {formatDate(own[0].date, false)}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
