import type { Metadata } from "next";

import { RevealText } from "@/shared/ui/reveal-text";

import styles from "./project-editor-page.module.css";
import { ProjectForm } from "./project-form";

export const metadata: Metadata = {
  title: "New Project",
};

export function ProjectWritePage() {
  return (
    <main>
      <h1 className={styles.title}>
        <RevealText>New Project</RevealText>
      </h1>
      <ProjectForm />
    </main>
  );
}
