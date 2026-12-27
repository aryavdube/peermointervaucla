import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { SubmitButton } from "@/components/ActionForm";
import { signInAs } from "@/features/account/actions";
import { DemoStrip, TopBar } from "@/features/shell/TopBar";
import { demoEnabled } from "@/lib/access";
import { currentUser } from "@/lib/request";

export const metadata: Metadata = { title: "Presentation links" };
export const dynamic = "force-dynamic";

const base = "/projects/mobile-monitoring";
const jordan = { id: 1, name: "Jordan Lee", role: "Coach" };
const avery = { id: 3, name: "Avery Patel", role: "Investigator" };
const casey = { id: 4, name: "Casey Brooks", role: "Content editor" };
const taylor = { id: 5, name: "Taylor Chen", role: "Site administrator" };

/** In presentation order. "Access" lists every role that can open the page. */
const screens = [
  {
    title: "Coach caseload",
    path: base,
    account: jordan,
    access: "Any member",
    note: "Resume the open draft for MM-1042.",
  },
  {
    title: "Manual library",
    path: `${base}/manuals`,
    account: jordan,
    access: "Any member",
    note: "All 57 modules on one page.",
  },
  {
    title: "Stress Management",
    path: `${base}/manuals/stress-management`,
    account: jordan,
    access: "Any member",
    note: "19 sessions with reviews marked.",
  },
  {
    title: "Sleep",
    path: `${base}/manuals/sleep`,
    account: jordan,
    access: "Any member",
    note: "19 sessions.",
  },
  {
    title: "Physical Activity",
    path: `${base}/manuals/physical-activity`,
    account: jordan,
    access: "Any member",
    note: "19 sessions.",
  },
  {
    title: "Module 4, Breathing & Grounding",
    path: `${base}/manuals/stress-management/04`,
    account: jordan,
    access: "Any member",
    note: "Opens on the preparation page.",
  },
  {
    title: "Module 4, 3-2-1 exercise",
    path: `${base}/manuals/stress-management/04?step=3`,
    account: jordan,
    access: "Any member",
    note: "Opens on step 3.",
  },
  {
    title: "Module 4, Veteran handout",
    path: `${base}/manuals/stress-management/04?view=handout`,
    account: jordan,
    access: "Any member",
    note: "Open the PDF window from here.",
  },
  {
    title: "Session log",
    path: `${base}/sessions`,
    account: jordan,
    access: "Coach",
    note: "Only the coach’s own records.",
  },
  {
    title: "Log a past session",
    path: `${base}/sessions/new`,
    account: jordan,
    access: "Coach",
    note: "Without opening the guide.",
  },
  {
    title: "Session report",
    path: `${base}/reports`,
    account: avery,
    access: "Investigator, administrator",
    note: "Filters stay in the address.",
  },
  {
    title: "Content table",
    path: `${base}/admin/modules`,
    account: casey,
    access: "Content editor, administrator",
    note: "Search, filter, add a module.",
  },
  {
    title: "Module 4 in the editor",
    path: `${base}/admin/modules/stress-management/04`,
    account: casey,
    access: "Content editor, administrator",
    note: "Edit, preview, publish, history.",
  },
  {
    title: "Media",
    path: `${base}/admin/media`,
    account: casey,
    access: "Content editor, administrator",
    note: "Uploaded PDFs and images.",
  },
  {
    title: "Members and study IDs",
    path: `${base}/admin/members`,
    account: taylor,
    access: "Site administrator",
    note: "Assign roles.",
  },
  {
    title: "Projects",
    path: "/projects",
    account: taylor,
    access: "Any account",
    note: "Administrators can create one.",
  },
];

export default async function DemoPage() {
  // The sign-in page explains that demo accounts are turned off.
  if (!demoEnabled()) redirect("/login");
  const user = await currentUser();
  return (
    <>
      {user ? <TopBar user={user} /> : <DemoStrip />}
      <main id="main" className="page">
        <div className="page-head">
          <div>
            <h1>Presentation links</h1>
            <p>
              Every link works on its own and after a refresh. Use the button to
              sign in as the right account and go straight to the screen. A link
              never grants access by itself.
            </p>
          </div>
        </div>
        <table className="table table-stack">
          <thead>
            <tr>
              <th>Screen</th>
              <th>Who can open it</th>
              <th>Address</th>
              <th>
                <span className="visually-hidden">Open</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {screens.map((screen) => (
              <tr key={screen.path}>
                <td>
                  <Link className="table-title" href={screen.path}>
                    {screen.title}
                  </Link>
                  <div className="small muted">{screen.note}</div>
                </td>
                <td data-label="Access">{screen.access}</td>
                <td data-label="Address" className="small">
                  {screen.path}
                </td>
                <td className="actions">
                  <form action={signInAs}>
                    <input
                      type="hidden"
                      name="userId"
                      value={screen.account.id}
                    />
                    <input type="hidden" name="next" value={screen.path} />
                    <SubmitButton className="button" pendingLabel="Opening…">
                      Open as {screen.account.name}
                    </SubmitButton>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </main>
    </>
  );
}
