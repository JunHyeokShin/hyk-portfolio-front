import { Status } from "@/shared/ui/status";

export function ProjectDetailLoading() {
  return (
    <main>
      <Status role="status" message="불러오는 중..." />
    </main>
  );
}
