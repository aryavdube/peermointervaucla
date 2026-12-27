import Link from "next/link";
import { ModuleTable } from "@/features/admin/ModuleTable";
import { RecordTable } from "@/features/sessions/RecordTable";
import { can, type ProjectAccess } from "@/lib/access";
import { listModules, listModulesForEditing } from "@/lib/modules";
import { listDomains, listMembers, listStudyIds } from "@/lib/projects";
import { listProjectRecords, tally } from "@/lib/reports";
import { ManualLinks } from "./ManualLinks";
import { Totals } from "./Totals";

const recentCount = 6;

/** Overview for investigators, content editors and administrators. */
export function StaffHome({ access }: { access: ProjectAccess }) {
  const { slug } = access.project;
  const base = `/projects/${slug}`;
  const modules = listModules(access);
  return (
    <div className="columns">
      <div>
        {can(access.role, "viewReports") && <RecentActivity access={access} />}
        {can(access.role, "editContent") && <ContentWork access={access} />}
      </div>
      <div>
        <section className="section">
          <h2>Manuals</h2>
          <ManualLinks
            projectSlug={slug}
            domains={listDomains(access)}
            modules={modules}
          />
          <p style={{ marginTop: 12 }}>
            <Link href={`${base}/manuals`}>See every module</Link>
          </p>
        </section>
        {can(access.role, "viewReports") && <SessionTotals access={access} />}
        {can(access.role, "manageProject") && (
          <section className="section">
            <h2>Project setup</h2>
            <Totals
              items={[
                [
                  "Members",
                  listMembers(access).filter((member) => member.role).length,
                ],
                ["Study IDs", listStudyIds(access).length],
              ]}
            />
            <p style={{ marginTop: 12 }}>
              <Link href={`${base}/admin/members`}>
                Manage members and study IDs
              </Link>
            </p>
          </section>
        )}
      </div>
    </div>
  );
}

function RecentActivity({ access }: { access: ProjectAccess }) {
  const { slug } = access.project;
  const records = listProjectRecords(access);
  return (
    <section className="section">
      <div className="section-head">
        <h2>Recent sessions</h2>
        <Link href={`/projects/${slug}/reports`}>Open the session report</Link>
      </div>
      {records.length ? (
        <RecordTable
          projectSlug={slug}
          records={records.slice(0, recentCount)}
          showCoach
        />
      ) : (
        <div className="empty">
          <strong>No sessions yet</strong>
          Records appear here as soon as a coach saves one.
        </div>
      )}
    </section>
  );
}

function SessionTotals({ access }: { access: ProjectAccess }) {
  const totals = tally(listProjectRecords(access));
  return (
    <section className="section">
      <h2>All sessions</h2>
      <Totals
        items={[
          ["Logged", totals.logged],
          ["Completed", totals.completed],
          ["Drafts open", totals.draft],
          ["Not completed", totals.notCompleted],
        ]}
      />
    </section>
  );
}

function ContentWork({ access }: { access: ProjectAccess }) {
  const { slug } = access.project;
  const all = listModulesForEditing(access, { sort: "edited" });
  const unfinished = all.filter((item) => item.hasUnpublishedEdits);
  const edited = all.filter((item) => item.lastEditedAt);
  const published = all.filter((item) => item.published).length;
  const shown = (unfinished.length ? unfinished : edited).slice(0, recentCount);

  return (
    <section className="section">
      <div className="section-head">
        <h2>
          {unfinished.length ? "Unpublished edits" : "Recently edited content"}
        </h2>
        <Link href={`/projects/${slug}/admin/modules`}>
          Open the content table
        </Link>
      </div>
      <p className="muted" style={{ marginBottom: 10 }}>
        {all.length} modules: {published} published, {all.length - published} in
        review, {unfinished.length} with unpublished edits.
      </p>
      {shown.length ? (
        <ModuleTable projectSlug={slug} modules={shown} />
      ) : (
        <div className="empty">
          <strong>No edits yet</strong>
          Every module is still the original review copy. Open the content table
          to start on one.
        </div>
      )}
    </section>
  );
}
