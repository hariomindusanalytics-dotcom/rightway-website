import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/sections/PageHero";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { Certifications } from "@/components/sections/Certifications";
import { CtaBand } from "@/components/sections/CtaBand";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MachineLogo } from "@/components/ui/MachineLogo";
import { machineBrands, machineList, totalMachines } from "@/content/infrastructure";
import { PageReveals } from "@/components/motion/PageReveals";

export const metadata: Metadata = {
  title: "Infrastructure",
  description:
    "Komori 6 & 5 colour offset presses, Heidelberg, Bobst die-cutting and folder-gluers with inline inspection, Gallus flexo and more, all in-house at Changodar, Ahmedabad.",
};

export default function InfrastructurePage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Infrastructure" }]}
        eyebrow="Infrastructure"
        title={<>World-class machines. <span className="hl">Under one roof.</span></>}
        lead={`${totalMachines} machines from ${machineBrands.length} global brands, covering printing, coating, die-cutting, folding, gluing and finishing at our Changodar plant.`}
        image="/images/machines/komori-lithrone.webp"
        imageAlt="Komori offset press at Rightway"
      />

      <section className="section-y bg-white">
        <div className="container-x">
          <SectionHeading eyebrow="Machine list" title={<>Every stage, <span className="hl">in-house.</span></>}
            lead="Owning the full production line means tighter quality control, faster turnarounds and no hand-offs to third parties." />

          {/* Brand logo + its machines as plain points, two columns on desktop like the client's printed sheet
              (slightly smaller logo tiles at 1024–1279 so the points keep room). */}
          <ul data-reveal-stagger className="mt-14 grid border-b border-line lg:grid-cols-2 lg:gap-x-10 xl:gap-x-14">
            {machineList.map(({ brand, machines }) => (
              <li key={brand} className="flex flex-col gap-5 border-t border-line py-7 sm:flex-row sm:items-start sm:gap-8 lg:gap-6 xl:gap-8">
                <div className="grid h-20 w-36 shrink-0 place-items-center rounded-2xl border border-line bg-white px-4 sm:h-24 sm:w-44 sm:px-5 lg:h-20 lg:w-36 lg:px-4 xl:h-24 xl:w-44 xl:px-5">
                  <MachineLogo brand={brand} />
                </div>
                <ul className="space-y-2.5 sm:pt-2" aria-label={`${brand} machines`}>
                  {machines.map((m) => {
                    const cut = m.name.lastIndexOf(" ") + 1;
                    return (
                      <li key={m.name} className="flex items-start gap-3 text-[0.9375rem] leading-snug text-ink">
                        <span aria-hidden className="mt-[0.45em] size-1.5 shrink-0 rotate-45 bg-leaf-500" />
                        {m.qty > 1 ? (
                          // The quantity chip stays on the line of the name's last word.
                          <span>
                            {m.name.slice(0, cut)}
                            <span className="whitespace-nowrap">
                              {m.name.slice(cut)}
                              <span className="ml-2 inline-block rounded-md bg-leaf-100 px-1.5 py-px align-[0.1em] font-display text-xs font-semibold text-leaf-800">×{m.qty}</span>
                            </span>
                          </span>
                        ) : (
                          <span>{m.name}</span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-paper pb-[clamp(4.5rem,3rem+6vw,8.5rem)]">
        <div className="container-x">
          {/* Phones: no fixed ratio, the banner grows with its caption (a 16:9 box clipped it) and the shade runs
              bottom-up because the caption spans the full width. From sm the original 16:9 / 21:9 layout applies. */}
          <div data-reveal="scale" className="relative flex min-h-[18rem] items-end overflow-hidden rounded-2xl bg-navy-50 sm:aspect-[16/9] sm:min-h-0 lg:aspect-[21/9]">
            <div data-parallax="0.1" className="absolute inset-[-12%_0]">
              {/* Same 4:3 client photo as the hero; the wide frame crops it to the middle of the press line. */}
              <Image src="/images/machines/komori-lithrone.webp" alt="Komori press line on the Rightway shop floor" fill sizes="100vw" className="object-cover" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/40 to-transparent sm:bg-gradient-to-r sm:from-navy-950/75 sm:via-navy-950/25" />
            <div className="relative max-w-lg p-8 lg:p-12">
              <p className="t-eyebrow on-dark">Flagship press</p>
              <p className="mt-4 font-display text-2xl font-semibold leading-snug text-white lg:text-3xl">Komori LS 6-colour with inline coater: vibrant, consistent colour at speed.</p>
            </div>
          </div>
        </div>
      </section>

      <ProcessTimeline />
      <Certifications />
      <CtaBand />
      <PageReveals />
    </>
  );
}
