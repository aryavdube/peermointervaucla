import styles from "@/features/sessions/Sessions.module.css";

export function Totals({ items }: { items: [label: string, value: number][] }) {
  return (
    <dl className={styles.totals}>
      {items.map(([label, value]) => (
        <div key={label} style={{ display: "contents" }}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
