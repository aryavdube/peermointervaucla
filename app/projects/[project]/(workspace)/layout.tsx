import { TopBar } from "@/features/shell/TopBar";
import { requireAccess } from "@/lib/request";

export default async function WorkspaceLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ project: string }>;
}) {
  const access = await requireAccess((await params).project, "view");
  return (
    <>
      <TopBar user={access.user} access={access} />
      <main id="main" className="page">
        {children}
      </main>
    </>
  );
}
