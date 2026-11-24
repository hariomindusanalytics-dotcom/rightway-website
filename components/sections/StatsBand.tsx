"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";
import { stats } from "@/content/company";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { onIntroDone } from "@/components/layout/Preloader";

/*
 * Each stat is printed on a small carton: it starts as a flat dieline, gets "printed", then folds into a box.
 * Geometry is driven by CSS vars: --w (front width), --h (height), --d (depth).
 * The folded box is the CSS default, so no-JS and reduced-motion visitors simply see the finished cartons.
 */
// Same rotation order GSAP writes (Y then X), so the CSS default matches the animated end state.
const TILT = { rotateX: -16, rotateY: -30 };

const v = (expr: string) => `calc(${expr})`;

function Face({ style, fold, print, inner = true }: { style: CSSProperties; fold?: string; print: ReactNode; inner?: boolean }) {
  return (
    <div data-fold={fold} className="absolute [transform-style:preserve-3d]" style={style}>
      <div className="absolute inset-0 overflow-hidden bg-[#fbfbf8] [backface-visibility:hidden] [-webkit-backface-visibility:hidden]">
        <div data-print className="absolute inset-0">{print}</div>
        <span data-cut aria-hidden className="absolute inset-0 border-[1.5px] border-dashed border-navy-800/45 opacity-0" />
      </div>
      {inner && <div className="absolute inset-0 bg-[#e9ece4] [backface-visibility:hidden] [-webkit-backface-visibility:hidden] [transform:rotateY(180deg)]" />}
    </div>
  );
}

const cmyk = ["#00aeef", "#ec008c", "#ffe600", "#231f20"];

