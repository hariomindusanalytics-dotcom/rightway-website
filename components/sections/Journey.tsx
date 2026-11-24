"use client";

import { useRef } from "react";
import { company, journey } from "@/content/company";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { cn } from "@/lib/utils";

export function Journey() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const q = gsap.utils.selector(root);
      gsap.fromTo(q("[data-line-fill]"), { scaleY: 0 }, {
        scaleY: 1,
        ease: "none",
        scrollTrigger: { trigger: q("[data-timeline]")[0], start: "top 60%", end: "bottom 60%", scrub: 0.6 },
      });
      q("[data-milestone]").forEach((el) => {
        const dot = el.querySelector("[data-dot]");
        const card = el.querySelector("[data-card]");
        const year = el.querySelector("[data-year]");
        const fromLeft = el.getAttribute("data-side") === "left";
        gsap.timeline({ scrollTrigger: { trigger: el, start: "top 62%", toggleActions: "play none none reverse" } })
          .to(dot, { backgroundColor: "#7ab800", color: "#05213f", borderColor: "#7ab800", scale: 1.08, duration: 0.5, ease: "back.out(2)" })
          .fromTo(card, { opacity: 0, x: fromLeft ? -48 : 48 }, { opacity: 1, x: 0, duration: 1 }, 0)
          .fromTo(year, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1 }, 0.1);
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="section-y relative overflow-hidden bg-cream">
      <div className="container-x">
        <SectionHeading
          align="center"
          eyebrow="Our Journey"
          title={<>From a small setup to a <span className="hl">one-stop packaging partner.</span></>}
          lead={`Steady, disciplined growth since ${company.founded}. And we're still building.`}
        />

        <ol data-timeline className="relative mx-auto mt-20 max-w-5xl">
          <span aria-hidden className="absolute bottom-0 left-6 top-0 w-[2px] -translate-x-1/2 bg-navy-100 md:left-1/2" />
          <span aria-hidden data-line-fill className="absolute bottom-0 left-6 top-0 w-[2px] origin-top -translate-x-1/2 bg-gradient-to-b from-leaf-500 to-navy-800 md:left-1/2" />

          {journey.map((m, i) => {
            const left = i % 2 === 0;
            return (
              <li key={`${m.year}-${m.title}`} data-milestone data-side={left ? "left" : "right"}
                className="relative grid grid-cols-[3rem_1fr] gap-6 pb-14 last:pb-0 md:grid-cols-[1fr_4rem_1fr] md:gap-8 md:pb-20">
                <div className={cn("hidden md:flex md:items-start", left ? "md:order-3 md:justify-start" : "md:order-1 md:justify-end")}>
                  <span data-year className="font-display text-[clamp(3rem,2rem+3vw,5rem)] font-semibold leading-none tracking-[-0.05em] text-navy-800/10 [-webkit-text-stroke:1.5px_var(--color-navy-200)]">
                    {m.year}
                  </span>
                </div>

                <div className="relative z-10 flex justify-center md:order-2">
                  <span data-dot className="grid size-12 place-items-center rounded-full border-2 border-navy-100 bg-white text-navy-800 shadow-sm">
                    <Icon name={m.icon} size={20} />
                  </span>
                </div>

                <div className={cn(left ? "md:order-1 md:text-right" : "md:order-3")}>
                  <div data-card className="card inline-block w-full p-6 text-left md:max-w-md lg:p-7">
                    <span className="chip !bg-leaf-100 !text-leaf-800">{m.year}</span>
                    <h3 className="t-h3 mt-4">{m.title}</h3>
                    <p className="t-small mt-2">{m.text}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
