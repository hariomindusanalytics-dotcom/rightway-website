"use client";

import { useEffect } from "react";
import { gsap, ScrollTrigger, SplitText, prefersReducedMotion } from "@/lib/gsap";

/**
 * Declarative scroll reveals, so section components can stay server components:
 *   data-reveal="up|fade|left|right|scale"  (+ data-reveal-delay="0.2")
 *   data-reveal-stagger                      animates direct children in sequence
 *   data-split                               heading reveals line by line
 *   data-count="500"                         number counts up when visible
 *   data-parallax="0.12"                     element drifts while scrolling (fraction of its height)
 *
 * Render it as the LAST child of every page: its effect then runs only after the page's
 * content has hydrated, so DOM changes (e.g. SplitText) never cause hydration mismatches.
 * Under React Activity the effect is cleaned up when the route is hidden and re-run when shown.
 */
export function PageReveals() {
  useEffect(() => {
    const root = document.documentElement;
    if (prefersReducedMotion()) {
      root.classList.remove("js-motion");
      return;
    }
    let ctx: gsap.Context | undefined;
    let raf = requestAnimationFrame(() => {
      raf = requestAnimationFrame(() => {
        try {
          ctx = gsap.context(buildReveals);
          ScrollTrigger.refresh();
        } catch (err) {
          console.error(err);
          root.classList.remove("js-motion");
        }
      });
    });
    return () => {
      cancelAnimationFrame(raf);
      ctx?.revert();
    };
  }, []);
  return null;
}

const visible = (el: Element) => (el as HTMLElement).offsetParent !== null || (el as HTMLElement).getClientRects().length > 0;

const FROM: Record<string, gsap.TweenVars> = {
  up: { y: 48 },
  fade: {},
  left: { x: -56 },
  right: { x: 56 },
  scale: { scale: 0.92 },
};

function buildReveals() {
  const start = "top 88%";

  gsap.utils.toArray<HTMLElement>("[data-reveal]").filter(visible).forEach((el) => {
    if (el.closest("[data-reveal-stagger]") && !el.hasAttribute("data-reveal-stagger")) return;
    const kind = el.dataset.reveal || "up";
    gsap.fromTo(
      el,
      { opacity: 0, ...FROM[kind] },
      {
        opacity: 1, x: 0, y: 0, scale: 1,
        duration: 1.2,
        delay: Number(el.dataset.revealDelay || 0),
        scrollTrigger: { trigger: el, start, once: true },
      },
    );
  });

  gsap.utils.toArray<HTMLElement>("[data-reveal-stagger]").filter(visible).forEach((parent) => {
    const items = Array.from(parent.children) as HTMLElement[];
    const kind = parent.dataset.revealStagger || "up";
    gsap.set(parent, { opacity: 1 });
    gsap.fromTo(
      items,
      { opacity: 0, ...FROM[kind] },
      {
        opacity: 1, x: 0, y: 0, scale: 1,
        duration: 1.1,
        stagger: 0.09,
        scrollTrigger: { trigger: parent, start, once: true },
      },
    );
  });

  gsap.utils.toArray<HTMLElement>("[data-split]").filter(visible).forEach((el) => {
    SplitText.create(el, {
      type: "lines",
      mask: "lines",
      autoSplit: true,
      linesClass: "split-line",
      onSplit(self) {
        gsap.set(el, { visibility: "visible" });
        return gsap.from(self.lines, {
          yPercent: 110,
          duration: 1.25,
          stagger: 0.1,
          ease: "expo.out",
          scrollTrigger: { trigger: el, start, once: true },
        });
      },
    });
  });

  gsap.utils.toArray<HTMLElement>("[data-count]").filter(visible).forEach((el) => {
    const target = Number(el.dataset.count);
    const obj = { v: 0 };
    el.textContent = "0";
    gsap.to(obj, {
      v: target,
      duration: 2.2,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 92%", once: true },
      onUpdate: () => (el.textContent = Math.round(obj.v).toLocaleString("en-IN")),
    });
  });

  gsap.utils.toArray<HTMLElement>("[data-parallax]").filter(visible).forEach((el) => {
    const amount = Number(el.dataset.parallax || 0.1) * 100;
    gsap.fromTo(
      el,
      { yPercent: -amount },
      {
        yPercent: amount,
        ease: "none",
        scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true },
      },
    );
  });
}
