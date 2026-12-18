"use client";

import "lenis/dist/lenis.css";

import { ReactLenis, useLenis, type LenisRef } from "lenis/react";
import { useEffect, useRef } from "react";

import { gsap, ScrollTrigger } from "@/shared/lib/gsap";

export function SmoothScroll() {
  const lenisRef = useRef<LenisRef>(null);

  useEffect(() => {
    function update(time: number) {
      lenisRef.current?.lenis?.raf(time * 1000);
    }

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    return () => gsap.ticker.remove(update);
  }, []);

  useLenis(ScrollTrigger.update);

  return (
    <ReactLenis
      root
      options={{
        allowNestedScroll: true,
        anchors: true,
        autoRaf: false,
        virtualScroll: ({ event }) => !event.shiftKey,
      }}
      ref={lenisRef}
    />
  );
}