function Carton({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  return (
    <li data-carton className="group relative mx-auto h-[calc(var(--h)+var(--d)*1.6)] w-[calc(var(--w)+var(--d)*2)] [perspective:1000px]">
      <span data-shadow aria-hidden
        className="absolute top-[calc(var(--d)+var(--h)*0.94)] left-[calc(var(--d)*1.1)] h-[calc(var(--d)*0.5)] w-[calc(var(--w)*1.05)] rounded-[50%] bg-navy-900/25 blur-xl" />

      {/* Hover adds a little extra turn on top of the GSAP-controlled tilt */}
      <div className="absolute inset-0 transition-transform duration-700 ease-[var(--ease-out-expo)] [transform-style:preserve-3d] group-hover:[transform:rotateY(-12deg)]">
        <div data-box className="absolute left-[var(--d)] top-[var(--d)] h-[var(--h)] w-[var(--w)] [transform-style:preserve-3d]"
          style={{ transform: `rotateY(${TILT.rotateY}deg) rotateX(${TILT.rotateX}deg)` }}>
          {/* Glue flap (unprinted board), folds in behind the front */}
          <Face fold="glue" inner={false}
            style={{ right: "100%", top: "4%", width: v("var(--d) * 0.55"), height: "92%", transformOrigin: "right center", transform: "rotateY(-90deg)", clipPath: "polygon(0 10%, 100% 0, 100% 100%, 0 90%)" }}
            print={<div className="absolute inset-0 bg-[#ece9df]" />} />

          {/* Right side panel */}
          <Face fold="side"
            style={{ left: "100%", top: 0, width: "var(--d)", height: "100%", transformOrigin: "left center", transform: "rotateY(90deg)" }}
            print={
              <div className="absolute inset-0 bg-navy-800">
                <span className="absolute inset-y-0 left-[38%] w-[16%] bg-leaf-500" />
              </div>
            } />

          {/* Top panel */}
          <Face fold="top"
            style={{ left: 0, bottom: "100%", width: "100%", height: "var(--d)", transformOrigin: "center bottom", transform: "rotateX(90deg)" }}
            print={
              <div className="absolute inset-0 bg-leaf-500">
                <span className="absolute inset-x-0 top-[40%] h-[14%] bg-navy-800/90" />
              </div>
            } />

          {/* Front panel carries the stat */}
          <Face
            style={{ inset: 0 }}
            print={
              <div className="absolute inset-0 bg-white">
                <span className="absolute right-0 top-0 aspect-square w-[30%] bg-navy-800 [clip-path:polygon(0_0,100%_0,100%_100%)]" />
                <span className="absolute right-0 top-0 aspect-square w-[15%] bg-leaf-500 [clip-path:polygon(0_0,100%_0,100%_100%)]" />
                <span aria-hidden className="absolute bottom-[8%] right-[8%] flex gap-[3px]">
                  {cmyk.map((c) => <span key={c} className="size-[7px] rounded-full" style={{ background: c }} />)}
                </span>
                <div className="absolute inset-x-[9%] bottom-[22%]">
                  <p className="font-display text-[calc(var(--w)*0.3)] font-semibold leading-none tracking-[-0.045em] text-navy-800">
                    <span data-num={value}>{value}</span>
                    <span className="text-leaf-500">{suffix}</span>
                  </p>
                  <p className="mt-[0.6em] text-[calc(var(--w)*0.068)] font-medium leading-snug text-body">{label}</p>
                </div>
              </div>
            } />
        </div>
      </div>
    </li>
  );
}

export function StatsBand() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    (_, contextSafe) => {
      if (prefersReducedMotion()) return;
      const q = gsap.utils.selector(root);
      const cartons = q("[data-carton]") as HTMLElement[];

      // Lay every carton out flat as a blank dieline.
      gsap.set(q("[data-box]"), { rotation: 0, rotateX: 0, rotateY: 0 });
      gsap.set(q("[data-fold]"), { rotateX: 0, rotateY: 0 });
      gsap.set(q("[data-cut]"), { opacity: 1 });
      gsap.set(q("[data-print]"), { clipPath: "inset(0 100% 0 0)" });
      gsap.set(q("[data-shadow]"), { opacity: 0 });
      const nums = q("[data-num]") as HTMLElement[];
      nums.forEach((n) => (n.textContent = "0"));
      gsap.set(cartons, { visibility: "visible" });

      const play = contextSafe!(() => {
        const tl = gsap.timeline({
          defaults: { ease: "power3.inOut" },
          scrollTrigger: { trigger: root.current, start: "top 78%", once: true },
        });
        cartons.forEach((c, i) => {
          const at = i * 0.22;
          const s = gsap.utils.selector(c);
          const counter = { v: 0 };
          const num = nums[i];
          tl.to(s("[data-print]"), { clipPath: "inset(0 0% 0 0)", duration: 0.75, stagger: 0.06, ease: "power2.inOut" }, at)
            .to(counter, {
              v: Number(num.dataset.num), duration: 1.8, ease: "power3.out",
              onUpdate: () => (num.textContent = String(Math.round(counter.v))),
            }, at + 0.3)
            .to(s("[data-fold=glue]"), { rotateY: -90, duration: 0.55 }, at + 0.7)
            .to(s("[data-fold=side]"), { rotateY: 90, duration: 0.7 }, at + 0.82)
            .to(s("[data-fold=top]"), { rotateX: 90, duration: 0.7 }, at + 0.95)
            .to(s("[data-cut]"), { opacity: 0, duration: 0.5, ease: "none" }, at + 1)
            .to(s("[data-box]"), { ...TILT, duration: 1.2, ease: "expo.out" }, at + 1.15)
            .to(s("[data-shadow]"), { opacity: 1, duration: 0.8, ease: "power1.out" }, at + 1.25);
        });
      });
      return onIntroDone(play);
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-label="Rightway in numbers" className="relative isolate overflow-hidden border-b border-line bg-white">
      <div aria-hidden className="bg-dieline absolute inset-0 -z-10 opacity-70 [mask-image:radial-gradient(ellipse_at_center,#000_20%,transparent_75%)]" />
      <div className="container-x py-14 lg:py-20">
        <ul className="grid gap-x-6 gap-y-10 [--d:4.75rem] [--h:10.5rem] [--w:11rem] md:grid-cols-3 md:[--d:3.25rem] md:[--h:8rem] md:[--w:8rem] lg:[--d:4.5rem] lg:[--h:10rem] lg:[--w:10.5rem] xl:[--d:5.5rem] xl:[--h:11.5rem] xl:[--w:12rem]">
          {stats.map((s) => <Carton key={s.label} {...s} />)}
        </ul>
      </div>
    </section>
  );
}
