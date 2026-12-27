import type { Metadata } from "next";
import Link from "next/link";
import { CoachHome } from "@/features/projects/CoachHome";
import { StaffHome } from "@/features/projects/StaffHome";
import { can } from "@/lib/access";
import { requireAccess } from "@/lib/request";

type Props = { params: Promise<{ project: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const access = await requireAccess((await params).project, "view");
  return { title: access.project.name };
}

export default async function ProjectHomePage({ params }: Props) {
  const access = await requireAccess((await params).project, "view");
  const { project, role } = access;
  const isCoach = can(role, "logSessions");

  return (
    <>
      <div className="page-head">
        <div>
          <h1>{project.name}</h1>
          <p>{project.description}</p>
        </div>
        {isCoach && (
          <Link
            className="button"
            href={`/projects/${project.slug}/sessions/new`}
          >
            Log a past session
          </Link>
        )}
      </div>
      {isCoach ? <CoachHome access={access} /> : <StaffHome access={access} />}
    </>
  );
}
