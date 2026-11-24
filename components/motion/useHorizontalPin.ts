"use client";

import type { RefObject } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";

/**
 * Pins `section` and scrolls `track` horizontally while the user scrolls vertically (desktop only).
 * Below 1024px — or with reduced motion — the track stays a native swipeable row.
 * `onProgress` receives 0..1 for linked effects (progress bars, active step, etc).
 */
export function useHorizontalPin(
  section: RefObject<HTMLElement | null>,
  track: RefObject<HTMLElement | null>,
  onProgress?: (p: number) => void,
) {
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const t = track.current!;
        const distance = () => Math.max(0, t.scrollWidth - t.clientWidth);
        gsap.to(t, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            onUpdate: (self) => onProgress?.(self.progress),
          },
        });
        return () => ScrollTrigger.refresh();
      });
      return () => mm.revert();
    },
    { scope: section },
  );
}
