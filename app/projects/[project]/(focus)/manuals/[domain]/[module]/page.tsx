import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SessionWorkspace } from "@/features/guide/SessionWorkspace";
import { DemoStrip } from "@/features/shell/TopBar";
import { can } from "@/lib/access";
import { today } from "@/lib/dates";
import { stageCount } from "@/lib/labels";
import { findModule, listModules } from "@/lib/modules";
import { listStudyIds } from "@/lib/projects";
import { requireAccess } from "@/lib/request";
import { listOwnRecords } from "@/lib/sessions";
import { demoTrend, hasTrend } from "@/lib/trends";

type Props = {
  params: Promise<{ project: string; domain: string; module: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

async function load(params: Props["params"]) {
  const { project, domain, module: code } = await params;
  const access = await requireAccess(project, "view");
  const lesson = /^\d{2,3}$/.test(code)
    ? findModule(access, domain, Number(code))
    : null;
  if (!lesson) notFound();
  return { access, lesson };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lesson } = await load(params);
  return { title: `${lesson.title}, ${lesson.domain.name}` };
}

export default async function ModulePage({ params, searchParams }: Props) {
  const { access, lesson } = await load(params);
  const query = await searchParams;
  const { slug } = access.project;
  const manualPath = `/projects/${slug}/manuals/${lesson.domain.slug}`;
  const isCoach = can(access.role, "logSessions");
  const records = isCoach
    ? listOwnRecords(access).filter((item) => item.moduleId === lesson.id)
    : [];
  const openDrafts = records.filter((item) => item.status === "draft");
  const record =
    openDrafts.find((item) => item.id === Number(query.session)) ?? null;

  if (query.session && !record) {
    return <SessionUnavailable slug={slug} isCoach={isCoach} />;
  }

  const requestedStep = Number(query.step);
  const step =
    Number.isInteger(requestedStep) &&
    requestedStep >= 1 &&
    requestedStep <= stageCount
      ? requestedStep
      : (record?.step ?? 0);
  const studyIds = isCoach ? listStudyIds(access) : [];
  const currentDay = today();
  const inDomain = listModules(access).filter(
    (item) => item.domain.id === lesson.domain.id,
  );
  const position = inDomain.findIndex((item) => item.id === lesson.id);

  return (
    <>
      <DemoStrip />
      <SessionWorkspace
        key={`${lesson.id}-${record?.id ?? "reading"}`}
        projectSlug={slug}
        module={lesson}
        trend={
          hasTrend(lesson.domain.slug)
            ? demoTrend(
                lesson.domain.slug,
                record?.studyId ?? "example",
                record?.date ?? currentDay,
              )
            : null
        }
        recording={
          isCoach
            ? {
                projectSlug: slug,
                moduleId: lesson.id,
                coachName: access.user.name,
                studyIds,
                suggestedStudyId:
                  studyIds.find((id) => id === query.study) ?? "",
                today: currentDay,
                record,
              }
            : undefined
        }
        openDrafts={openDrafts}
        previous={inDomain[position - 1] ?? null}
        next={inDomain[position + 1] ?? null}
        initialStep={step}
        initialView={query.view === "handout" ? "handout" : "guide"}
        exitPath={record ? `/projects/${slug}` : manualPath}
      />
    </>
  );
}

function SessionUnavailable({
  slug,
  isCoach,
}: {
  slug: string;
  isCoach: boolean;
}) {
  return (
    <main id="main" className="page page-narrow stack">
      <h1>This session is not open</h1>
      <p>
        {isCoach
          ? "It may already be completed, or it belongs to another coach or module."
          : "Only the coach who started a session can open it."}
      </p>
      <p className="row">
        {isCoach && (
          <Link
            className="button button-primary"
            href={`/projects/${slug}/sessions`}
          >
            Open my session log
          </Link>
        )}
        <Link className="button" href={`/projects/${slug}`}>
          Project home
        </Link>
      </p>
    </main>
  );
}
