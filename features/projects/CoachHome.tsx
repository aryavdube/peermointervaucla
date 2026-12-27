import Link from "next/link";
import { Caseload } from "@/features/sessions/Caseload";
import { ContinueCoaching } from "@/features/sessions/ContinueCoaching";
import { DraftActions } from "@/features/sessions/DraftActions";
import { toOptions } from "@/features/sessions/options";
import { RecordTable } from "@/features/sessions/RecordTable";
import { StartSessionPanel } from "@/features/sessions/StartSessionPanel";
import type { ProjectAccess } from "@/lib/access";
import { listModules } from "@/lib/modules";
import { listDomains, listStudyIds } from "@/lib/projects";
import { tally } from "@/lib/reports";
import { buildCaseload, listOwnRecords } from "@/lib/sessions";
import { ManualLinks } from "./ManualLinks";
import { Totals } from "./Totals";

const recentCount = 5;

export function CoachHome({ access }: { access: ProjectAccess }) {
  const { slug } = access.project;
  const modules = listModules(access);
  const records = listOwnRecords(access);
  const caseload = buildCaseload(records, modules);
  const totals = tally(records);
  const studyIds = listStudyIds(access);

  return (
    <>
      <ContinueCoaching projectSlug={slug} entry={caseload[0]} />
      <div className="columns">
        <div>
          <section className="section">
            <div className="section-head">
              <h2>Your caseload</h2>
            </div>
            <Caseload projectSlug={slug} entries={caseload} modules={modules} />
          </section>
          <section className="section">
            <div className="section-head">
              <h2>Recent sessions</h2>
              <Link href={`/projects/${slug}/sessions`}>
                All {records.length} sessions
              </Link>
            </div>
            {records.length ? (
              <RecordTable
                projectSlug={slug}
                records={records.slice(0, recentCount)}
                actions={(record) => (
                  <DraftActions projectSlug={slug} record={record} />
                )}
              />
            ) : (
              <div className="empty">
                <strong>No sessions yet</strong>
                Saved sessions will be listed here.
              </div>
            )}
          </section>
        </div>
        <div>
          <section className="section">
            <h2 style={{ marginBottom: 12 }}>Start a session</h2>
            {modules.length > 0 && studyIds.length > 0 ? (
              <StartSessionPanel
                projectSlug={slug}
                studyIds={studyIds}
                options={toOptions(modules)}
              />
            ) : (
              <p className="muted">
                This project is not ready for sessions. An administrator needs
                to add study IDs, and an editor needs to publish a module.
              </p>
            )}
          </section>
          <section className="section">
            <h2>Manuals</h2>
            <ManualLinks
              projectSlug={slug}
              domains={listDomains(access)}
              modules={modules}
            />
          </section>
          <section className="section">
            <h2>Your records</h2>
            <Totals
              items={[
                ["Sessions logged", totals.logged],
                ["Completed", totals.completed],
                ["Drafts open", totals.draft],
                ["Not completed", totals.notCompleted],
              ]}
            />
          </section>
        </div>
      </div>
    </>
  );
}
