"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";

const LenisContext = createContext<() => Lenis | null>(() => null);
/** Returns a getter for the smooth-scroll instance; call it in effects or handlers. */
export const useLenis = () => useContext(LenisContext);

/**
 * Global motion layer: Lenis smooth scrolling, driven by the GSAP ticker so ScrollTrigger stays in sync.
 * Scroll reveals live in <PageReveals />, rendered at the end of each page.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const instance = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    instance.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    lenisRef.current = instance;
    return () => {
      gsap.ticker.remove(tick);
      instance.destroy();
      lenisRef.current = null;
    };
  }, []);

  // New route: jump to the top (Lenis keeps its own scroll position).
  useEffect(() => {
    if (lenisRef.current) lenisRef.current.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo(0, 0);
  }, [pathname]);

  const getLenis = useCallback(() => lenisRef.current, []);
  return <LenisContext.Provider value={getLenis}>{children}</LenisContext.Provider>;
}
