"use client";

import type { ErrorInfo } from "next/error";

import { Status } from "@/shared/ui/status";

export function ProjectDetailError({ retry }: ErrorInfo) {
  return (
    <main>
      <Status role="alert" message="Failed to load the project." action={{ label: "Try again", onClick: retry }} />
    </main>
  );
}
