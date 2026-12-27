import Link from "next/link";
import styles from "@/features/sessions/Sessions.module.css";
import type { Domain, ModuleSummary } from "@/lib/types";

type Props = {
  projectSlug: string;
  domains: Domain[];
  modules: ModuleSummary[];
};

export function ManualLinks({ projectSlug, domains, modules }: Props) {
  return (
    <ul className={styles.manuals}>
      {domains.map((domain) => {
        const inDomain = modules.filter((item) => item.domain.id === domain.id);
        const published = inDomain.filter((item) => item.published).length;
        return (
          <li key={domain.id}>
            <Link href={`/projects/${projectSlug}/manuals/${domain.slug}`}>
              <span>
                {domain.name}
                <small>
                  {inDomain.length} modules, {published} published
                </small>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
