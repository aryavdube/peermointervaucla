"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavigationLink } from "./navigation";
import styles from "./Shell.module.css";

export function NavLinks({ links }: { links: NavigationLink[] }) {
  const path = usePathname();
  const [home] = links;

  function isCurrent(link: NavigationLink) {
    if (link === home) return path === link.href;
    return path === link.href || path.startsWith(`${link.href}/`);
  }

  return (
    <nav className={styles.nav} aria-label="Project">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          aria-current={isCurrent(link) ? "page" : undefined}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
