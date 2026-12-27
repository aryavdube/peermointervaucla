"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Menu } from "@/components/Menu";
import { signOutAction, switchAccount } from "../account/actions";
import styles from "./Shell.module.css";

export type AccountOption = { id: number; name: string; role: string };

type Props = { current: AccountOption; accounts: AccountOption[] };

export function AccountMenu({ current, accounts }: Props) {
  const path = usePathname();
  const query = useSearchParams().toString();
  const next = query ? `${path}?${query}` : path;

  return (
    <Menu
      align="right"
      label={
        <span className={styles.account}>
          <span className="visually-hidden">Account: </span>
          {current.name}
          <small>{current.role}</small>
        </span>
      }
    >
      <p className={styles.menuTitle}>Switch demo account</p>
      <form action={switchAccount}>
        <input type="hidden" name="next" value={next} />
        <ul className={styles.menuList}>
          {accounts.map((account) => (
            <li key={account.id}>
              <button
                name="userId"
                value={account.id}
                aria-current={account.id === current.id ? "true" : undefined}
              >
                {account.name}
                <small>{account.role}</small>
              </button>
            </li>
          ))}
        </ul>
      </form>
      <ul className={styles.menuList}>
        <li>
          <Link href="/demo">Presentation links</Link>
        </li>
        <li>
          <button type="button" onClick={() => signOutAction()}>
            Sign out
          </button>
        </li>
      </ul>
    </Menu>
  );
}
