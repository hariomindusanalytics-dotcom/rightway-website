import Image from "next/image";
import { machineBrands, machineGroups, totalMachines } from "@/content/infrastructure";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { MachineLogo } from "@/components/ui/MachineLogo";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function InfraTeaser() {
  return (
    <section className="section-y relative overflow-hidden bg-white">
      <div className="container-x grid gap-16 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
        <div className="order-2 lg:order-1">
          <div data-reveal="scale" className="relative aspect-[5/4] overflow-hidden rounded-2xl bg-navy-50">
            <div data-parallax="0.08" className="absolute inset-[-10%_0]">
              <Image src="/images/machines/komori-lithrone.webp" alt="Komori multi-colour offset press at Rightway" fill
                sizes="(min-width:1024px) 560px, 100vw" className="object-cover" />
            </div>
            <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-4 rounded-2xl bg-white/90 p-4 backdrop-blur-md">
              <div>
                <p className="font-display text-sm font-semibold text-ink">Komori LS 6 Colour + Coater</p>
                <p className="text-[0.8125rem] text-muted">Our flagship offset press</p>
              </div>
              <span className="chip !bg-leaf-100 !text-leaf-800">Offset</span>
            </div>
          </div>

          <ul data-reveal-stagger className="mt-6 grid grid-cols-3 gap-3">
            {[
              { v: `${totalMachines}`, l: "Machines" },
              { v: `${machineBrands.length}`, l: "Global brands" },
              { v: `${machineGroups.length}`, l: "Process stages" },
            ].map((s) => (
              <li key={s.l} className="rounded-2xl border border-line p-4 text-center">
                <span className="block font-display text-3xl font-semibold tracking-tight text-navy-800" data-count={s.v}>{s.v}</span>
                <span className="text-[0.8125rem] text-muted">{s.l}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="order-1 lg:order-2">
          <SectionHeading
            eyebrow="Infrastructure"
            title={<>World-class machines. <span className="hl">Under one roof.</span></>}
            lead="From Komori and Heidelberg presses to Bobst die-cutting and folder-gluers with inline inspection, every stage of production happens in-house at Changodar."
          />

          <ul data-reveal-stagger className="mt-10 grid gap-3 sm:grid-cols-2">
            {machineGroups.map((g) => (
              <li key={g.category} className="group flex items-start gap-4 rounded-2xl border border-line p-4 transition-colors duration-300 hover:border-navy-200 hover:bg-navy-50/60">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-leaf-50 text-leaf-700 transition-colors group-hover:bg-navy-800 group-hover:text-white">
                  <Icon name={g.icon} size={20} />
                </span>
                <span>
                  <span className="t-h4 block text-[0.9375rem]">{g.category}</span>
                  <span className="mt-0.5 block text-[0.8125rem] leading-snug text-muted">
                    {[...new Set(g.machines.map((m) => m.brand).filter((b) => b !== "—"))].join(" · ") || "In-house"}
                  </span>
                </span>
              </li>
            ))}
          </ul>

          <div data-reveal="up" className="mt-10">
            <Button href="/infrastructure" variant="primary">View infrastructure</Button>
          </div>
        </div>
      </div>

      <div className="mask-x mt-20 flex overflow-hidden border-y border-line py-6" aria-hidden>
        <div className="flex shrink-0 animate-marquee-reverse [--marquee-duration:46s]">
          {[...machineBrands, ...machineBrands, ...machineBrands, ...machineBrands].map((b, i) => (
            <span key={i} className="flex shrink-0 items-center gap-10 px-5">
              <MachineLogo brand={b} decorative />
              <span className="size-2 rotate-45 bg-leaf-500/60" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
