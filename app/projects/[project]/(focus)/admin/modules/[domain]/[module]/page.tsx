import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ModuleEditor } from "@/features/editor/ModuleEditor";
import { DemoStrip } from "@/features/shell/TopBar";
import { today } from "@/lib/dates";
import { approvedVideoHosts, sampleVideoUrl } from "@/lib/media";
import { findModuleForEditing } from "@/lib/modules";
import { requireAccess } from "@/lib/request";
import { demoTrend, hasTrend } from "@/lib/trends";

type Props = {
  params: Promise<{ project: string; domain: string; module: string }>;
};

export const metadata: Metadata = { title: "Edit module" };

export default async function EditModulePage({ params }: Props) {
  const { project, domain, module: code } = await params;
  const access = await requireAccess(project, "editContent");
  const editable = /^\d{2,3}$/.test(code)
    ? findModuleForEditing(access, domain, Number(code))
    : null;
  if (!editable) notFound();

  return (
    <>
      <DemoStrip />
      <ModuleEditor
        key={editable.module.id}
        projectSlug={access.project.slug}
        userId={access.user.id}
        editable={editable}
        trend={hasTrend(domain) ? demoTrend(domain, "example", today()) : null}
        approvedVideoHosts={approvedVideoHosts()}
        sampleVideoUrl={sampleVideoUrl}
      />
    </>
  );
}
