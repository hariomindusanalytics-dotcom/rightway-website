"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { services } from "@/content/services";
import { Icon } from "@/components/ui/Icon";
import { useHorizontalPin } from "@/components/motion/useHorizontalPin";

export function ServicesShowcase() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);

  useHorizontalPin(section, track, (p) => {
    if (bar.current) bar.current.style.transform = `scaleX(${p})`;
  });

  return (
    <section ref={section} data-pin="services" className="relative overflow-hidden bg-white lg:flex lg:h-svh lg:flex-col lg:justify-center lg:pt-[76px]">
      <div className="container-x pt-[clamp(4.5rem,3rem+6vw,8.5rem)] lg:pt-0">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p data-reveal="up" className="t-eyebrow">Our Services</p>
            <h2 data-split className="t-h2 mt-5">Comprehensive printing &amp; <span className="hl">packaging solutions.</span></h2>
          </div>
          <div data-reveal="up" className="flex items-center gap-6">
            <span className="hidden h-[3px] w-40 overflow-hidden rounded-full bg-line lg:block">
              <span ref={bar} className="block h-full origin-left scale-x-0 rounded-full bg-leaf-500" />
            </span>
            <Link href="/services" className="link-arrow">All services <ArrowRight size={17} /></Link>
          </div>
        </div>
      </div>

      <div
        ref={track}
        className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-[clamp(4.5rem,3rem+6vw,8.5rem)] sm:px-8 lg:mt-[clamp(1.25rem,4svh,3.5rem)] lg:snap-none lg:overflow-visible lg:pb-[clamp(1.25rem,5svh,4rem)] lg:pl-[max(2.5rem,calc((100vw-1280px)/2+2.5rem))] lg:pr-[10vw]"
      >
        {services.map((s, i) => (
          <Link
            key={s.slug}
            href={`/services/${s.slug}`}
            className="group relative flex w-[82vw] max-w-[400px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-line bg-white transition-shadow duration-500 hover:shadow-[var(--shadow-lift)] sm:w-[380px] lg:w-[400px]"
          >
            <div className="relative aspect-[16/11] overflow-hidden bg-paper lg:aspect-auto lg:h-[clamp(7.5rem,calc(100svh-35rem),17rem)]">
              <Image src={s.image} alt={s.imageAlt} fill sizes="400px"
                className={`transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-[1.06] ${s.imageContain ? "object-contain p-8" : "object-cover"}`} />
              <span className="absolute left-4 top-4 grid size-11 place-items-center rounded-xl bg-white/95 text-navy-800 shadow-sm backdrop-blur">
                <Icon name={s.icon} size={20} />
              </span>
              <span className="absolute right-4 top-4 font-display text-sm font-semibold text-white mix-blend-difference">
                {String(i + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}
              </span>
            </div>
            <div className="flex flex-1 flex-col p-6 lg:p-7 lg:[@media(max-height:820px)]:p-6">
              <h3 className="t-h3">{s.title}</h3>
              <p className="t-small mt-3 line-clamp-3 lg:[@media(max-height:820px)]:mt-2 lg:[@media(max-height:820px)]:line-clamp-2">{s.short}</p>
              {s.variants && (
                <ul className="mt-5 flex flex-wrap gap-1.5 lg:[@media(max-height:820px)]:hidden">
                  {s.variants.items.slice(0, 3).map((v) => <li key={v.name} className="chip !h-7 !text-xs">{v.name}</li>)}
                  {s.variants.items.length > 3 && <li className="chip !h-7 !bg-leaf-50 !text-xs !text-leaf-800">+{s.variants.items.length - 3}</li>}
                </ul>
              )}
              <span className="mt-auto flex items-center justify-between pt-6 lg:[@media(max-height:820px)]:pt-4 font-display text-sm font-semibold text-navy-800">
                Explore service
                <span className="grid size-10 place-items-center rounded-full bg-navy-50 transition-all duration-500 group-hover:rotate-45 group-hover:bg-leaf-500 group-hover:text-navy-900">
                  <ArrowUpRight size={18} />
                </span>
              </span>
            </div>
          </Link>
        ))}

        <Link
          href="/contact"
          className="group relative flex w-[82vw] max-w-[400px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-2xl bg-navy-800 p-8 text-white sm:w-[380px] lg:w-[400px]"
        >
          <span aria-hidden className="absolute -right-16 -top-16 size-56 rotate-45 bg-navy-700" />
          <span aria-hidden className="absolute -bottom-20 -left-10 h-60 w-24 rotate-45 bg-leaf-500" />
          <span className="relative t-eyebrow on-dark">Custom requirement?</span>
          <span className="relative">
            <span className="block font-display text-[2rem] font-semibold leading-tight tracking-tight">
              Tell us what you need. We&apos;ll engineer the right pack.
            </span>
            <span className="mt-8 inline-flex items-center gap-3 font-display font-semibold text-leaf-400">
              Send an enquiry
              <ArrowRight size={18} className="transition-transform duration-500 group-hover:translate-x-1.5" />
            </span>
          </span>
        </Link>
      </div>
    </section>
  );
}
