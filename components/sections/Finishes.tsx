import Image from "next/image";
import { finishes } from "@/content/services";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Finishes() {
  return (
    <section className="section-y relative overflow-hidden bg-paper">
      <div aria-hidden className="bg-dieline absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent,#000_30%,#000_70%,transparent)]" />
      <div className="container-x relative">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Premium Print Finishes"
            title={<>Finishes that <span className="hl">earn the second look.</span></>}
            lead="Enhance your brand with premium finishes for exceptional shelf appeal. Hover a card to see the detail up close."
          />
        </div>

        <ul data-reveal-stagger className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5 lg:gap-5">
          {finishes.map((f, i) => (
            <li key={f.key} className={`finish-card group ${i === 4 ? "col-span-2 md:col-span-1" : ""}`} data-effect={f.effect}>
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-white">
                <Image src={`/images/finishes/${f.key}.webp`} alt={`${f.title} on a Rightway carton`} fill sizes="(min-width:1024px) 240px, 45vw"
                  className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-105" />
                <Image src={`/images/finishes/${f.key}-detail.webp`} alt="" fill sizes="(min-width:1024px) 240px, 45vw"
                  className="object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
                <span aria-hidden className="finish-sheen" />
                <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 font-display text-[0.6875rem] font-semibold tracking-wider text-navy-800 backdrop-blur">
                  0{i + 1}
                </span>
              </div>
              <h3 className="t-h4 mt-4">{f.title}</h3>
              <p className="t-small mt-1 text-muted">{f.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
