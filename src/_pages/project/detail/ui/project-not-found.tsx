import type { Metadata } from "next";

import { Status } from "@/shared/ui/status";

export const metadata: Metadata = {
  title: "Project Not Found",
};

export function ProjectNotFound() {
  return (
    <main>
      <Status role="alert" message="Project not found." action={{ label: "Back to list", href: "/" }} />
    </main>
  );
}
