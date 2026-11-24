"use client";

import Image from "next/image";
import { useRef, useState, type CSSProperties, type ReactNode } from "react";
import { BadgeCheck } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { cn } from "@/lib/utils";

const stages = [
  { title: "Print", text: "Artwork is printed on duplex board with accurate colour and registration." },
  { title: "Die-cut", text: "Precision die punching cuts the shape, creases and perforations." },
  { title: "Fold & paste", text: "Folder-gluers fold and paste the blank into a finished carton." },
  { title: "Inspect & dispatch", text: "Every carton is checked for print, strength and dimensions." },
];

/* Panel geometry is driven by CSS vars: --w (front width), --h (height), --d (depth). */
const v = (expr: string) => `calc(${expr})`;

function Panel({ style, className, children, art, inner = true, part }: {
  style: CSSProperties; className?: string; children?: ReactNode; art?: ReactNode; inner?: boolean; part?: string;
}) {
  return (
    <div data-part={part} className={cn("sts-panel absolute [transform-style:preserve-3d]", className)} style={style}>
      <div className="absolute inset-0 overflow-hidden bg-[#fbfbf8] [backface-visibility:hidden] [-webkit-backface-visibility:hidden]">
        <div data-art className="absolute inset-0">{art}</div>
        <span data-cut aria-hidden className="absolute inset-0 border-[1.5px] border-dashed border-navy-800/45 opacity-0" />
      </div>
      {inner && <div className="absolute inset-0 bg-[#e9ece4] [backface-visibility:hidden] [-webkit-backface-visibility:hidden] [transform:rotateY(180deg)]" />}
      {children}
    </div>
  );
}

const Corners = ({ big = "46%", flip = false }: { big?: string; flip?: boolean }) => (
  <>
    <span className="absolute right-0 top-0 aspect-square bg-navy-800 [clip-path:polygon(0_0,100%_0,100%_100%)]" style={{ width: big }} />
    <span className="absolute right-0 top-0 aspect-square bg-leaf-500 [clip-path:polygon(0_0,100%_0,100%_100%)]" style={{ width: `calc(${big} / 2)` }} />
    <span className={cn("absolute bottom-0 left-0 aspect-square [clip-path:polygon(0_0,0_100%,100%_100%)]", flip ? "bg-navy-800" : "bg-leaf-500")} style={{ width: big }} />
    <span className={cn("absolute bottom-0 left-0 aspect-square [clip-path:polygon(0_0,0_100%,100%_100%)]", flip ? "bg-leaf-500" : "bg-navy-800")} style={{ width: `calc(${big} / 2)` }} />
  </>
);

const FrontArt = () => (
  <>
    <Corners />
    <div className="absolute inset-x-[10%] top-[30%] flex flex-col items-center text-center">
      <Image src="/brand/rightway-logo.png" alt="" width={1038} height={240} className="w-full" />
      <span className="mt-[8%] h-[3px] w-[16%] rounded bg-leaf-500" />
      <span className="mt-[10%] font-display text-[calc(var(--w)*0.085)] font-semibold leading-[1.15] text-navy-800">PREMIUM<br />PACKAGING</span>
      <span className="mt-[6%] text-[calc(var(--w)*0.045)] font-medium text-navy-800/60">Pharma · Cosmetics · FMCG</span>
    </div>
  </>
);

const SideArt = ({ flip }: { flip?: boolean }) => (
  <>
    <Corners big="70%" flip={flip} />
    <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-90 whitespace-nowrap font-display text-[calc(var(--d)*0.24)] font-bold tracking-tight">
      <span className="text-navy-800">RIGHT</span><span className="text-leaf-500">WAY</span>
    </span>
  </>
);

const BackArt = () => (
  <>
    <Corners flip />
    <div className="absolute inset-x-[12%] top-[16%] space-y-[6%]">
      <span className="block font-display text-[calc(var(--w)*0.06)] font-semibold text-navy-800">INGREDIENTS</span>
      {[92, 80, 86, 60].map((w) => <span key={w} className="block h-[3px] rounded bg-navy-800/15" style={{ width: `${w}%` }} />)}
      <span className="block pt-[6%] font-display text-[calc(var(--w)*0.06)] font-semibold text-navy-800">DIRECTIONS</span>
      {[88, 70].map((w) => <span key={w} className="block h-[3px] rounded bg-navy-800/15" style={{ width: `${w}%` }} />)}
    </div>
    <div className="absolute bottom-[14%] right-[12%] flex h-[12%] w-[34%] gap-[2px] bg-white p-[3px]">
      {Array.from({ length: 16 }, (_, i) => <span key={i} className="h-full bg-ink" style={{ width: `${(i % 3) + 1}px` }} />)}
    </div>
  </>
);

