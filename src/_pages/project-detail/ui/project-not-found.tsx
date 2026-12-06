import type { Metadata } from "next";
import Link from "next/link";

import styles from "./project-detail-status.module.css";

export const metadata: Metadata = {
  title: "Project Not Found",
};

export function ProjectNotFound() {
  return (
    <main className={styles.status}>
      <p role="alert">프로젝트를 찾을 수 없습니다.</p>
      <Link href="/projects" className={styles.action}>
        목록으로 돌아가기
      </Link>
    </main>
  );
}
