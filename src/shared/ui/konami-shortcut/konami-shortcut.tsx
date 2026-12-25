"use client";

import { useRouter } from "next/navigation";

import { useKeySequence } from "@/shared/lib/key-sequence";

const KONAMI_CODE = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "KeyB",
  "KeyA",
];

export function KonamiShortcut({ href }: { href: string }) {
  const router = useRouter();

  useKeySequence(KONAMI_CODE, () => router.push(href), { timeout: 3000 });

  return null;
}
