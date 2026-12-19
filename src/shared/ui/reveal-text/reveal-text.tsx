"use client";

import { SplitText } from "gsap/SplitText";
import { useRef, type ReactNode } from "react";

import { gsap, useGSAP } from "@/shared/lib/gsap";

import styles from "./reveal-text.module.css";

gsap.registerPlugin(SplitText);

export function RevealText({ children }: { children: ReactNode }) {
  const textRef = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      SplitText.create(textRef.current, {
        type: "lines words chars",
        mask: "lines",
        autoSplit: true,
        onSplit(self) {
          self.words.forEach(preserveKerning);
          return gsap.from(self.chars, {
            yPercent: 100,
            duration: 0.5,
            ease: "power2.out",
            stagger: 0.02,
            onComplete: () => self.revert(),
          });
        },
      });

      gsap.set(textRef.current, { opacity: 1 });
    });
  });

  return (
    <span className={styles.text} ref={textRef}>
      {children}
    </span>
  );
}

function preserveKerning(word: Element) {
  const chars = [...word.children].filter((char) => char instanceof HTMLElement);
  const measurer = document.createElement("span");
  measurer.style.cssText = "position: absolute; visibility: hidden; white-space: nowrap;";
  word.appendChild(measurer);

  const measure = (text: string) => {
    measurer.textContent = text;
    return measurer.getBoundingClientRect().width;
  };
  const fontSize = parseFloat(getComputedStyle(word).fontSize);

  chars.forEach((char, i) => {
    const next = chars[i + 1];
    if (!next) return;

    const pair = (char.textContent ?? "") + (next.textContent ?? "");
    const kerning = measure(pair) - measure(char.textContent ?? "") - measure(next.textContent ?? "");
    char.style.marginInlineEnd = `${kerning / fontSize}em`;
  });

  measurer.remove();
}
