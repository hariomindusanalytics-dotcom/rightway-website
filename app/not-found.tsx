import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="relative isolate grid min-h-[80svh] place-items-center overflow-hidden bg-cream pt-20">
      <div aria-hidden className="bg-dieline absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_center,#000_10%,transparent_70%)]" />
      <div className="container-x text-center">
        <p className="font-display text-[clamp(6rem,4rem+10vw,12rem)] font-semibold leading-none tracking-[-0.06em] text-navy-800">
          4<span className="text-leaf-500">0</span>4
        </p>
        <h1 className="t-h2 mt-4">This page took the wrong way.</h1>
        <p className="t-lead mx-auto mt-4 max-w-md">Let&apos;s get you back on the right one.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button href="/">Back to home</Button>
          <Button href="/contact" variant="outline" arrow={false}>Contact us</Button>
        </div>
      </div>
    </section>
  );
}
