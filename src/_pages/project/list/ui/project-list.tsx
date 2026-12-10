"use client";

import { useSuspenseInfiniteQuery } from "@tanstack/react-query";

import { projectQueries } from "@/shared/api";
import { Status } from "@/shared/ui/status";

import { ProjectCard } from "./project-card";
import styles from "./project-list.module.css";

const EAGER_THUMBNAIL_COUNT = 4;

export function ProjectList() {
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isFetchNextPageError } = useSuspenseInfiniteQuery(
    projectQueries.list(),
  );
  const projects = data.pages.flatMap((page) => page.content);

  return (
    <>
      <ul role="list" className={styles.list}>
        {projects.map((project, index) => (
          <li key={project.slug}>
            <ProjectCard project={project} loading={index < EAGER_THUMBNAIL_COUNT ? "eager" : undefined} />
          </li>
        ))}
      </ul>
      {isFetchNextPageError && !isFetchingNextPage ? (
        <Status
          role="alert"
          message="Failed to load more projects."
          action={{ label: "Try again", onClick: fetchNextPage }}
        />
      ) : (
        hasNextPage && (
          <button onClick={() => fetchNextPage()} disabled={isFetchingNextPage}>
            {isFetchingNextPage ? "Loading..." : "Load more"}
          </button>
        )
      )}
    </>
  );
}
