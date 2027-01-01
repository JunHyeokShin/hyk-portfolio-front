import type { ReactNode } from "react";

import styles from "./field.module.css";

export function Field({
  id,
  label,
  error,
  action,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div>
      <label className={styles.label} htmlFor={id}>
        {label}
        {error && <span role="alert"> — {error}</span>}
      </label>
      <div className={styles.control}>
        {children}
        {action && <div className={styles.action}>{action}</div>}
      </div>
    </div>
  );
}
