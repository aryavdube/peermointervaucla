import type { Metadata } from "next";
import { AccountTable } from "@/features/account/AccountTable";
import { DemoStrip } from "@/features/shell/TopBar";
import styles from "@/features/account/Account.module.css";
import { demoEnabled } from "@/lib/access";
import { refreshCopy } from "@/lib/shared-copy";
import { primaryProject, safeNextPath } from "@/lib/paths";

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
      <main id="main">
        <div className={styles.band}>
          <div>
            <h1>Peer coaching for Mobile Monitoring</h1>
            <p>
              One call every two weeks, for about nine months. Coaches work
              through a manual with each Veteran, one session at a time.
            </p>
          </div>
        </div>
        <div className={`page ${styles.sheet}`}>
          <section className="section stack">
            <h2>Choose a demo account</h2>
            {demoEnabled() ? (
              <AccountChoice next={next} />
            ) : (
              <p className="notice notice-warning">
                Demo accounts are turned off on this server. To run the demo in
                a private environment, set DEMO_ENABLED=1 and restart.
              </p>
            )}
          </section>
          <section className="section">
            <h2>Three manuals</h2>
            <ul className={styles.manuals}>
              {manuals.map((name) => (
                <li key={name}>
                  <strong>{name}</strong>
                  <div className={styles.ticks} aria-hidden="true">
                    {Array.from({ length: sessionsPerManual }, (_, index) => (
                      <i
                        key={index}
                        className={
                          milestones.includes(index + 1)
                            ? styles.tall
                            : undefined
                        }
                      />
                    ))}
                  </div>
                </li>
              ))}
            </ul>
            <p className="small muted" style={{ marginTop: 12 }}>
              Nineteen sessions in each. Tall marks are the two reviews and the
              final plan.
            </p>
          </section>
        </div>
      </main>
    </>
  );
}

function AccountChoice({ next }: { next: string }) {
  const hasDestination = next !== `/projects/${primaryProject}`;
  return (
    <>
      <p className="muted">
        There is no password, because this is not real authentication. Each
        account opens the workspace its role would see. Do not enter real
        participant information anywhere in this demo.
      </p>
      {hasDestination && (
        <p>
          After signing in you will go to <strong>{next}</strong>
        </p>
      )}
      <AccountTable next={next} />
    </>
  );
}
