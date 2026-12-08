import type { Metadata } from "next";

import { Status } from "@/shared/ui/status";

export const metadata: Metadata = {
  title: "Project Not Found",
};

export function ProjectNotFound() {
  return (
    <main>
      <Status
        role="alert"
        message="프로젝트를 찾을 수 없습니다."
        action={{ label: "목록으로 돌아가기", href: "/projects" }}
      />
    </main>
  );
}
