import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/sections/PageHero";
import { Certifications } from "@/components/sections/Certifications";
import { CtaBand } from "@/components/sections/CtaBand";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { clientLogo, clients } from "@/content/clients";
import { industries } from "@/content/company";
import { PageReveals } from "@/components/motion/PageReveals";

export const metadata: Metadata = {
  title: "Clients & Certifications",
  description:
    "Trusted by 500+ brands including Intas, Cadila, Somany, Cera and Asian Granito. ISO 9001, ISO 22000:2018, SEDEX and GMP certified.",
};

export default function ClientsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Clients & Certifications" }]}
        eyebrow="Our Clients"
        title={<>Trusted by <span className="hl">500+ brands</span> across India.</>}
        lead="Pharmaceutical leaders, cosmetics houses, FMCG and building-material brands rely on Rightway for consistent, on-time packaging."
      />

      <section className="section-y bg-white">
        <div className="container-x">
          <ul data-reveal-stagger className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6">
            {clients.map((c) => (
              <li key={c.key} className="group grid aspect-[3/2] place-items-center rounded-2xl border border-line bg-white p-5 transition-all duration-500 hover:border-navy-200 hover:shadow-[var(--shadow-card)]">
                <Image src={clientLogo(c.key)} alt={c.name} width={200} height={100}
                  className="max-h-14 w-auto max-w-full object-contain transition-transform duration-500 group-hover:scale-105" />
              </li>
            ))}
            <li className="grid aspect-[3/2] place-items-center rounded-2xl bg-navy-800 p-5 text-center">
              <span className="font-display text-lg font-semibold leading-tight text-white">and many<br /><span className="text-leaf-400">more…</span></span>
            </li>
          </ul>
        </div>
      </section>

      <section className="section-y bg-paper">
        <div className="container-x">
          <SectionHeading eyebrow="Industries" title={<>Sectors <span className="hl">we serve.</span></>} />
          <ul data-reveal-stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
