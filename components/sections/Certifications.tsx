import Image from "next/image";
import { certifications, company } from "@/content/company";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Certifications() {
  return (
    <section className="section-y bg-white">
      <div className="container-x">
        <SectionHeading
          align="center"
          eyebrow="Certifications"
          title={<>Certified standards. <span className="hl">Consistent quality.</span></>}
          lead="Our commitment to quality, safety and responsible business practices is backed by recognised certifications and compliance standards."
        />

        <ul data-reveal-stagger="scale" className="mx-auto mt-14 grid max-w-5xl grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
          {certifications.map((c) => (
            <li key={c.key} className="group card relative flex flex-col items-center overflow-hidden px-5 pb-6 pt-8 text-center transition-all duration-500 hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]">
              <span aria-hidden className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-leaf-500 transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-x-100" />
              <div className="relative grid h-24 w-full place-items-center">
                <Image src={c.logo} alt={`${c.name} certification`} width={240} height={240} className="max-h-24 w-auto max-w-[80%] object-contain" />
              </div>
              <h3 className="t-h4 mt-6">{c.name}</h3>
              <p className="mt-1 text-[0.8125rem] text-muted">{c.detail}</p>
            </li>
          ))}
        </ul>

        <p data-reveal="up" className="mt-12 text-center font-display text-lg font-medium text-navy-800">
          &ldquo;{company.qualityLine}&rdquo;
        </p>
      </div>
    </section>
  );
}
