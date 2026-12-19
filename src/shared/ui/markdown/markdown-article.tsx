"use client";

import { useRef, type ReactNode } from "react";

import { gsap, useGSAP } from "@/shared/lib/gsap";

import styles from "./markdown.module.css";

export function MarkdownArticle({ children }: { children: ReactNode }) {
  const articleRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(":scope > :not(h1)", { opacity: 0 }, { opacity: 1, delay: 0.3, duration: 0.5, ease: "power1.out" });
      });
    },
    { scope: articleRef },
  );

  return (
    <article className={styles.markdown} ref={articleRef}>
      {children}
    </article>
  );
}
