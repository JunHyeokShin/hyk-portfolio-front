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
          message="프로젝트를 더 불러오지 못했습니다."
          action={{ label: "다시 시도", onClick: fetchNextPage }}
        />
      ) : (
        hasNextPage && (
          <button onClick={() => fetchNextPage()} disabled={isFetchingNextPage}>
            {isFetchingNextPage ? "불러오는 중..." : "더 보기"}
          </button>
        )
      )}
    </>
  );
}
