import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getService, services } from "@/content/services";
import { whatsappLink } from "@/lib/utils";
import { contact } from "@/content/company";
import { PageReveals } from "@/components/motion/PageReveals";

// Every slug is prerendered via generateStaticParams, so the page reads `params` directly
// instead of streaming behind a placeholder.
export const instant = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return { title: s.title, description: s.description, openGraph: { images: [s.image] } };
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const others = services.filter((x) => x.slug !== s.slug).slice(0, 3);
  const variantAspect = s.variants?.aspect;

  return (
    <>
      <PageHero
        crumbs={[{ label: "Services", href: "/services" }, { label: s.title }]}
        eyebrow="Service"
        title={s.title}
        lead={s.description}
        image={s.heroImage ?? s.image}
        imageAlt={s.heroImageAlt ?? s.imageAlt}
        imageContain={!s.heroImage && s.imageContain}
      >
        <div className="flex flex-wrap gap-3">
          <Button href="/contact">Enquire now</Button>
          <Button href={whatsappLink(contact.whatsapp, `Hello Rightway, I'd like to know more about ${s.title}.`)} variant="outline" arrow={false}>
            Ask on WhatsApp
          </Button>
        </div>
      </PageHero>

      <section className="section-y bg-white">
        <div className="container-x grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading eyebrow="What you get" title={<>Built for <span className="hl">precision and consistency.</span></>} />
            <ul className="mt-8 flex flex-wrap gap-2" aria-label="Industries">
              {s.industries.map((ind) => <li key={ind} className="chip">{ind}</li>)}
            </ul>
          </div>
          <ul data-reveal-stagger className="grid gap-4 sm:grid-cols-2">
            {s.highlights.map((h, i, all) => (
              // An odd last card spans both columns so the 2-col grid never ends half-empty.
              <li key={h.title} className={`card p-7 ${all.length % 2 === 1 && i === all.length - 1 ? "sm:col-span-2" : ""}`}>
                <span className="grid size-10 place-items-center rounded-full bg-leaf-500 text-navy-900"><Check size={18} strokeWidth={2.5} /></span>
                <h3 className="t-h4 mt-5">{h.title}</h3>
                <p className="t-small mt-2">{h.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {s.variants && (
        <section className="section-y bg-paper">
          <div className="container-x">
            <SectionHeading align="center" eyebrow={s.variants.title} title={<>Choose the <span className="hl">right format.</span></>} />
            {variantAspect ? (
              // Photo cards; flex-wrap + justify-center keeps a short last row centred.
              <ul data-reveal-stagger="scale" className="mx-auto mt-12 flex max-w-6xl flex-wrap justify-center gap-4">
                {s.variants.items.map((v) => (
                  <li
                    key={v.name}
                    className={`card group overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:border-leaf-400 ${
                      variantAspect === "square"
                        ? "w-[calc(50%_-_0.5rem)] lg:w-[calc(25%_-_0.75rem)]"
                        : "w-full sm:w-[calc(50%_-_0.5rem)] lg:w-[calc((100%_-_2rem)/3)]"
                    }`}
                  >
                    <div className={`relative overflow-hidden border-b border-line bg-white ${variantAspect === "square" ? "aspect-square" : "aspect-[3/2]"}`}>
                      {v.image ? (
                        <Image
                          src={v.image}
                          alt={`${v.name} sample`}
                          fill
                          sizes={variantAspect === "square" ? "(min-width:1024px) 290px, 50vw" : "(min-width:1024px) 380px, (min-width:640px) 50vw, 100vw"}
                          className="object-cover transition-transform duration-[1.2s] group-hover:scale-105"
                        />
                      ) : (
                        <span className="absolute inset-0 grid place-items-center bg-navy-50 text-navy-800 transition-colors group-hover:bg-navy-800 group-hover:text-white">
                          <Icon name={v.icon} size={44} />
                        </span>
                      )}
                    </div>
                    <p className="px-5 py-4 font-display text-sm font-semibold text-ink">{v.name}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <ul data-reveal-stagger="scale" className="mx-auto mt-12 grid max-w-5xl grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
                {s.variants.items.map((v) => (
                  <li key={v.name} className="card group flex flex-col items-center gap-4 px-4 py-7 text-center transition-all duration-500 hover:-translate-y-1 hover:border-leaf-400">
                    <span className="grid size-14 place-items-center rounded-2xl bg-navy-50 text-navy-800 transition-colors group-hover:bg-navy-800 group-hover:text-white">
                      <Icon name={v.icon} size={26} />
                    </span>
                    <span className="font-display text-sm font-semibold text-ink">{v.name}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      )}

      {s.gallery.length > 0 && (
        <section className="section-y bg-white">
          <div className="container-x">
            <SectionHeading eyebrow="Gallery" title={<>A closer <span className="hl">look.</span></>} />
            <ul data-reveal-stagger className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {s.gallery.map((g) => (
                <li key={g.src} className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-paper">
                  <Image src={g.src} alt={g.alt} fill sizes="(min-width:1024px) 300px, 50vw" className="object-cover transition-transform duration-[1.2s] hover:scale-105" />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="section-y bg-paper">
        <div className="container-x">
          <SectionHeading eyebrow="More services" title={<>Explore <span className="hl">related capabilities.</span></>} />
          {/* Side-by-side only from xl: narrower thirds squeeze the text to a word or two per line. */}
          <ul data-reveal-stagger className="mt-12 grid gap-4 xl:grid-cols-3">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/services/${o.slug}`} className="group card flex h-full items-center gap-5 p-5 transition-shadow duration-500 hover:shadow-[var(--shadow-lift)]">
                  <span className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-paper">
                    <Image src={o.image} alt="" fill sizes="80px" className={o.imageContain ? "object-contain p-2" : "object-cover"} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="t-h4 block">{o.title}</span>
                    <span className="mt-1 line-clamp-2 block text-[0.8125rem] text-muted">{o.short}</span>
                  </span>
                  <ArrowUpRight size={20} className="shrink-0 text-navy-800 transition-transform group-hover:rotate-45" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title={<>Need {s.title.toLowerCase()}? <span className="text-leaf-400">Let&apos;s talk specs.</span></>} />
      <PageReveals />
    </>
  );
}
