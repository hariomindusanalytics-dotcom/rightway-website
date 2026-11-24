"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

export const INTRO_EVENT = "rw:intro-done";

declare global {
  interface Window { __rwIntroDone?: boolean }
}

const finish = () => {
  if (window.__rwIntroDone) return;
  window.__rwIntroDone = true;
  window.dispatchEvent(new Event(INTRO_EVENT));
};

/** Calls `cb` once the preloader has cleared (immediately if it already has). */
export const onIntroDone = (cb: () => void) => {
  if (window.__rwIntroDone) {
    cb();
    return () => {};
  }
  window.addEventListener(INTRO_EVENT, cb, { once: true });
  return () => window.removeEventListener(INTRO_EVENT, cb);
};

/*
 * Opening story, drawn in one SVG: a blank sheet runs under the CMYK rollers and comes out printed,
 * gets die-cut, the waste drops away, the panels fold into a carton, and the Rightway logo lands on it.
 * On the home page the carton then flies into the hero's 3D stage.
 */

// Carton dieline geometry (SVG units): front panel at (X, Y), W × H, depth D.
const X = 470, Y = 255, W = 200, H = 230, D = 100;
// Folded depth as drawn in oblique projection.
const DX = 57, DY = 40;
const SHEET = { x: X - 90, y: Y - 140, w: W + D + 140, h: H + D + 140 + 40 };
const ROLLERS = { x: 270, w: 22, gap: 4 };
const PRINT_FROM = ROLLERS.x + 4 * ROLLERS.w + 3 * ROLLERS.gap + 2;
const ENTER = -1400;

type P = [number, number];
const pts = (...p: P[]) => p.map((q) => q.join(",")).join(" ");

/** A strip [u0, u1] of a panel hinged on a–b whose far edge is offset by `off`. */
const strip = (a: P, b: P, off: P, u0 = 0, u1 = 1) => {
  const o = (u: number): P => [off[0] * u, off[1] * u];
  const add = (p: P, d: P): P => [p[0] + d[0], p[1] + d[1]];
  return pts(add(a, o(u0)), add(a, o(u1)), add(b, o(u1)), add(b, o(u0)));
};

const hingeTop: [P, P] = [[X, Y], [X + W, Y]];
const hingeSide: [P, P] = [[X + W, Y], [X + W, Y + H]];

const panels = {
  top: { flat: strip(...hingeTop, [0, -D]), folded: strip(...hingeTop, [DX, -DY]) },
  topBand: { flat: strip(...hingeTop, [0, -D], 0.42, 0.56), folded: strip(...hingeTop, [DX, -DY], 0.42, 0.56) },
  side: { flat: strip(...hingeSide, [D, 0]), folded: strip(...hingeSide, [DX, -DY]) },
  sideBand: { flat: strip(...hingeSide, [D, 0], 0.38, 0.54), folded: strip(...hingeSide, [DX, -DY], 0.38, 0.54) },
  glue: {
    flat: pts([X, Y], [X, Y + H], [X - 40, Y + H - 15], [X - 40, Y + 15]),
    folded: pts([X, Y], [X, Y + H], [X, Y + H - 15], [X, Y + 15]),
  },
  bottom: {
    flat: pts([X, Y + H], [X + W, Y + H], [X + W - 15, Y + H + 60], [X + 15, Y + H + 60]),
    folded: pts([X, Y + H], [X + W, Y + H], [X + W - 15, Y + H], [X + 15, Y + H]),
  },
};

const cutPath = [
  `M${X} ${Y - D}`, `H${X + W}`, `V${Y}`, `H${X + W + D}`, `V${Y + H}`, `H${X + W}`,
  `L${X + W - 15} ${Y + H + 60}`, `H${X + 15}`, `L${X} ${Y + H}`,
  `L${X - 40} ${Y + H - 15}`, `V${Y + 15}`, `L${X} ${Y}`, "Z",
].join(" ");
const foldLines = `M${X} ${Y} H${X + W} V${Y + H} H${X} Z`;

