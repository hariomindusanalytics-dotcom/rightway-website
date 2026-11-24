import { Hero } from "@/components/sections/Hero";
import { StatsBand } from "@/components/sections/StatsBand";
import { AboutIntro } from "@/components/sections/AboutIntro";
import { SheetToShelf } from "@/components/sections/SheetToShelf";
import { ServicesShowcase } from "@/components/sections/ServicesShowcase";
import { Journey } from "@/components/sections/Journey";
import { InfraTeaser } from "@/components/sections/InfraTeaser";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { Certifications } from "@/components/sections/Certifications";
import { ClientsMarquee } from "@/components/sections/ClientsMarquee";
import { DirectorQuote } from "@/components/sections/DirectorQuote";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageReveals } from "@/components/motion/PageReveals";

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsBand />
      <AboutIntro />
      <ServicesShowcase />
      <SheetToShelf />
      <InfraTeaser />
      <ProcessTimeline />
      <Journey />
      <Certifications />
      <ClientsMarquee />
      <DirectorQuote />
      <CtaBand />
      <PageReveals />
    </>
  );
}
