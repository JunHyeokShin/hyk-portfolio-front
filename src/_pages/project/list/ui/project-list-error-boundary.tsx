"use client";

import { catchError, type ErrorInfo } from "next/error";

import { Status } from "@/shared/ui/status";

function ProjectListErrorFallback(_props: object, { retry }: ErrorInfo) {
  return <Status role="alert" message="Failed to load projects." action={{ label: "Try again", onClick: retry }} />;
}

export const ProjectListErrorBoundary = catchError(ProjectListErrorFallback);
