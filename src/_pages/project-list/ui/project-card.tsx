"use client";

import Image, { type ImageProps } from "next/image";
import Link from "next/link";
import { useState } from "react";

import type { ProjectSummaryResponse } from "@/shared/api";

import defaultThumbnail from "./default-thumbnail.webp";
import styles from "./project-card.module.css";

// next.config.ts의 images.remotePatterns와 같은 기준이어야 함
const OPTIMIZABLE_IMAGE_BASE_URL = new URL("/resources/", process.env.NEXT_PUBLIC_API_URL).href;

export function ProjectCard({
  project,
  loading,
}: {
  project: ProjectSummaryResponse;
  loading?: ImageProps["loading"];
}) {
  const { slug, title, thumbnail, description } = project;
  const [failed, setFailed] = useState(false);

  const src = thumbnail && !failed ? thumbnail : defaultThumbnail;
  const unoptimized = typeof src === "string" && !src.startsWith(OPTIMIZABLE_IMAGE_BASE_URL);

  return (
    <Link href={`/projects/${slug}`} className={styles.card}>
      <div className={styles.thumbnail}>
        <Image
          src={src}
          alt=""
          fill
          sizes="(max-width: 50rem) 100vw, 50vw"
          onError={() => setFailed(true)}
          loading={loading}
          unoptimized={unoptimized}
        />
      </div>
      <div className={styles.body}>
        <h2 className={styles.title}>{title}</h2>
        {description && <p className={styles.description}>{description}</p>}
      </div>
    </Link>
  );
}
