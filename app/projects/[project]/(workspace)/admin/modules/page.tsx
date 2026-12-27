import type { Metadata } from "next";
import Form from "next/form";
import Link from "next/link";
import { ModuleTable } from "@/features/admin/ModuleTable";
import { AddContent } from "@/features/editor/AddContent";
import { listModulesForEditing, type ModuleFilters } from "@/lib/modules";
import { listDomains } from "@/lib/projects";
import { requireAccess } from "@/lib/request";

export const metadata: Metadata = { title: "Content" };

type Props = {
  params: Promise<{ project: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

const statusOptions = {
  published: "Published",
  review: "Draft for review",
  edits: "Has unpublished edits",
};

const sortOptions = {
  sequence: "Manual and number",
  title: "Title",
  edited: "Last edited",
};

function pick<Options extends object>(
  options: Options,
  value: string | string[] | undefined,
) {
  return typeof value === "string" && value in options
    ? (value as keyof Options)
    : undefined;
}

export default async function ContentPage({ params, searchParams }: Props) {
  const access = await requireAccess((await params).project, "editContent");
  const query = await searchParams;
  const { slug } = access.project;
  const base = `/projects/${slug}/admin/modules`;
  const domains = listDomains(access);
  const filters: ModuleFilters = {
    search: typeof query.q === "string" ? query.q.trim() : "",
    domain: typeof query.domain === "string" ? query.domain : "",
    status: pick(statusOptions, query.status),
    sort: pick(sortOptions, query.sort),
  };
  const all = listModulesForEditing(access);
  const shown = listModulesForEditing(access, filters);
  const isFiltered = Boolean(
    filters.search || filters.domain || filters.status,
  );
  const published = all.filter((item) => item.published).length;
  const edits = all.filter((item) => item.hasUnpublishedEdits).length;

  return (
    <>
      <div className="page-head">
        <div>
          <h1>Content</h1>
          <p>
            {all.length} modules: {published} published,{" "}
            {all.length - published} drafts for review, {edits} with unpublished
            edits.
          </p>
        </div>
        <AddContent projectSlug={slug} domains={domains} />
      </div>
      <Form
        action={base}
        className="filters"
        role="search"
        key={JSON.stringify(filters)}
      >
        <label className="field field-wide">
          <span>Search</span>
          <input
            className="input"
            type="search"
            name="q"
            placeholder="Title, topic or number"
            defaultValue={filters.search}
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
          <span>Status</span>
          <select
            className="input"
            name="status"
            defaultValue={filters.status ?? ""}
          >
            <option value="">All</option>
            {Object.entries(statusOptions).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>Sort by</span>
          <select
            className="input"
            name="sort"
            defaultValue={filters.sort ?? "sequence"}
          >
            {Object.entries(sortOptions).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <div className="row">
          <button className="button">Apply</button>
          {(isFiltered || filters.sort) && <Link href={base}>Reset</Link>}
        </div>
      </Form>
      {isFiltered && (
        <p className="small muted" style={{ marginBottom: 8 }}>
          {shown.length} of {all.length} modules
        </p>
      )}
      {shown.length ? (
        <ModuleTable projectSlug={slug} modules={shown} />
      ) : (
        <div className="empty">
          <strong>
            {isFiltered
              ? "No modules match"
              : "This project has no modules yet"}
          </strong>
          {isFiltered ? (
            <Link href={base}>Reset the filters</Link>
          ) : (
            "Add a manual first, then add modules to it."
          )}
        </div>
      )}
    </>
  );
}
