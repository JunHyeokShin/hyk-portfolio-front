"use client";

import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";
import { useLenis } from "lenis/react";
import Link from "next/link";
import { useRef, useState } from "react";

import { gsap, useGSAP } from "@/shared/lib/gsap";

import styles from "./speed-dial.module.css";

gsap.registerPlugin(MorphSVGPlugin);

export function SpeedDial() {
  const [isOpen, setIsOpen] = useState(false);
  const lenis = useLenis();

  return (
    <div
      className={styles.speedDial}
      data-open={isOpen}
      onPointerLeave={(e) => e.pointerType === "mouse" && setIsOpen(false)}
    >
      <button
        className={styles.button}
        type="button"
        title="Menu"
        aria-expanded={isOpen}
        onPointerEnter={(e) => e.pointerType === "mouse" && setIsOpen(true)}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <MenuIcon className={styles.icon} isOpen={isOpen} />
      </button>
      <div className={styles.actions} onClick={() => setIsOpen(false)}>
        <Link className={styles.button} href="/" title="Home">
          <HomeIcon className={styles.icon} />
        </Link>
        {/* <Link className={styles.button} href="/blog" title="Blog">
          <BlogIcon className={styles.icon} />
        </Link> */}
        <button className={styles.button} type="button" title="Scroll to top" onClick={() => lenis?.scrollTo(0)}>
          <ArrowUpIcon className={styles.icon} />
        </button>
      </div>
    </div>
  );
}

const MENU_PATH = "M4 5h16M4 12h16M4 19h16";
const CLOSE_PATH = "M6 6l12 12M12 12h0M6 18 18 6";

function MenuIcon({ className, isOpen }: { className?: string; isOpen: boolean }) {
  const pathRef = useRef<SVGPathElement>(null);

  useGSAP(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    gsap.to(pathRef.current, {
      morphSVG: { shape: isOpen ? CLOSE_PATH : MENU_PATH, map: "complexity" },
      duration: reducedMotion ? 0 : 0.2,
      ease: "power2.out",
      overwrite: true,
    });
  }, [isOpen]);

  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={MENU_PATH} ref={pathRef} />
    </svg>
  );
}

function HomeIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
      <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    </svg>
  );
}

function BlogIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
      <path d="M7 11h10" />
      <path d="M7 15h6" />
      <path d="M7 7h8" />
    </svg>
  );
}

function ArrowUpIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 3h14" />
      <path d="m18 13-6-6-6 6" />
      <path d="M12 7v14" />
    </svg>
  );
}
