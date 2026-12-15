import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { StatsBand } from "@/components/sections/StatsBand";
import { AboutIntro } from "@/components/sections/AboutIntro";
import { DirectorQuote } from "@/components/sections/DirectorQuote";
import { Journey } from "@/components/sections/Journey";
import { Certifications } from "@/components/sections/Certifications";
import { CtaBand } from "@/components/sections/CtaBand";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { industries, usps } from "@/content/company";
import { PageReveals } from "@/components/motion/PageReveals";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Since 2009, Rightway Packaging Industries has grown from a small setup into a trusted printing and packaging partner for India's pharma, cosmetics and FMCG brands.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "About" }]}
        eyebrow="About Rightway"
        title={<>Your trust, <span className="hl">our commitment.</span></>}
        lead="A precision-driven printing and packaging company built on disciplined processes, modern machinery and long-term relationships, since 2009."
        image="/images/factory/headquarters.webp"
        imageAlt="Rightway Packaging Industries headquarters building"
      />
      <StatsBand />
      <AboutIntro withLink={false} image={{ src: "/images/machines/komori-lithrone.webp", alt: "Komori offset press on the Rightway shop floor" }} />

      <section className="section-y bg-paper">
        <div className="container-x">
          <SectionHeading align="center" eyebrow="Why Rightway" title={<>Six reasons brands <span className="hl">stay with us.</span></>} />
          <ul data-reveal-stagger className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {usps.map((u, i) => (
              <li key={u.label} className="card group flex items-center gap-5 p-6 transition-shadow duration-500 hover:shadow-[var(--shadow-lift)]">
                <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-navy-50 text-navy-800 transition-colors duration-500 group-hover:bg-leaf-500 group-hover:text-navy-900">
                  <Icon name={u.icon} size={24} />
                </span>
                <span>
                  <span className="font-display text-xs font-semibold text-leaf-700">0{i + 1}</span>
                  <span className="t-h4 block">{u.label}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div id="director" className="scroll-mt-24">
        <DirectorQuote full />
      </div>
      <Journey />

      <section className="section-y bg-white">
        <div className="container-x">
          <SectionHeading eyebrow="Industries We Serve" title={<>Packaging for sectors where <span className="hl">quality is non-negotiable.</span></>} />
          <ul data-reveal-stagger className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((ind) => (
              <li key={ind.title} className="card p-7">
                <span className="grid size-12 place-items-center rounded-xl bg-leaf-100 text-leaf-700"><Icon name={ind.icon} size={22} /></span>
                <h3 className="t-h4 mt-6">{ind.title}</h3>
                <p className="t-small mt-2">{ind.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Certifications />
      <CtaBand />
      <PageReveals />
    </>
  );
}
