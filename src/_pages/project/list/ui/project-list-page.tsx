import { dehydrate, HydrationBoundary, QueryClient } from "@tanstack/react-query";
import { Suspense } from "react";

import { projectQueries } from "@/shared/api";
import { Header } from "@/shared/ui/header";
import { KonamiShortcut } from "@/shared/ui/konami-shortcut";
import { Status } from "@/shared/ui/status";

import { ProjectList } from "./project-list";
import { ProjectListErrorBoundary } from "./project-list-error-boundary";
import styles from "./project-list-page.module.css";

export function ProjectListPage() {
  return (
    <div className={styles.page}>
      <KonamiShortcut href="/projects/new" />
      <Header />
      <main>
        <ProjectListErrorBoundary>
          <Suspense fallback={<Status role="status" message="Loading..." />}>
            <PrefetchedProjectList />
          </Suspense>
        </ProjectListErrorBoundary>
      </main>
    </div>
  );
}

async function PrefetchedProjectList() {
  const queryClient = new QueryClient();
  await queryClient.infiniteQuery(projectQueries.list());

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <ProjectList />
    </HydrationBoundary>
  );
}
