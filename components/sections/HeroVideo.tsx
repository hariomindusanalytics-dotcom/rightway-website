"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { onIntroDone } from "@/components/layout/Preloader";

/*
 * Hero film ("blank to brand"): a lime scanner ring turns a plain carton into a finished one, then it fades
 * back to blank. The clip is pre-crossfaded so `loop` is seamless, and its backdrop is graded to pure white,
 * so `mix-blend-mode: multiply` drops it out against the hero's cream + dieline background. The radial mask
 * feathers the edges in case a browser composites the video without blending.
 * Reduced motion, or autoplay being refused (e.g. iOS Low Power Mode), shows the finished-carton still instead.
 * Source files: public/videos/hero-carton-*.{webm,mp4} (1080 for desktop, 720 for phones), built from the
 * client's 16:9 clip by scripts/process_hero_video.py (crop, watermark removal, white backdrop, loop, encodes).
 */
const SRC = "/videos/hero-carton";
const layer =
  "pointer-events-none absolute inset-0 size-full mix-blend-multiply [mask-image:radial-gradient(closest-side,#000_70%,transparent)]";

const REDUCED = "(prefers-reduced-motion: reduce)";
const subscribeReduced = (cb: () => void) => {
  const m = window.matchMedia(REDUCED);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};

export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const reduced = useSyncExternalStore(subscribeReduced, () => window.matchMedia(REDUCED).matches, () => false);
  const [blocked, setBlocked] = useState(false);
  const still = reduced || blocked;

  useEffect(() => {
    const v = ref.current;
    if (!v || reduced) return;
    // React sets `muted` as a property only; autoplay policies need it before play().
    v.muted = true;

    let started = false;
    let visible = true;
    const play = () => {
      if (!started || !visible) return;
      v.play().catch((e: DOMException) => {
        if (e.name === "NotAllowedError") setBlocked(true);
      });
    };

    // Begin on the blank carton the moment the stage is revealed (after the opening animation).
    const off = onIntroDone(() => {
      started = true;
      v.currentTime = 0;
      play();
    });

    // Don't decode frames while the hero is off-screen.
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) play();
      else v.pause();
    });
    io.observe(v);

    return () => {
      off();
      io.disconnect();
    };
  }, [reduced]);

  if (still) {
    return (
      <Image data-hero-reveal src={`${SRC}-still.webp`} alt="" aria-hidden fill sizes="(min-width: 1024px) 620px, 100vw" className={`${layer} object-cover`} />
    );
  }

  return (
    <video
      ref={ref}
      data-hero-reveal
      aria-hidden
      tabIndex={-1}
      muted
      loop
      playsInline
      preload="auto"
      disablePictureInPicture
      disableRemotePlayback
      poster={`${SRC}-poster.webp`}
      className={`${layer} object-cover`}
    >
      <source src={`${SRC}-1080.webm`} type="video/webm" media="(min-width: 768px)" />
      <source src={`${SRC}-1080.mp4`} type="video/mp4" media="(min-width: 768px)" />
      <source src={`${SRC}-720.webm`} type="video/webm" />
      <source src={`${SRC}-720.mp4`} type="video/mp4" />
    </video>
  );
}
