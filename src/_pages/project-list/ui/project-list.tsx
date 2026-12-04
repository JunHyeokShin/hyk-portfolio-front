"use client";

import { useSuspenseInfiniteQuery } from "@tanstack/react-query";

import { projectQueries } from "@/shared/api";

import { ProjectCard } from "./project-card";
import styles from "./project-list.module.css";

// grid-template-columns
const EAGER_THUMBNAIL_COUNT = 2;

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
      {isFetchNextPageError && !isFetchingNextPage && <p role="alert">failed to load more projects</p>}
      {hasNextPage && (
        <button onClick={() => fetchNextPage()} disabled={isFetchingNextPage}>
          {isFetchingNextPage ? "loading..." : isFetchNextPageError ? "try again" : "load more"}
        </button>
      )}
    </>
  );
}
