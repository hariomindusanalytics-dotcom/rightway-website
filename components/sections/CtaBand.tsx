import { company, contact } from "@/content/company";
import { Button } from "@/components/ui/Button";
import { whatsappLink } from "@/lib/utils";

export function CtaBand({ title, text }: { title?: React.ReactNode; text?: string }) {
  return (
    <section className="relative bg-white pb-20 pt-6 lg:pb-28">
      <div className="container-x">
        <div data-reveal="scale" className="relative isolate overflow-hidden rounded-2xl bg-navy-800 px-6 py-16 sm:px-12 lg:px-16 lg:py-20">
          {/* brochure footer motif: diagonal leaf + navy shards */}
          <div aria-hidden className="absolute -right-24 -top-24 -z-10 size-[26rem] rotate-45 bg-navy-700" />
          <div aria-hidden className="absolute -right-10 top-1/2 -z-10 hidden h-[30rem] w-40 -translate-y-1/2 rotate-[35deg] bg-leaf-500 md:block" />
          <div aria-hidden className="absolute -bottom-6 -right-6 -z-10 size-24 rotate-45 bg-leaf-500 md:hidden" />
          <div aria-hidden className="bg-dieline absolute inset-0 -z-10 opacity-[0.12] invert" />

          <div className="max-w-2xl">
            <p className="t-eyebrow on-dark">{company.tagline}</p>
            <h2 data-split className="t-h1 mt-5 !text-white">
              {title ?? <>Let&apos;s build packaging that <span className="text-leaf-400">builds your brand.</span></>}
            </h2>
            <p className="t-lead mt-6 !text-navy-100/80">
              {text ?? "Share your requirement (carton size, quantity and finish) and our team will get back to you within one working day."}
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button href="/contact" variant="leaf">Enquire Now</Button>
              <Button href={whatsappLink(contact.whatsapp, "Hello Rightway, I have a packaging requirement.")} variant="ghost-light" arrow={false}>
                Chat on WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
