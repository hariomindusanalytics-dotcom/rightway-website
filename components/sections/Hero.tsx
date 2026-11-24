"use client";

import Image from "next/image";
import { useRef } from "react";
import { Award, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { certifications, company, stats, usps } from "@/content/company";
import { Icon } from "@/components/ui/Icon";
import { gsap, SplitText, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { onIntroDone } from "@/components/layout/Preloader";
import { HeroVideo } from "./HeroVideo";

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const q = gsap.utils.selector(root);
      gsap.set(q("[data-hero]"), { opacity: 0, y: 28 });
      gsap.set(q("[data-hero-chip]"), { opacity: 0, scale: 0.85, y: 16 });
      // Reveal the stage's layers, not the stage itself: a transformed/faded parent would isolate the video
      // and break its multiply blend against the hero background.
      gsap.set(q("[data-hero-reveal]"), { opacity: 0, scale: 0.94 });

      let split: SplitText | undefined;
      const run = () => {
        split = SplitText.create(q("h1")[0], { type: "lines", mask: "lines", linesClass: "split-line" });
        gsap.set(q("h1")[0], { visibility: "visible" });
        gsap
          .timeline({ defaults: { ease: "expo.out" } })
          .from(split.lines, { yPercent: 115, duration: 1.3, stagger: 0.12 })
          .to(q("[data-underline] path"), { strokeDashoffset: 0, duration: 1.1, ease: "power2.inOut" }, 0.55)
          .to(q("[data-hero]"), { opacity: 1, y: 0, duration: 1.1, stagger: 0.08 }, 0.25)
          .to(q("[data-hero-reveal]"), { opacity: 1, scale: 1, duration: 1.6 }, 0.1)
          .to(q("[data-hero-chip]"), { opacity: 1, scale: 1, y: 0, duration: 0.9, stagger: 0.12, ease: "back.out(1.6)" }, 0.8);
      };
      const off = onIntroDone(run);

      // Content drifts up and fades as the hero scrolls away.
      gsap.to(q("[data-hero-copy]"), {
        yPercent: -18,
        opacity: 0.2,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });

      return () => {
        off();
        split?.revert();
      };
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative isolate overflow-hidden bg-cream pt-[72px] lg:pt-20">
      {/* Background: dieline grid + soft brand glows */}
      <div aria-hidden className="bg-dieline absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_70%_40%,#000_10%,transparent_70%)]" />
      <div aria-hidden className="absolute -right-40 -top-40 -z-10 size-[42rem] rounded-full bg-leaf-200/45 blur-[120px]" />
      <div aria-hidden className="absolute -bottom-56 -left-40 -z-10 size-[36rem] rounded-full bg-navy-100/80 blur-[120px]" />

      <div className="container-x grid min-h-[calc(100svh-72px)] items-center gap-6 pb-28 pt-10 lg:min-h-[calc(100svh-80px)] lg:grid-cols-[1.08fr_0.92fr] lg:gap-4 lg:pb-32 lg:pt-6">
        <div data-hero-copy className="relative z-10 max-w-2xl">
          <p data-hero className="t-eyebrow">Since {company.founded} · Ahmedabad, India</p>

          <h1 className="t-display mt-6 [html.js-motion_&]:invisible">
            Packaging that{" "}
            <span className="relative inline-block whitespace-nowrap text-navy-800">
              builds brands.
              <svg data-underline aria-hidden viewBox="0 0 300 18" preserveAspectRatio="none" className="absolute -bottom-1 left-0 h-[0.28em] w-full overflow-visible">
                <path d="M3 13 C 70 4, 160 3, 297 9" fill="none" stroke="var(--color-leaf-500)" strokeWidth="5" strokeLinecap="round"
                  pathLength={1} strokeDasharray="1" strokeDashoffset="1" className="[html:not(.js-motion)_&]:[stroke-dashoffset:0]" />
              </svg>
            </span>
          </h1>

          <p data-hero className="t-lead mt-7 max-w-xl">
            Premium mono cartons, labels and offset printing for India&apos;s leading pharmaceutical, cosmetics and FMCG brands,
            crafted with precision at our Changodar plant.
          </p>

          <div data-hero className="mt-10 flex flex-wrap items-center gap-3">
            <Button href="/contact">Enquire Now</Button>
            <Button href="/services" variant="outline" arrow={false}>Explore Services</Button>
          </div>

          <div data-hero className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-5 border-t border-line pt-8">
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2.5">
                {certifications.map((c) => (
                  <span key={c.key} className="grid size-11 place-items-center overflow-hidden rounded-full border-2 border-white bg-white shadow-sm">
                    <Image src={c.logo} alt={c.name} width={40} height={40} className="size-9 object-contain" />
                  </span>
                ))}
              </div>
              <p className="text-sm leading-snug">
                <span className="block font-semibold text-ink">Certified quality</span>
                ISO 9001 · ISO 22000 · SEDEX · GMP
              </p>
            </div>
            <p className="text-sm leading-snug">
              <span className="block font-display text-2xl font-semibold text-navy-800">{stats[1].value}+</span>
              brands trust Rightway
            </p>
          </div>
        </div>

        {/* Video stage (the preloader's carton flies into [data-hero-stage]) */}
        <div data-hero-stage className="relative mx-auto aspect-square w-full max-w-[620px] lg:-mr-10">
          <div aria-hidden data-hero-reveal className="absolute inset-[4%] rounded-full bg-[radial-gradient(closest-side,#fff_55%,rgb(255_255_255/0))]" />
          <div aria-hidden data-hero-reveal className="absolute inset-[12%] rounded-full border border-dashed border-navy-200" />
          <HeroVideo />

          {/* Chips sit above and below the carton so they never cover it */}
          <div data-hero-chip className="absolute left-0 top-0 flex items-center gap-3 rounded-2xl border border-white/70 bg-white/80 p-3 pr-5 shadow-[var(--shadow-lift)] backdrop-blur-md sm:left-[2%] sm:top-[3%]">
            <span className="grid size-10 place-items-center rounded-xl bg-leaf-100 text-leaf-700"><ShieldCheck size={20} strokeWidth={1.75} /></span>
            <span className="text-[0.8125rem] leading-tight"><b className="block font-display text-ink">ISO 22000:2018</b>Food-safe packaging</span>
          </div>
          <div data-hero-chip className="absolute bottom-0 right-0 flex items-center gap-3 rounded-2xl border border-white/70 bg-white/80 p-3 pr-5 shadow-[var(--shadow-lift)] backdrop-blur-md sm:bottom-[3%] sm:right-[4%]">
            <span className="grid size-10 place-items-center rounded-xl bg-navy-800 text-white"><Award size={20} strokeWidth={1.75} /></span>
            <span className="text-[0.8125rem] leading-tight"><b className="block font-display text-ink">6-Colour Offset</b>with inline coater</span>
          </div>
        </div>
      </div>

      <UspStrip />
    </section>
  );
}

function UspStrip() {
  const items = [...usps, ...usps];
  return (
    <div className="absolute inset-x-0 bottom-0 border-t border-line bg-white/80 backdrop-blur-md">
      <div className="mask-x flex overflow-hidden py-5">
        <ul className="flex shrink-0 animate-marquee items-center [--marquee-duration:38s]" aria-label="Why Rightway">
          {[...items, ...items].map((u, i) => (
            <li key={i} aria-hidden={i >= usps.length} className="flex shrink-0 items-center gap-3 px-8 font-display text-[0.9375rem] font-medium text-navy-800">
              <Icon name={u.icon} size={20} className="text-leaf-600" />
              {u.label}
              <span className="ml-8 size-1.5 rounded-full bg-leaf-500" aria-hidden />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
