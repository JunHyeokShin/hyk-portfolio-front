import Link from "next/link";

import styles from "./status.module.css";

type StatusAction = { label: string; href: string } | { label: string; onClick: () => void };

export function Status({
  role,
  message,
  action,
}: {
  role: "status" | "alert";
  message: string;
  action?: StatusAction;
}) {
  return (
    <div className={styles.status}>
      <p role={role}>{message}</p>
      {action && <Action action={action} />}
    </div>
  );
}

function Action({ action }: { action: StatusAction }) {
  if ("href" in action) {
    return (
      <Link href={action.href} className={styles.action}>
        {action.label}
      </Link>
    );
  }
  return (
    <button type="button" onClick={() => action.onClick()} className={styles.action}>
      {action.label}
    </button>
  );
}
