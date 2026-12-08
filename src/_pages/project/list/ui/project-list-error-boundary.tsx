"use client";

import { catchError, type ErrorInfo } from "next/error";

import { Status } from "@/shared/ui/status";

function ProjectListErrorFallback(_props: object, { retry }: ErrorInfo) {
  return (
    <Status
      role="alert"
      message="프로젝트 목록을 불러오지 못했습니다."
      action={{ label: "다시 시도", onClick: retry }}
    />
  );
}

export const ProjectListErrorBoundary = catchError(ProjectListErrorFallback);
