import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { company, contact } from "@/content/company";
import { PageReveals } from "@/components/motion/PageReveals";

export const metadata: Metadata = { title: "Privacy Policy", robots: { index: false } };

// TODO(client): have this reviewed before launch.
const sections = [
  {
    h: "Information we collect",
    p: "When you submit an enquiry, we collect the details you provide, such as your name, company, phone number, email address and requirement details.",
  },
  {
    h: "How we use it",
    p: "We use this information only to respond to your enquiry, prepare quotations, and communicate about your order. We do not sell or rent your information to anyone.",
  },
  {
    h: "Analytics",
    p: "We may use privacy-friendly analytics to understand how visitors use this website. This data is aggregated and does not identify you personally.",
  },
  {
    h: "Contact",
    p: `For any privacy question, or to request deletion of your data, write to ${contact.emails[0].label}.`,
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero crumbs={[{ label: "Privacy Policy" }]} eyebrow="Legal" title="Privacy Policy" lead={`How ${company.name} handles the information you share with us.`} />
      <section className="section-y bg-white">
        <div className="container-x max-w-3xl space-y-10">
          {sections.map((s) => (
            <div key={s.h}>
              <h2 className="t-h3">{s.h}</h2>
              <p className="t-body mt-3">{s.p}</p>
            </div>
          ))}
        </div>
      </section>
      <PageReveals />
    </>
  );
}
