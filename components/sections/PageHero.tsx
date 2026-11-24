import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { CornerCuts } from "@/components/ui/CornerCuts";

type Crumb = { label: string; href?: string };

export function PageHero({ eyebrow, title, lead, crumbs, image, imageAlt, imageContain, children }: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  crumbs: Crumb[];
  image?: string;
  imageAlt?: string;
  imageContain?: boolean;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-cream pt-[72px] lg:pt-20">
      <div aria-hidden className="bg-dieline absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_30%_30%,#000_10%,transparent_70%)]" />
      <div aria-hidden className="absolute -right-40 -top-56 -z-10 size-[36rem] rounded-full bg-leaf-200/40 blur-[120px]" />

      <div className={`container-x grid items-center gap-12 py-14 lg:py-20 ${image ? "lg:grid-cols-[1.1fr_0.9fr]" : ""}`}>
        <div className="max-w-3xl">
          <nav aria-label="Breadcrumb" data-reveal="fade">
            <ol className="flex flex-wrap items-center gap-1.5 text-[0.8125rem] text-muted">
              <li><Link href="/" className="transition-colors hover:text-navy-800">Home</Link></li>
              {crumbs.map((c) => (
                <li key={c.label} className="flex items-center gap-1.5">
                  <ChevronRight size={14} aria-hidden />
                  {c.href ? <Link href={c.href} className="transition-colors hover:text-navy-800">{c.label}</Link> : <span aria-current="page" className="font-medium text-navy-800">{c.label}</span>}
                </li>
              ))}
            </ol>
          </nav>
          <p data-reveal="up" className="t-eyebrow mt-8">{eyebrow}</p>
          <h1 data-split className="t-h1 mt-5">{title}</h1>
          {lead && <p data-reveal="up" data-reveal-delay="0.15" className="t-lead mt-6 max-w-2xl">{lead}</p>}
          {children && <div data-reveal="up" data-reveal-delay="0.25" className="mt-9">{children}</div>}
        </div>

        {image && (
          <div data-reveal="scale" className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-white shadow-[var(--shadow-lift)]">
            <Image src={image} alt={imageAlt ?? ""} fill priority sizes="(min-width:1024px) 520px, 100vw" className={imageContain ? "object-contain p-10" : "object-cover"} />
            <CornerCuts size={80} />
          </div>
        )}
      </div>
    </section>
  );
}
