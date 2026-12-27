import type { Metadata } from "next";
import Form from "next/form";
import Link from "next/link";
import { CoachTable } from "@/features/reports/CoachTable";
import { CompletionMatrix } from "@/features/reports/CompletionMatrix";
import { RecordPanel } from "@/features/reports/RecordPanel";
import styles from "@/features/reports/Report.module.css";
import { WeekChart } from "@/features/reports/WeekChart";
import { RecordTable } from "@/features/sessions/RecordTable";
import { sessionStatuses, statusLabels } from "@/lib/labels";
import { listModules } from "@/lib/modules";
import { listDomains } from "@/lib/projects";
import {
  applyFilters,
  countFilters,
  listProjectRecords,
  readFilters,
  sessionsByWeek,
  tally,
  type ReportFilters,
} from "@/lib/reports";
import { requireAccess } from "@/lib/request";
import type { Domain, SessionRecord } from "@/lib/types";

export const metadata: Metadata = { title: "Session report" };

type Props = {
  params: Promise<{ project: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function ReportPage({ params, searchParams }: Props) {
  const access = await requireAccess((await params).project, "viewReports");
  const query = await searchParams;
  const { slug } = access.project;
  const base = `/projects/${slug}/reports`;
  const domains = listDomains(access);
  const modules = listModules(access);
  const all = listProjectRecords(access);
  const filters = readFilters(query);
  const records = applyFilters(all, filters);
  const totals = tally(records);
  const selected = records.find((item) => item.id === Number(query.record));
  const filterQuery = new URLSearchParams(
    Object.entries(filters).filter(([, value]) => value),
  ).toString();
  const shownDomains = filters.domain
    ? domains.filter((domain) => domain.slug === filters.domain)
    : domains;
  const datesReversed = filters.from && filters.to && filters.from > filters.to;

  function withRecord(id?: number) {
    const next = new URLSearchParams(filterQuery);
    if (id) next.set("record", String(id));
    const text = next.toString();
    return text ? `${base}?${text}` : base;
  }

  return (
    <>
      <div className="page-head">
        <div>
          <h1>Session report</h1>
          <p>
            Counts come straight from the records coaches have saved. They
            describe coaching activity, not how a Veteran is doing.
          </p>
        </div>
        {records.length > 0 && (
          <a
            className="button"
            href={`${base}/export${filterQuery ? `?${filterQuery}` : ""}`}
            download
          >
            Export {records.length}{" "}
            {records.length === 1 ? "record" : "records"} as CSV
          </a>
        )}
      </div>

      <ReportFilterBar
        base={base}
        filters={filters}
        domains={domains}
        records={all}
      />

      {datesReversed ? (
        <div className="notice notice-warning" role="alert">
          <p>
            The “from” date is after the “to” date, so nothing can match. Swap
            them or <Link href={base}>reset the filters</Link>.
          </p>
        </div>
      ) : (
        countFilters(filters) > 0 && (
          <p style={{ marginBottom: 14 }}>
            Showing {records.length} of {all.length} sessions.
          </p>
        )
      )}

      {records.length ? (
        <>
          <dl className={styles.figures}>
            <Figure label="logged" value={totals.logged} />
            <Figure label="completed" value={totals.completed} />
            <Figure
              label={totals.draft === 1 ? "draft open" : "drafts open"}
              value={totals.draft}
            />
            <Figure label="not completed" value={totals.notCompleted} />
          </dl>
          <section className="section">
            <h2 style={{ marginBottom: 10 }}>
              Completed sessions by manual and module
            </h2>
            <CompletionMatrix
              domains={shownDomains}
              modules={modules}
              records={records}
            />
          </section>
          <div className={styles.split}>
            <section className="section">
              <h2 style={{ marginBottom: 16 }}>Sessions by week</h2>
              <WeekChart weeks={sessionsByWeek(records)} />
            </section>
            <section className="section">
              <h2 style={{ marginBottom: 6 }}>Sessions by coach</h2>
              <CoachTable records={records} />
            </section>
          </div>
          <section className="section">
            <h2 style={{ marginBottom: 10 }}>Records</h2>
            <div className={selected ? styles.withDetails : undefined}>
              <RecordTable
                projectSlug={slug}
                records={records}
                showCoach
                selectedId={selected?.id}
                actions={(record) => (
                  <Link href={`${withRecord(record.id)}#record`} scroll={false}>
                    Details
                    <span className="visually-hidden">
                      {" "}
                      of record {record.id}
                    </span>
                  </Link>
                )}
              />
              {selected && (
                <RecordPanel
                  record={selected}
                  allRecords={all}
                  modules={modules}
                  closePath={withRecord()}
                />
              )}
            </div>
          </section>
        </>
      ) : (
        !datesReversed && (
          <div className="empty">
            <strong>
              {all.length
                ? "No sessions match these filters"
                : "No sessions in this project yet"}
            </strong>
            {all.length ? (
              <Link href={base}>Reset the filters</Link>
            ) : (
              "The report fills in as soon as a coach saves a session."
            )}
          </div>
        )
      )}
    </>
  );
}

function Figure({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}

function ReportFilterBar({
  base,
  filters,
  domains,
  records,
}: {
  base: string;
  filters: ReportFilters;
  domains: Domain[];
  records: SessionRecord[];
}) {
  const coaches = [
    ...new Map(records.map((record) => [record.coachId, record.coachName])),
  ];
  const studyIds = [...new Set(records.map((record) => record.studyId))].sort();
  return (
    // The key makes the fields follow the address after "Reset" or the back button.
    <Form action={base} className="filters" key={JSON.stringify(filters)}>
      <label className="field">
        <span>From</span>
        <input
          className="input"
          type="date"
          name="from"
          defaultValue={filters.from}
        />
      </label>
      <label className="field">
        <span>To</span>
        <input
          className="input"
          type="date"
          name="to"
          defaultValue={filters.to}
        />
      </label>
      <label className="field">
        <span>Manual</span>
        <select className="input" name="domain" defaultValue={filters.domain}>
          <option value="">All</option>
          {domains.map((domain) => (
            <option key={domain.slug} value={domain.slug}>
              {domain.name}
            </option>
          ))}
        </select>
      </label>
      <label className="field">
        <span>Coach</span>
        <select className="input" name="coach" defaultValue={filters.coach}>
          <option value="">All</option>
          {coaches.map(([id, name]) => (
            <option key={id} value={id}>
              {name}
            </option>
          ))}
        </select>
      </label>
      <label className="field">
        <span>Study ID</span>
        <select className="input" name="study" defaultValue={filters.study}>
          <option value="">All</option>
          {studyIds.map((id) => (
            <option key={id}>{id}</option>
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
        <button className="button button-primary">Apply</button>
        {countFilters(filters) > 0 && <Link href={base}>Reset</Link>}
      </div>
    </Form>
  );
}
