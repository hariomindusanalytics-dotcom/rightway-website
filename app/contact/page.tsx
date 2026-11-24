import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { ContactForm } from "@/components/forms/ContactForm";
import { contact } from "@/content/company";
import { mapsEmbed, mapsLink, whatsappLink } from "@/lib/utils";
import { PageReveals } from "@/components/motion/PageReveals";
import { EmailText } from "@/components/ui/EmailText";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact Rightway Packaging Industries: plant at Changodar and corporate sales office at Bopal, Ahmedabad. Call, WhatsApp or send an enquiry.",
};

export default function ContactPage() {
  const quick = [
    { icon: <Phone size={20} />, label: "Call us", value: contact.phones[0].label, href: contact.phones[0].href },
    { icon: <MessageCircle size={20} />, label: "WhatsApp", value: "Chat with our team", href: whatsappLink(contact.whatsapp, "Hello Rightway, I have an enquiry.") },
    { icon: <Mail size={20} />, label: "Email", value: <EmailText email={contact.emails[1].label} />, href: contact.emails[1].href, wide: true },
  ];

  return (
    <>
      <PageHero
        crumbs={[{ label: "Contact" }]}
        eyebrow="Contact Us"
        title={<>Let&apos;s talk <span className="hl">packaging.</span></>}
        lead="Tell us about your product and we'll recommend the right carton, label or print solution, with a quote within one working day."
        image="/images/contact/office.webp"
        imageAlt="Rightway team member taking a customer call at the sales office"
      />

      <section className="section-y bg-white !pt-0 lg:!pt-4">
        <div className="container-x">
          {/* Three across only from xl; below that the email gets a full-width row so it is never cut off. */}
          <ul data-reveal-stagger className="-mt-2 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {quick.map((q) => (
              <li key={q.label} className={`min-w-0 ${q.wide ? "sm:col-span-2 xl:col-span-1" : ""}`}>
                <a href={q.href} target={q.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer"
                  className="group card flex h-full items-center gap-4 p-5 transition-shadow duration-500 hover:shadow-[var(--shadow-lift)]">
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-navy-800 text-white transition-colors group-hover:bg-leaf-500 group-hover:text-navy-900">{q.icon}</span>
                  <span className="min-w-0">
                    <span className="block text-[0.8125rem] text-muted">{q.label}</span>
                    <span className="block font-display font-semibold text-ink [overflow-wrap:anywhere]">{q.value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-14 grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14">
            <div data-reveal="up" className="card p-6 sm:p-10">
              <h2 className="t-h3">Send us an enquiry</h2>
              <p className="t-small mt-2">Fields marked <span className="text-leaf-600">*</span> are required.</p>
              <div className="mt-8"><ContactForm /></div>
            </div>

            <div className="space-y-5">
              {contact.addresses.map((a) => (
                <article key={a.key} data-reveal="up" className="card overflow-hidden">
                  <iframe
                    title={`${a.title} location map`}
                    src={mapsEmbed(a.mapQuery)}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-48 w-full border-0 grayscale-[0.4]"
                  />
                  <div className="p-6">
                    <h3 className="t-h4 flex items-center gap-2"><MapPin size={18} className="text-leaf-600" />{a.title}</h3>
                    <address className="t-small mt-2 not-italic">{a.lines.join(" ")}</address>
                    <a href={mapsLink(a.mapQuery)} target="_blank" rel="noopener noreferrer" className="link-arrow mt-4 text-sm">Get directions →</a>
                  </div>
                </article>
              ))}
              <p data-reveal="up" className="flex items-center gap-3 rounded-2xl bg-paper px-5 py-4 text-sm">
                <Clock size={18} className="text-leaf-600" /> {contact.hours}
              </p>
            </div>
          </div>
        </div>
      </section>
      <PageReveals />
    </>
  );
}
