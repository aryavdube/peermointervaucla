import type { Metadata } from "next";
import Form from "next/form";
import Link from "next/link";
import { DraftActions } from "@/features/sessions/DraftActions";
import { RecordTable } from "@/features/sessions/RecordTable";
import { formatDate } from "@/lib/dates";
import { modulePath, sessionStatuses, statusLabels } from "@/lib/labels";
import { listModules } from "@/lib/modules";
import { listDomains } from "@/lib/projects";
import { applyFilters, countFilters, readFilters } from "@/lib/reports";
import { requireAccess } from "@/lib/request";
import { buildCaseload, listOwnRecords } from "@/lib/sessions";

export const metadata: Metadata = { title: "Session log" };

type Props = {
  params: Promise<{ project: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function SessionsPage({ params, searchParams }: Props) {
  const access = await requireAccess((await params).project, "logSessions");
  const query = await searchParams;
  const { slug } = access.project;
  const base = `/projects/${slug}/sessions`;
  const records = listOwnRecords(access);
  const filters = readFilters(query);
  const shown = applyFilters(records, filters);
  const saved = records.find((record) => record.id === Number(query.saved));
  const next = saved
    ? buildCaseload(records, listModules(access)).find(
        (entry) =>
          entry.studyId === saved.studyId &&
          entry.domainSlug === saved.domainSlug,
      )?.next
    : null;

  return (
    <>
      <div className="page-head">
        <div>
          <h1>Session log</h1>
          <p>
            Sessions recorded by {access.user.name}. Other coaches cannot see
            this list. Investigators see these records in the project report.
          </p>
        </div>
        <Link className="button" href={`${base}/new`}>
          Log a past session
        </Link>
      </div>

      {saved && (
        <div className="notice" role="status">
          <p>
            <strong>
              {saved.status === "draft" ? "Draft saved." : "Session recorded."}
            </strong>{" "}
            {saved.studyId}, {saved.moduleTitle}, {formatDate(saved.date)},{" "}
            {statusLabels[saved.status].toLowerCase()}.
          </p>
          {saved.status === "completed" && next && (
            <Link
              href={`${modulePath(slug, next.domain.slug, next.number)}?study=${saved.studyId}`}
            >
              Look ahead to module {next.number}, {next.title}
            </Link>
          )}
        </div>
      )}

      <Form action={base} className="filters" key={JSON.stringify(filters)}>
        <label className="field">
          <span>Study ID</span>
          <select className="input" name="study" defaultValue={filters.study}>
            <option value="">All</option>
            {[...new Set(records.map((record) => record.studyId))]
              .sort()
              .map((id) => (
                <option key={id}>{id}</option>
              ))}
          </select>
        </label>
        <label className="field">
          <span>Manual</span>
          <select className="input" name="domain" defaultValue={filters.domain}>
            <option value="">All</option>
            {listDomains(access).map((domain) => (
              <option key={domain.slug} value={domain.slug}>
                {domain.name}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>Status</span>
          <select className="input" name="status" defaultValue={filters.status}>
            <option value="">All</option>
            {sessionStatuses.map((status) => (
              <option key={status} value={status}>
                {statusLabels[status]}
              </option>
            ))}
          </select>
        </label>
        <div className="row">
          <button className="button">Apply</button>
          {countFilters(filters) > 0 && <Link href={base}>Reset</Link>}
        </div>
      </Form>

      <p className="small muted" style={{ marginBottom: 8 }}>
        {shown.length === records.length
          ? `${records.length} sessions`
          : `${shown.length} of ${records.length} sessions`}
      </p>
      {shown.length ? (
        <RecordTable
          projectSlug={slug}
          records={shown}
          selectedId={saved?.id}
          actions={(record) => (
            <DraftActions projectSlug={slug} record={record} />
          )}
        />
      ) : (
        <div className="empty">
          <strong>
            {records.length ? "No sessions match" : "No sessions yet"}
          </strong>
          {records.length ? (
            <Link href={base}>Reset the filters</Link>
          ) : (
            <Link href={`/projects/${slug}`}>Start from your caseload</Link>
          )}
        </div>
      )}
    </>
  );
}
