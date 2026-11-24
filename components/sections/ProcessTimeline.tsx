"use client";

import { useRef } from "react";
import { Package } from "lucide-react";
import { processSteps } from "@/content/infrastructure";
import { Icon } from "@/components/ui/Icon";
import { useHorizontalPin } from "@/components/motion/useHorizontalPin";

export function ProcessTimeline() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const fill = useRef<HTMLSpanElement>(null);
  const runner = useRef<HTMLSpanElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const lastStep = useRef(-1);

  useHorizontalPin(section, track, (p) => {
    if (fill.current) fill.current.style.transform = `scaleX(${p})`;
    if (runner.current) runner.current.style.left = `${p * 100}%`;
    const step = Math.min(processSteps.length - 1, Math.floor(p * processSteps.length));
    if (step === lastStep.current) return;
    lastStep.current = step;
    if (counter.current) counter.current.textContent = String(step + 1).padStart(2, "0");
    track.current?.querySelectorAll<HTMLElement>("[data-step]").forEach((el, i) => {
      el.dataset.state = i < step ? "done" : i === step ? "active" : "";
    });
  });

  return (
    <section ref={section} data-pin="process" className="relative overflow-hidden bg-navy-950 text-white lg:flex lg:h-svh lg:flex-col lg:justify-center lg:pt-[76px]">
      <div aria-hidden className="bg-dieline absolute inset-0 opacity-[0.07] invert" />
      <div aria-hidden className="absolute -left-40 top-1/3 size-[40rem] rounded-full bg-navy-700/40 blur-[140px]" />

      <div className="container-x relative pt-[clamp(4.5rem,3rem+6vw,8.5rem)] lg:pt-0">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p data-reveal="up" className="t-eyebrow on-dark">Production Process</p>
            <h2 data-split className="t-h2 mt-5 !text-white">
              12 controlled steps. <span className="text-leaf-400">Zero shortcuts.</span>
            </h2>
            <p data-reveal="up" className="t-lead mt-5 !text-navy-100/70 lg:[@media(max-height:820px)]:hidden">
              Every carton moves through a documented, inspected workflow, from PO to dispatch.
            </p>
          </div>
          <p className="hidden font-display text-navy-100/60 lg:block" aria-hidden>
            Step <span ref={counter} className="text-5xl font-semibold tracking-tight text-white">01</span> / {processSteps.length}
          </p>
        </div>
      </div>

      <div className="relative mt-12 lg:mt-[clamp(1.5rem,5svh,3.5rem)]">
        {/* progress rail (desktop) */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-[1.75rem] hidden lg:block">
          <div className="container-x">
            <span className="relative block h-[2px] rounded-full bg-white/10">
              <span ref={fill} className="absolute inset-0 origin-left scale-x-0 rounded-full bg-gradient-to-r from-leaf-500 to-leaf-400" />
              <span ref={runner} className="absolute left-0 top-1/2 grid size-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-xl bg-leaf-500 text-navy-900 shadow-[0_0_40px_rgb(122_184_0/0.6)]">
                <Package size={20} strokeWidth={2} />
              </span>
            </span>
          </div>
        </div>

        <ol
          ref={track}
          className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-[clamp(4.5rem,3rem+6vw,8.5rem)] sm:px-8 lg:snap-none lg:overflow-visible lg:pb-[clamp(1.5rem,6svh,5rem)] lg:pl-[max(2.5rem,calc((100vw-1280px)/2+2.5rem))] lg:pr-[30vw]"
        >
          {processSteps.map((s, i) => (
            <li key={s.title} data-step className="group w-[78vw] max-w-[300px] shrink-0 snap-start sm:w-[300px] lg:pt-20">
              <div className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm transition-colors duration-500 group-data-[state=active]:border-leaf-500/60 group-data-[state=active]:bg-leaf-500/[0.08]">
                <div className="flex items-center justify-between">
                  <span className="grid size-12 place-items-center rounded-xl bg-white/10 text-leaf-400 transition-colors duration-500 group-data-[state=active]:bg-leaf-500 group-data-[state=active]:text-navy-900 group-data-[state=done]:bg-leaf-500/20">
                    <Icon name={s.icon} size={22} />
                  </span>
                  <span className="font-display text-4xl font-semibold tracking-tight text-white/15 transition-colors duration-500 group-data-[state=active]:text-leaf-400">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-lg font-semibold leading-snug text-white">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-100/65">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
