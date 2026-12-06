import styles from "./project-detail-status.module.css";

export function ProjectDetailLoading() {
  return (
    <main className={styles.status}>
      <p role="status">불러오는 중...</p>
    </main>
  );
}