const BOX_CENTER: P = [X + (W + DX) / 2, Y + (H - DY) / 2];
// Wordmark + tagline block on the front panel; `s` scales the logo's source pixels to SVG units.
const LOGO = { x: X + 18, y: Y + 138, w: 164, s: 164 / 790 };
const CMYK = ["#00aeef", "#ec008c", "#ffe600", "#231f20"];
const REG_MARKS: P[] = [[SHEET.x + 22, SHEET.y + 22], [SHEET.x + SHEET.w - 22, SHEET.y + 22], [SHEET.x + 22, SHEET.y + SHEET.h - 22], [SHEET.x + SHEET.w - 22, SHEET.y + SHEET.h - 22]];

export function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el || document.documentElement.classList.contains("intro-seen") || getComputedStyle(el).display === "none") {
        finish();
        return;
      }
      const q = gsap.utils.selector(el);
      const svg = el.querySelector("svg")!;
      const narrow = window.matchMedia("(max-width: 767px)").matches;
      if (narrow) svg.setAttribute("viewBox", "255 75 690 560");

      const spin = gsap.to(q("[data-roller-lines]"), { x: 8, duration: 0.18, ease: "none", repeat: -1 });

      const tl = gsap.timeline({ defaults: { ease: "power3.inOut" } });
      tlRef.current = tl;
      const fold = (sel: string, key: keyof typeof panels, at: number, duration = 0.55) =>
        tl.to(q(sel), { attr: { points: panels[key].folded }, duration, ease: "power2.inOut" }, at);

      tl.from(q("[data-rollers]"), { y: -60, opacity: 0, duration: 0.5, ease: "power3.out" }, 0)
        // Print pass
        .to(q("[data-sheet]"), { x: 0, duration: 1.45, ease: "power1.inOut" }, 0.1)
        .set(q("[data-blank]"), { opacity: 0 })
        .set(q("[data-print-zone]"), { attr: { "clip-path": "none" } })
        .to(q("[data-rollers]"), { y: -90, opacity: 0, duration: 0.45, ease: "power2.in", onComplete: () => { spin.kill(); } }, 1.35)
        // Die-cut, then the waste drops away
        .to(q("[data-cut]"), { strokeDashoffset: 0, duration: 0.6, ease: "power1.inOut" }, 1.5)
        .to(q("[data-crease]"), { opacity: 1, duration: 0.3 }, 1.75)
        .to(q("[data-waste]"), { y: 70, rotation: 3, svgOrigin: `${X + W / 2} ${Y + H}`, opacity: 0, duration: 0.55, ease: "power2.in" }, 2.05)
        .to(q("[data-cut], [data-crease]"), { opacity: 0, duration: 0.3 }, 2.3);

      // Fold into a carton
      fold("[data-p=glue]", "glue", 2.3, 0.4);
      fold("[data-p=bottom]", "bottom", 2.35, 0.4);
      fold("[data-p=side]", "side", 2.45);
      fold("[data-p=sideBand]", "sideBand", 2.45);
      fold("[data-p=top]", "top", 2.6);
      fold("[data-p=topBand]", "topBand", 2.6);
      tl.to(q("[data-shadow]"), { opacity: 1, duration: 0.5 }, 2.75)
        // Logo lands on the front panel: emblem spins in, then the wordmark and tagline rise
        .set(q("[data-brand]"), { opacity: 1 }, 2.9)
        .from(q("[data-mark]"), { opacity: 0, scale: 0.4, rotation: -90, transformOrigin: "50% 50%", duration: 0.6, ease: "back.out(1.5)" }, 2.9)
        .from(q("[data-word]"), { y: 14, opacity: 0, duration: 0.5, stagger: 0.08, ease: "expo.out" }, 3.15);

      // Hand-off: on the home page the carton flies into the hero's 3D stage, elsewhere the curtain lifts.
      tl.add(() => {
        const out = gsap.timeline({ onComplete: () => gsap.set(el, { display: "none" }) });
        const stage = document.querySelector<HTMLElement>("[data-hero-stage]");
        const r = stage?.getBoundingClientRect();
        const ctm = svg.getScreenCTM();
        if (stage && r && ctm && r.top + r.height / 2 < window.innerHeight) {
          const target = new DOMPoint(r.left + r.width / 2, r.top + r.height / 2).matrixTransform(ctm.inverse());
          const scale = (r.height * 0.36) / ctm.a / H;
          finish();
          out.to(q("[data-scene]"), {
            x: target.x - BOX_CENTER[0], y: target.y - BOX_CENTER[1], scale, svgOrigin: BOX_CENTER.join(" "),
            duration: 0.85, ease: "power3.inOut",
          })
            .to(q("[data-scene]"), { opacity: 0, duration: 0.35, ease: "power1.in" }, 0.55)
            .to(q("[data-bg], [data-skip]"), { opacity: 0, duration: 0.6, ease: "power1.inOut" }, 0.15);
        } else {
          out.to(q("[data-scene]"), { scale: 0.92, svgOrigin: BOX_CENTER.join(" "), duration: 0.4 })
            .to(el, { clipPath: "inset(0 0 100% 0)", duration: 0.9, ease: "expo.inOut" }, 0)
            .add(finish, 0.4);
        }
      }, 3.65);

      if (narrow) tl.timeScale(1.5);
    },
    { scope: root },
  );

  const skip = () => {
    const tl = tlRef.current;
    if (tl && tl.progress() < 1) tl.progress(1);
  };

  return (
    <div ref={root} className="preloader fixed inset-0 z-[100] [clip-path:inset(0_0_0_0)]">
      <div data-bg className="absolute inset-0 bg-white">
        <div className="bg-dieline absolute inset-0 opacity-50" />
      </div>

      <svg aria-hidden viewBox="150 40 900 620" preserveAspectRatio="xMidYMid meet" className="absolute inset-0 m-auto h-full max-h-[88svh] w-full max-w-[1000px] overflow-visible">
        <defs>
          <clipPath id="rw-print-zone" clipPathUnits="userSpaceOnUse">
            <rect x={PRINT_FROM} y={0} width={2000} height={1000} />
          </clipPath>
          <linearGradient id="rw-roller" x1="0" x2="1">
            <stop offset="0" stopColor="#000" stopOpacity="0.45" />
            <stop offset="0.45" stopColor="#fff" stopOpacity="0.35" />
            <stop offset="1" stopColor="#000" stopOpacity="0.5" />
          </linearGradient>
          <filter id="rw-soft" x="-50%" y="-200%" width="200%" height="500%"><feGaussianBlur stdDeviation="10" /></filter>
          {CMYK.map((_, i) => (
            <clipPath key={i} id={`rw-roller-${i}`}>
              <rect x={ROLLERS.x + i * (ROLLERS.w + ROLLERS.gap)} y={70} width={ROLLERS.w} height={560} rx={ROLLERS.w / 2} />
            </clipPath>
          ))}
        </defs>

        <g data-scene>
          {/* Blank board feeding in */}
          <g data-sheet data-blank transform={`translate(${ENTER} 0)`}>
            <rect x={SHEET.x} y={SHEET.y} width={SHEET.w} height={SHEET.h} fill="#fbfbf8" stroke="#d9dee5" />
          </g>

          {/* Everything printed only shows once it has passed the rollers */}
          <g data-print-zone clipPath="url(#rw-print-zone)">
            <g data-sheet transform={`translate(${ENTER} 0)`}>
              <g data-waste>
                <rect x={SHEET.x} y={SHEET.y} width={SHEET.w} height={SHEET.h} fill="#fbfbf8" stroke="#d9dee5" />
                {Array.from({ length: 16 }, (_, i) => (
                  <rect key={i} x={SHEET.x + 60 + i * 20} y={SHEET.y + SHEET.h - 26} width={16} height={10} fill={CMYK[i % 4]} />
                ))}
                {REG_MARKS.map(([cx, cy]) => (
                  <g key={`${cx}-${cy}`} stroke="#231f20" strokeWidth={1} fill="none">
                    <circle cx={cx} cy={cy} r={6} />
                    <path d={`M${cx - 11} ${cy}H${cx + 11}M${cx} ${cy - 11}V${cy + 11}`} />
                  </g>
                ))}
              </g>

              <ellipse data-shadow cx={BOX_CENTER[0] + 10} cy={Y + H + 14} rx={150} ry={14} fill="#05213f" opacity={0} filter="url(#rw-soft)" />

              <polygon data-p="glue" points={panels.glue.flat} fill="#e9e6dc" />
              <polygon data-p="bottom" points={panels.bottom.flat} fill="#f1f3f0" />
              <polygon data-p="top" points={panels.top.flat} fill="var(--color-leaf-500)" />
              <polygon data-p="topBand" points={panels.topBand.flat} fill="var(--color-navy-800)" />
              <polygon data-p="side" points={panels.side.flat} fill="var(--color-navy-800)" />
              <polygon data-p="sideBand" points={panels.sideBand.flat} fill="var(--color-leaf-500)" />

              {/* Front panel */}
              <rect x={X} y={Y} width={W} height={H} fill="#fff" stroke="var(--color-navy-800)" strokeOpacity={0.14} />
              <polygon points={pts([X + W - 64, Y], [X + W, Y], [X + W, Y + 64])} fill="var(--color-navy-800)" />
              <polygon points={pts([X + W - 32, Y], [X + W, Y], [X + W, Y + 32])} fill="var(--color-leaf-500)" />
              <polygon points={pts([X, Y + H - 40], [X, Y + H], [X + 40, Y + H])} fill="var(--color-leaf-500)" />

              <path data-cut d={cutPath} fill="none" stroke="var(--color-navy-800)" strokeWidth={1.6} pathLength={1} strokeDasharray="1" strokeDashoffset="1" />
              <path data-crease d={foldLines} fill="none" stroke="var(--color-navy-800)" strokeOpacity={0.45} strokeWidth={1.2} strokeDasharray="5 4" opacity={0} />

              {/* The real Rightway logo, cut from /brand/rightway-logo.png into emblem (187×208 px), wordmark
                  (790×94) and tagline (790×44, same x range) and stacked to suit the portrait panel. */}
              <g data-brand opacity={0}>
                <image data-mark href="/brand/rightway-emblem.webp" x={X + W / 2 - (84 * 187) / 208 / 2} y={Y + 40} width={(84 * 187) / 208} height={84} />
                <image data-word href="/brand/rightway-wordmark.webp" x={LOGO.x} y={LOGO.y} width={LOGO.w} height={94 * LOGO.s} />
                <image data-word href="/brand/rightway-tagline.webp" x={LOGO.x} y={LOGO.y + 106 * LOGO.s} width={LOGO.w} height={44 * LOGO.s} />
              </g>
            </g>
          </g>
        </g>
        {/* CMYK ink rollers, on top so the sheet runs underneath */}
        <g data-rollers>
          {CMYK.map((c, i) => {
            const rx = ROLLERS.x + i * (ROLLERS.w + ROLLERS.gap);
            return (
              <g key={c}>
                <rect x={rx + 5} y={56} width={ROLLERS.w - 10} height={588} rx={3} fill="#9aa5b1" />
                <g clipPath={`url(#rw-roller-${i})`}>
                  <rect x={rx} y={70} width={ROLLERS.w} height={560} fill={c} />
                  <g data-roller-lines>
                    {Array.from({ length: 5 }, (_, k) => (
                      <rect key={k} x={rx - 8 + k * 8} y={70} width={1.5} height={560} fill="#fff" opacity={0.18} />
                    ))}
                  </g>
                  <rect x={rx} y={70} width={ROLLERS.w} height={560} fill="url(#rw-roller)" />
                </g>
              </g>
            );
          })}
        </g>

      </svg>

      <button data-skip type="button" onClick={skip}
        className="absolute bottom-6 right-6 rounded-full px-4 py-2 font-display text-sm font-medium text-navy-800/60 transition-colors hover:bg-navy-50 hover:text-navy-800">
        Skip intro →
      </button>
    </div>
  );
}
