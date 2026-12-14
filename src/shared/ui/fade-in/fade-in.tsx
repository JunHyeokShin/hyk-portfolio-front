"use client";

import { useRef, type ReactNode } from "react";

import { gsap, useGSAP } from "@/shared/lib/gsap";

import styles from "./fade-in.module.css";

export function FadeIn({ children }: { children: ReactNode }) {
  const wrapperRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(":scope > *", { opacity: 0 }, { opacity: 1, duration: 1.5, ease: "power1.out" });
      });
    },
    { scope: wrapperRef },
  );

  return (
    <span className={styles.wrapper} ref={wrapperRef}>
      {children}
    </span>
  );
}
