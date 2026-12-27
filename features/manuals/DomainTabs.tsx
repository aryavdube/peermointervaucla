import Link from "next/link";
import type { Domain } from "@/lib/types";
import styles from "./Library.module.css";

type Props = { projectSlug: string; domains: Domain[]; current?: string };

export function DomainTabs({ projectSlug, domains, current }: Props) {
  const base = `/projects/${projectSlug}/manuals`;
  return (
    <nav className={styles.tabs} aria-label="Manuals">
      <Link href={base} aria-current={current ? undefined : "page"}>
        All manuals
      </Link>
      {domains.map((domain) => (
        <Link
          key={domain.slug}
          href={`${base}/${domain.slug}`}
          aria-current={domain.slug === current ? "page" : undefined}
        >
          {domain.name}
        </Link>
      ))}
    </nav>
  );
}
