import type { Metadata, Viewport } from "next";
import { Inter, Poppins } from "next/font/google";
import { company, contact } from "@/content/company";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingContact } from "@/components/layout/FloatingContact";
import { Preloader } from "@/components/layout/Preloader";
import "./globals.css";

const poppins = Poppins({ variable: "--font-poppins", subsets: ["latin"], weight: ["500", "600", "700"], display: "swap" });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(company.url),
  title: {
    default: `${company.name} | Mono Cartons, Labels & Offset Printing in Ahmedabad`,
    template: `%s | ${company.name}`,
  },
  description:
    "Rightway Packaging Industries, Changodar (Ahmedabad): premium printed mono cartons, labels & stickers, brochures and offset printing for pharma, cosmetics and FMCG brands since 2009. ISO 9001, ISO 22000, SEDEX & GMP certified.",
  keywords: [
    "mono carton manufacturer Ahmedabad", "pharma carton printing Gujarat", "label printing Changodar",
    "offset printing Ahmedabad", "packaging company Ahmedabad", "printed cartons India",
  ],
  openGraph: { type: "website", siteName: company.name, locale: "en_IN" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

// Runs before first paint: enables motion styles and skips the preloader on repeat visits.
const bootScript = `(function(){var d=document.documentElement;try{var r=matchMedia('(prefers-reduced-motion: reduce)').matches;if(!r)d.classList.add('js-motion');if(r||sessionStorage.getItem('rw-intro'))d.classList.add('intro-seen');else sessionStorage.setItem('rw-intro','1')}catch(e){}})()`;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${company.url}/#org`,
      name: company.name,
      url: company.url,
      logo: `${company.url}/brand/rightway-logo.png`,
      foundingDate: String(company.founded),
      slogan: company.tagline,
      email: contact.emails[0].label,
      telephone: contact.phones.map((p) => p.href.replace("tel:", "")),
    },
    ...contact.addresses.map((a) => ({
      "@type": "LocalBusiness",
      "@id": `${company.url}/#${a.key}`,
      name: `${company.name} (${a.title})`,
      parentOrganization: { "@id": `${company.url}/#org` },
      image: `${company.url}/images/factory/headquarters.webp`,
      telephone: contact.phones[0].href.replace("tel:", ""),
      address: {
        "@type": "PostalAddress",
        streetAddress: a.lines.slice(0, 2).join(" ").replace(/,\s*$/, ""),
        addressLocality: "Ahmedabad",
        addressRegion: "Gujarat",
        postalCode: a.lines.at(-1)!.match(/\d{6}/)?.[0],
        addressCountry: "IN",
      },
    })),
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <noscript>
          <style>{`.preloader{display:none}`}</style>
        </noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-navy-800 focus:px-5 focus:py-3 focus:text-white">
          Skip to content
        </a>
        <MotionProvider>
          <Preloader />
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <FloatingContact />
        </MotionProvider>
      </body>
    </html>
  );
}
