import type { Metadata } from "next";
import styles from "@/features/account/Login.module.css";
import { RoleButtons } from "@/features/account/RoleButtons";
import { DemoStrip } from "@/features/shell/TopBar";
import { demoEnabled } from "@/lib/access";
import { safeNextPath } from "@/lib/paths";
import { refreshCopy } from "@/lib/shared-copy";

export const metadata: Metadata = { title: "Sign in" };
export const dynamic = "force-dynamic";

const manuals = ["Stress Management", "Sleep", "Physical Activity"];
const sessionsPerManual = 19;
const milestones = [7, 13, 19];

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const next = safeNextPath((await searchParams).next);
  await refreshCopy();

  return (
    <>
      <DemoStrip />
      <main id="main" className={styles.login}>
        <div className={styles.about}>
          <div>
            <h1>Peer coaching for Mobile Monitoring</h1>
            <p>
              One call every two weeks, for about nine months. Coaches work
              through a manual with each Veteran, one session at a time.
            </p>
          </div>
          <ul className={styles.manuals}>
            {manuals.map((name) => (
              <li key={name}>
                <span>{name}, 19 sessions</span>
                <div className={styles.marks} aria-hidden="true">
                  {Array.from({ length: sessionsPerManual }, (_, index) => (
                    <i
                      key={index}
                      className={
                        milestones.includes(index + 1) ? styles.tall : undefined
                      }
                    />
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>
        <section className={styles.choose}>
          <h2>Sign in</h2>
          {demoEnabled() ? (
            <>
              <p className="muted">Choose a role to open its workspace.</p>
              <RoleButtons next={next} />
              <p className="small muted">
                This demo has no passwords and the people are fictional. Do not
                enter real participant information.
              </p>
            </>
          ) : (
            <p className="notice notice-warning">
              Demo accounts are turned off on this server. To run the demo in a
              private environment, set DEMO_ENABLED=1 and restart.
            </p>
          )}
        </section>
      </main>
    </>
  );
}
