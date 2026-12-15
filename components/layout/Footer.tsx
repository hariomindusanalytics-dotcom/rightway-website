import Image from "next/image";
import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { company, contact, certifications } from "@/content/company";
import { footerNav } from "@/content/navigation";
import { mapsLink } from "@/lib/utils";
import { EmailText } from "@/components/ui/EmailText";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { CopyrightYear } from "./CopyrightYear";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-950 text-navy-100/75">
      {/* Brochure footer band: diagonal leaf + navy stripe */}
      <div aria-hidden className="relative h-3 w-full bg-leaf-500">
        <div className="absolute inset-y-0 right-0 w-[62%] bg-navy-700 [clip-path:polygon(2.5%_0,100%_0,100%_100%,0_100%)]" />
      </div>

      {/* 1024–1279: the contact column gets a bigger share so the email and hours stay on one line each. */}
      <div className="container-x relative grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.25fr_0.8fr_1fr_1.35fr] lg:gap-8 lg:py-20 xl:grid-cols-[1.35fr_0.8fr_1fr_1.2fr] xl:gap-10">
        <div className="max-w-sm">
          <div className="inline-flex rounded-2xl bg-white px-4 py-3">
            <Image src="/brand/rightway-logo.png" alt={company.name} width={1038} height={240} className="h-9 w-auto" />
          </div>
          <p className="mt-6 text-[0.9375rem] leading-relaxed">
            Precision printing and packaging for India&apos;s leading pharmaceutical, cosmetics and FMCG brands since {company.founded}.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {certifications.map((c) => (
              <li key={c.key} className="rounded-full border border-white/12 px-3 py-1 text-xs font-medium text-white/80">{c.name}</li>
            ))}
          </ul>
          <ul className="mt-6 flex gap-3" aria-label="Follow Rightway">
            {contact.socials.map((s) => (
              <li key={s.key}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`Rightway on ${s.label}`} title={s.label}
                  className="grid size-10 place-items-center rounded-full border border-white/12 text-white/80 transition-colors duration-300 hover:border-leaf-500 hover:bg-leaf-500 hover:text-navy-900">
                  <SocialIcon name={s.key} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <FooterCol title="Company" links={footerNav.company} />
        <FooterCol title="Services" links={footerNav.services} />

        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-[0.16em] text-white">Get in touch</h3>
          <ul className="mt-6 space-y-4 text-[0.9375rem]">
            {contact.phones.map((p) => (
              <li key={p.href}>
                <a href={p.href} className="flex items-center gap-3 transition-colors hover:text-leaf-400"><Phone size={16} className="text-leaf-500" />{p.label}</a>
              </li>
            ))}
            {contact.emails.map((e) => (
              <li key={e.href}>
                <a href={e.href} className="flex items-center gap-3 transition-colors hover:text-leaf-400">
                  <Mail size={16} className="shrink-0 text-leaf-500" />
                  <EmailText email={e.label} className="min-w-0 [overflow-wrap:anywhere]" />
                </a>
              </li>
            ))}
            <li className="flex items-center gap-3"><Clock size={16} className="shrink-0 text-leaf-500" />{contact.hours}</li>
          </ul>
        </div>
      </div>

      <div className="container-x grid gap-4 border-t border-white/10 py-8 md:grid-cols-2">
        {contact.addresses.map((a) => (
          <a key={a.key} href={mapsLink(a.mapQuery)} target="_blank" rel="noopener noreferrer" className="group flex gap-3 text-sm leading-relaxed">
            <MapPin size={18} className="mt-0.5 shrink-0 text-leaf-500" />
            <span>
              <span className="block font-semibold text-white transition-colors group-hover:text-leaf-400">{a.title}</span>
              {a.lines.join(" ")}
            </span>
          </a>
        ))}
      </div>

      <div className="border-t border-white/10">
        {/* Stacked below lg (three items don't fit one row on tablets). In the row layout the extra right padding
            keeps "Privacy Policy" clear of the floating WhatsApp button until the page is wide enough. */}
        <div className="container-x flex flex-col items-start justify-between gap-3 py-6 text-[0.8125rem] text-white/50 lg:flex-row lg:items-center lg:pr-24 min-[1400px]:pr-10">
          <div>
            <p>© <CopyrightYear /> {company.name}. All rights reserved.</p>
            <p className="mt-1 text-navy-100 lg:whitespace-nowrap">
              Website designed by{" "}
              <a href="https://www.indaswebstudio.com/" target="_blank" rel="nofollow noopener"
                className="py-1 font-semibold text-leaf-400 underline underline-offset-4">Indas Web Studio</a>
            </p>
          </div>
          <p className="font-display font-medium text-white/70">{company.motto}</p>
          <Link href="/privacy-policy" className="transition-colors hover:text-white">Privacy Policy</Link>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: readonly { label: string; href: string }[] }) {
  return (
    <div>
      <h3 className="font-display text-sm font-semibold uppercase tracking-[0.16em] text-white">{title}</h3>
      <ul className="mt-6 space-y-3 text-[0.9375rem]">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="transition-colors hover:text-leaf-400">{l.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