const FlapArt = () => <span className="absolute left-0 top-0 h-full w-[22%] bg-leaf-500 [clip-path:polygon(0_0,100%_0,0_100%)]" />;

export function SheetToShelf() {
  const section = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      const q = gsap.utils.selector(section);
      const r = Object.fromEntries(q("[data-part]").map((el) => [el.dataset.part, el as HTMLDivElement]));
      // Panel sizes come from CSS (they scale with viewport height), so measure the rendered panels.
      const W = r.front!.offsetWidth;
      const D = r.sideL!.offsetWidth;
      const folded = () => {
        gsap.set(r.sideL!, { rotationY: -90 });
        gsap.set(r.sideR!, { rotationY: 90 });
        gsap.set(r.back!, { rotationY: 90 });
        gsap.set(r.glue!, { rotationY: 88 });
        gsap.set(r.top!, { rotationX: 90 });
        gsap.set(r.tuck!, { rotationX: 88 });
        gsap.set(r.bottom!, { rotationX: -90 });
        gsap.set(r.carton!, { x: 0, y: 0, z: D / 2 });
        gsap.set(r.spin!, { rotationX: -20, rotationY: -34 });
        gsap.set(q("[data-sheet]"), { opacity: 0 });
      };
      if (prefersReducedMotion()) {
        folded();
        setActive(3);
        return;
      }

      gsap.set(r.carton!, { x: -(W + 0.3 * D) / 2, y: 0.175 * D, z: 0 });
      gsap.set(r.spin!, { rotationX: 14, rotationY: 0 });
      gsap.set(q("[data-art]"), { clipPath: "inset(0 100% 0 0)" });

      // Desktop: pin and scrub through the story. Mobile: scrub while the section passes (content is taller than the screen).
      const desktop = window.matchMedia("(min-width: 1024px)").matches;
      const tl = gsap.timeline({
        defaults: { ease: "power2.inOut", duration: 1 },
        scrollTrigger: {
          trigger: desktop ? section.current : r.scene,
          start: desktop ? "top top" : "top 75%",
          end: desktop ? "+=320%" : "bottom 15%",
          pin: desktop,
          scrub: 0.9,
          anticipatePin: 1,
          onUpdate: (self) => setActive(Math.min(3, Math.floor(self.progress * 4.2))),
        },
      });

      tl.to(q("[data-art]"), { clipPath: "inset(0 0% 0 0)", stagger: 0.08, duration: 1.2, ease: "none" })
        .to(q("[data-cut]"), { opacity: 1, duration: 0.5 }, "+=0.1")
        .to(q("[data-sheet]"), { opacity: 0, scale: 1.06, duration: 0.8 }, "<0.3")
        .to(q("[data-cut]"), { opacity: 0, duration: 0.6 }, ">")
        .addLabel("fold")
        .to(r.spin!, { rotationX: -20, rotationY: -34, duration: 3.2 }, "fold")
        .to(r.carton!, { x: 0, y: 0, z: D / 2, duration: 3.2 }, "fold")
        .to(r.sideL!, { rotationY: -90 }, "fold")
        .to(r.sideR!, { rotationY: 90 }, "fold+=0.35")
        .to(r.back!, { rotationY: 90 }, "fold+=0.9")
        .to(r.glue!, { rotationY: 88, duration: 0.6 }, "fold+=1.6")
        .to(r.bottom!, { rotationX: -90 }, "fold+=1.9")
        .to(r.top!, { rotationX: 90 }, "fold+=2.2")
        .to(r.tuck!, { rotationX: 88, duration: 0.6 }, "fold+=2.9")
        .to(r.spin!, { rotationY: -34 + 360 - 28, rotationX: -14, duration: 2.4, ease: "power1.inOut" }, ">")
        .fromTo(q("[data-qc]"), { opacity: 0, scale: 0.6, y: 20 }, { opacity: 1, scale: 1, y: 0, duration: 0.8, ease: "back.out(2)" }, "<0.9");
    },
    { scope: section },
  );

  const W = "var(--w)", H = "var(--h)", D = "var(--d)";

  return (
    <section ref={section} data-pin="sheet" className="relative overflow-hidden bg-paper lg:h-svh lg:pt-[72px]">
      <div aria-hidden className="bg-dieline absolute inset-0 opacity-70" />
      <div className="container-x relative grid h-full items-center gap-6 py-20 lg:grid-cols-[0.9fr_1.1fr] lg:py-0">
        <div className="relative z-10">
          <p data-reveal="up" className="t-eyebrow">From Sheet to Shelf</p>
          <h2 data-split className="t-h2 mt-5">Watch a flat sheet become <span className="hl">your finished carton.</span></h2>

          <ol className="mt-10 space-y-2 lg:[@media(max-height:820px)]:mt-6 lg:[@media(max-height:820px)]:space-y-1">
            {stages.map((s, i) => (
              <li key={s.title}
                className={cn("relative rounded-2xl border p-5 pl-16 transition-all duration-500 lg:[@media(max-height:820px)]:py-3.5",
                  i === active ? "border-line bg-white shadow-[var(--shadow-card)]" : "border-transparent opacity-55")}>
                <span className={cn("absolute left-5 top-5 lg:[@media(max-height:820px)]:top-3.5 grid size-8 place-items-center rounded-full font-display text-sm font-semibold transition-colors duration-500",
                  i <= active ? "bg-leaf-500 text-navy-900" : "bg-navy-100 text-navy-800")}>{i + 1}</span>
                <h3 className="t-h4">{s.title}</h3>
                <p className={cn("grid text-sm text-body transition-[grid-template-rows,margin] duration-500", i === active ? "mt-1 grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                  <span className="overflow-hidden">{s.text}</span>
                </p>
              </li>
            ))}
          </ol>
        </div>

        <div
          data-part="scene"
          aria-hidden
          className="sts-scene relative h-[360px] [--d:58px] [--h:158px] [--w:110px] [perspective:1400px] sm:h-[460px] sm:[--d:80px] sm:[--h:218px] sm:[--w:152px] lg:h-[min(620px,calc(100svh-110px))] lg:[--d:min(100px,12.6svh)] lg:[--h:min(270px,34svh)] lg:[--w:min(190px,24svh)]"
        >
          <div data-part="spin" className="absolute left-1/2 top-1/2 [transform-style:preserve-3d]">
            <div data-part="carton" className="absolute [transform-style:preserve-3d]">
              {/* uncut board sheet with printer's marks */}
              <div data-sheet className="absolute rounded-sm bg-white shadow-[0_30px_60px_-30px_rgb(0_48_88/0.35)]"
                style={{ left: v(`${W} / -2 - ${D} - 28px`), top: v(`${H} / -2 - ${D} * 1.35 - 28px`), width: v(`${W} * 2 + ${D} * 2.3 + 56px`), height: v(`${H} + ${D} * 2.35 + 56px`), transform: "translateZ(-2px)" }}>
                {["left-2 top-2", "right-2 top-2", "left-2 bottom-2", "right-2 bottom-2"].map((p) => (
                  <span key={p} className={`absolute ${p} size-4 rounded-full border border-navy-800/30 after:absolute after:left-1/2 after:top-[-4px] after:h-6 after:w-px after:bg-navy-800/30 before:absolute before:left-[-4px] before:top-1/2 before:h-px before:w-6 before:bg-navy-800/30`} />
                ))}
                <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 gap-1">
                  {["#00aeef", "#ec008c", "#fff200", "#231f20", "#003058", "#7ab800"].map((c) => <span key={c} className="size-3" style={{ background: c }} />)}
                </div>
              </div>

              <Panel part="front" art={<FrontArt />} style={{ left: v(`${W} / -2`), top: v(`${H} / -2`), width: W, height: H }}>
                <Panel part="sideL" art={<SideArt />} className="[transform-origin:right_center]" style={{ right: "100%", top: 0, width: D, height: H }} />
                <Panel part="sideR" art={<SideArt flip />} className="[transform-origin:left_center]" style={{ left: "100%", top: 0, width: D, height: H }}>
                  <Panel part="back" art={<BackArt />} className="[transform-origin:left_center]" style={{ left: "100%", top: 0, width: W, height: H }}>
                    <Panel part="glue" className="[transform-origin:left_center] [clip-path:polygon(0_0,100%_8%,100%_92%,0_100%)]" style={{ left: "100%", top: 0, width: v(`${D} * 0.3`), height: H }} />
                  </Panel>
                </Panel>
                <Panel part="top" art={<FlapArt />} className="[transform-origin:center_bottom]" style={{ bottom: "100%", left: 0, width: W, height: D }}>
                  <Panel part="tuck" className="[transform-origin:center_bottom] [clip-path:polygon(8%_0,92%_0,100%_100%,0_100%)]" style={{ bottom: "100%", left: 0, width: W, height: v(`${D} * 0.35`) }} />
                </Panel>
                <Panel part="bottom" art={<FlapArt />} className="[transform-origin:center_top]" style={{ top: "100%", left: 0, width: W, height: D }} />
              </Panel>
            </div>
          </div>

          <div data-qc className="absolute bottom-[6%] right-[4%] flex items-center gap-3 rounded-2xl bg-white p-3 pr-5 opacity-0 shadow-[var(--shadow-lift)]">
            <span className="grid size-10 place-items-center rounded-xl bg-leaf-500 text-navy-900"><BadgeCheck size={20} /></span>
            <span className="text-[0.8125rem] leading-tight"><b className="block font-display text-ink">QC Passed</b>Ready for dispatch</span>
          </div>
        </div>
      </div>
    </section>
  );
}
