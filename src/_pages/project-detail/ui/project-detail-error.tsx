"use client";

import type { ErrorInfo } from "next/error";

import { Status } from "@/shared/ui/status";

export function ProjectDetailError({ retry }: ErrorInfo) {
  return (
    <main>
      <Status role="alert" message="프로젝트를 불러오지 못했습니다." action={{ label: "다시 시도", onClick: retry }} />
    </main>
  );
}
