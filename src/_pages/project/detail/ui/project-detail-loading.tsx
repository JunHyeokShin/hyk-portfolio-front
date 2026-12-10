import { Status } from "@/shared/ui/status";

export function ProjectDetailLoading() {
  return (
    <main>
      <Status role="status" message="Loading..." />
    </main>
  );
}
