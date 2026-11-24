import Image from "next/image";
import { Eye, Target } from "lucide-react";
import { company } from "@/content/company";
import { Button } from "@/components/ui/Button";
import { CornerCuts } from "@/components/ui/CornerCuts";
import { SectionHeading } from "@/components/ui/SectionHeading";

type IntroImage = { src: string; alt: string; /** "landscape" = 3:2 frame for wide photos (default: portrait 4:5). */ frame?: "landscape" };

const defaultImage: IntroImage = { src: "/images/factory/headquarters.webp", alt: "Rightway Packaging Industries headquarters building", frame: "landscape" };

export function AboutIntro({ withLink = true, image = defaultImage }: { withLink?: boolean; image?: IntroImage }) {
  return (
    <section className="section-y relative overflow-hidden bg-white">
      <div className="container-x grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeading
            eyebrow="About Rightway"
            title={<>A precision-driven partner for <span className="hl">brands that can&apos;t compromise.</span></>}
            lead={company.description}
          />

          <div data-reveal-stagger className="mt-10 grid gap-4 sm:grid-cols-2">
            <ValueCard icon={<Eye size={22} strokeWidth={1.75} />} title="Our Vision" text={company.vision} tone="navy" />
            <ValueCard icon={<Target size={22} strokeWidth={1.75} />} title="Our Mission" text={company.mission} tone="leaf" />
          </div>

          {withLink && (
            <div data-reveal="up" className="mt-10">
              <Button href="/about" variant="outline">More about us</Button>
            </div>
          )}
        </div>

        <div data-reveal="scale" className="relative">
          <div className={`relative overflow-hidden rounded-2xl bg-navy-50 ${image.frame === "landscape" ? "aspect-[3/2]" : "aspect-[4/5] sm:aspect-[5/5] lg:aspect-[4/5]"}`}>
            <div data-parallax="0.08" className="absolute inset-[-10%_0]">
              <Image src={image.src} alt={image.alt}
                fill sizes="(min-width:1024px) 600px, 100vw" className="object-cover object-[50%_45%]" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/55 via-transparent to-transparent" />
            <CornerCuts size={96} />
          </div>

          <div className="absolute -bottom-8 left-6 right-6 flex items-center gap-5 rounded-2xl bg-white p-5 shadow-[var(--shadow-lift)] sm:left-auto sm:right-[-1.5rem] sm:w-[22rem]">
            <div className="grid size-16 shrink-0 place-items-center rounded-xl bg-navy-800 font-display text-white">
              <span className="text-center leading-none"><span className="block text-[0.6875rem] font-medium uppercase tracking-widest text-leaf-400">Est.</span><span className="text-xl font-semibold">{company.founded}</span></span>
            </div>
            <p className="text-sm leading-snug">
              <span className="block font-display text-base font-semibold text-ink">Mahagujarat Industrial Estate</span>
              Changodar, Ahmedabad. A modern facility built for scale.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ValueCard({ icon, title, text, tone }: { icon: React.ReactNode; title: string; text: string; tone: "navy" | "leaf" }) {
  return (
    <div className="group card relative overflow-hidden p-6 transition-shadow duration-500 hover:shadow-[var(--shadow-lift)]">
      <span className={`grid size-12 place-items-center rounded-xl ${tone === "navy" ? "bg-navy-800 text-white" : "bg-leaf-500 text-navy-900"}`}>{icon}</span>
      <h3 className="t-h4 mt-5">{title}</h3>
      <p className="t-small mt-2">{text}</p>
      <span aria-hidden className={`absolute -right-8 -top-8 size-16 rotate-45 transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-150 ${tone === "navy" ? "bg-navy-100" : "bg-leaf-100"}`} />
    </div>
  );
}
