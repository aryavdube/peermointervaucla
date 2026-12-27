import Link from "next/link";
import { headers } from "next/headers";
import { AccountTable } from "@/features/account/AccountTable";
import { TopBar } from "@/features/shell/TopBar";
import { currentUser } from "@/lib/request";
import { safeNextPath } from "@/lib/paths";

export const metadata = { title: "No access" };

export default async function Forbidden() {
  const user = await currentUser();
  const path = safeNextPath((await headers()).get("x-request-path"));
  return (
    <>
      {user && <TopBar user={user} />}
      <main id="main" className="page page-narrow stack">
        <h1>Your role does not include this page</h1>
        <p>
          {user ? `${user.name} is signed in. ` : ""}Access depends on the role
          each person has in a project. The role was checked before the page
          opened, and no project data was shown.
        </p>
        <p>
          <Link href="/projects">Go to your projects</Link>
        </p>
        <h2>Continue with another demo account</h2>
        <AccountTable next={path} />
      </main>
    </>
  );
}
