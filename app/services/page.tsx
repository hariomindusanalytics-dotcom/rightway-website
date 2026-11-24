import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Finishes } from "@/components/sections/Finishes";
import { SheetToShelf } from "@/components/sections/SheetToShelf";
import { CtaBand } from "@/components/sections/CtaBand";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { services } from "@/content/services";
import { PageReveals } from "@/components/motion/PageReveals";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Mono cartons, brochures, labels & stickers, catch covers, inserts, flyers and special finishes, all under one roof in Ahmedabad.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Services" }]}
        eyebrow="Our Services"
        title={<>Comprehensive printing &amp; <span className="hl">packaging solutions.</span></>}
        lead="From artwork to dispatch, five capabilities that let one partner handle your entire packaging requirement."
      >
        <Button href="/contact">Enquire Now</Button>
      </PageHero>

      <section className="section-y bg-white">
        <div className="container-x">
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              // 5 services: a wide first card fills the grid exactly (lg: 2+1 / 3, md: 2 / 2 / 2).
              <li key={s.slug} data-reveal="up" data-reveal-delay={String((i % 3) * 0.08)} className={i === 0 ? "md:col-span-2" : ""}>
                <Link href={`/services/${s.slug}`} className="group card flex h-full flex-col overflow-hidden transition-shadow duration-500 hover:shadow-[var(--shadow-lift)]">
                  <div className={`relative overflow-hidden bg-paper ${i === 0 ? "aspect-[16/8]" : "aspect-[16/11]"}`}>
                    <Image src={s.image} alt={s.imageAlt} fill sizes={i === 0 ? "(min-width:1024px) 820px, 100vw" : "(min-width:1024px) 400px, (min-width:768px) 50vw, 100vw"}
                      className={`transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-105 ${s.imageContain ? "object-contain p-8" : "object-cover"}`} />
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <div className="flex items-center gap-3">
                      <span className="grid size-10 place-items-center rounded-xl bg-leaf-50 text-leaf-700"><Icon name={s.icon} size={19} /></span>
                      <span className="font-display text-sm font-semibold text-muted">{String(i + 1).padStart(2, "0")}</span>
                    </div>
                    <h2 className="t-h3 mt-5">{s.title}</h2>
                    <p className="t-small mt-2">{s.short}</p>
                    <span className="mt-auto flex items-center justify-between pt-6 font-display text-sm font-semibold text-navy-800">
                      Learn more
                      <span className="grid size-10 place-items-center rounded-full bg-navy-50 transition-all duration-500 group-hover:rotate-45 group-hover:bg-leaf-500 group-hover:text-navy-900">
                        <ArrowUpRight size={18} />
                      </span>
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <SheetToShelf />
      <Finishes />
      <CtaBand />
      <PageReveals />
    </>
  );
}
