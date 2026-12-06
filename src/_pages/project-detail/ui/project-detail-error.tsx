"use client";

import type { ErrorInfo } from "next/error";

import styles from "./project-detail-status.module.css";

export function ProjectDetailError({ retry }: ErrorInfo) {
  return (
    <main className={styles.status}>
      <p role="alert">프로젝트를 불러오지 못했습니다.</p>
      <button onClick={() => retry()} className={styles.action}>
        다시 시도
      </button>
    </main>
  );
}
