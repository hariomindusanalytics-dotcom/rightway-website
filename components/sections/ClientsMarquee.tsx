import Image from "next/image";
import { clientLogo, clients, type Client } from "@/content/clients";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

function Row({ items, reverse, duration }: { items: Client[]; reverse?: boolean; duration: string }) {
  const doubled = [...items, ...items];
  return (
    <div className="group mask-x flex overflow-hidden">
      <ul
        className={`flex shrink-0 gap-4 py-2 pr-4 group-hover:[animation-play-state:paused] ${reverse ? "animate-marquee-reverse" : "animate-marquee"}`}
        style={{ ["--marquee-duration" as string]: duration }}
      >
        {doubled.map((c, i) => (
          <li key={`${c.key}-${i}`} aria-hidden={i >= items.length}
            className="grid h-24 w-44 shrink-0 place-items-center rounded-2xl border border-line bg-white px-6 transition-all duration-500 hover:border-navy-200 hover:shadow-[var(--shadow-card)] sm:h-28 sm:w-52">
            <Image src={clientLogo(c.key)} alt={c.name} width={200} height={100}
              className="max-h-14 w-auto max-w-full object-contain transition-transform duration-500 hover:scale-105" />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ClientsMarquee({ cta = true }: { cta?: boolean }) {
  const half = Math.ceil(clients.length / 2);
  return (
    <section className="section-y overflow-hidden bg-paper">
      <div className="container-x flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <SectionHeading
          eyebrow="Our Clients"
          title={<>Trusted by <span className="hl">500+ brands</span> across India.</>}
          lead="From India's leading pharmaceutical companies to tiles, cosmetics and food brands, and many more."
        />
        {cta && (
          <div data-reveal="up" className="shrink-0">
            <Button href="/clients" variant="outline">View all clients</Button>
          </div>
        )}
      </div>
      <div className="mt-14 space-y-4">
        <Row items={clients.slice(0, half)} duration="70s" />
        <Row items={clients.slice(half)} duration="64s" reverse />
      </div>
    </section>
  );
}
