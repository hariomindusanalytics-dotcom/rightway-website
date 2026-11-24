import Image from "next/image";
import { Quote } from "lucide-react";
import { director } from "@/content/company";
import { Button } from "@/components/ui/Button";

export function DirectorQuote({ full = false }: { full?: boolean }) {
  return (
    <section className="section-y relative overflow-hidden bg-white">
      <div className="container-x grid items-center gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
        <div data-reveal="scale" className="relative mx-auto w-full max-w-sm">
          <div aria-hidden className="absolute -inset-4 -rotate-3 rounded-2xl bg-leaf-100" />
          <div className="relative aspect-square overflow-hidden rounded-2xl bg-navy-50">
            <Image src={director.image} alt={director.name} fill sizes="380px" className="object-cover" />
          </div>
          <div className="absolute -bottom-6 left-1/2 w-[85%] -translate-x-1/2 rounded-2xl bg-navy-800 px-5 py-4 text-center text-white shadow-[var(--shadow-lift)]">
            <p className="font-display text-base font-semibold">{director.name}</p>
            <p className="text-[0.8125rem] text-leaf-400">{director.role}</p>
          </div>
        </div>

        <div>
          <p data-reveal="up" className="t-eyebrow">Director&apos;s Message</p>
          <Quote aria-hidden size={56} strokeWidth={1.25} className="mt-6 -scale-x-100 text-leaf-500" />
          <blockquote>
            <p data-split className="t-h2 mt-4 !font-medium !leading-[1.25]">{director.quote}</p>
          </blockquote>
          {full ? (
            <div data-reveal-stagger className="mt-8 space-y-4">
              {director.message.slice(1).map((p) => <p key={p.slice(0, 20)} className="t-body">{p}</p>)}
            </div>
          ) : (
            <>
              <p data-reveal="up" className="t-lead mt-8">{director.message[1]}</p>
              <div data-reveal="up" className="mt-8"><Button href="/about#director" variant="outline">Read the full message</Button></div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
