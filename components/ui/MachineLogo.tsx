import Image from "next/image";
import { machineBrandLogos, type MachineBrand } from "@/content/infrastructure";

/** Size a logo by area (not height) so wide wordmarks and square emblems carry similar weight. */
function logoSize(width: number, height: number) {
  const ratio = width / height;
  let h = Math.min(52, Math.sqrt(3800 / ratio));
  let w = h * ratio;
  if (w > 136) {
    w = 136;
    h = w / ratio;
  }
  return { w: Math.round(w), h: Math.round(h) };
}

/** A machine-brand logo; `decorative` drops the alt text (e.g. inside an aria-hidden marquee). */
export function MachineLogo({ brand, decorative = false }: { brand: MachineBrand; decorative?: boolean }) {
  const logo = machineBrandLogos[brand];
  const { w, h } = logoSize(logo.width, logo.height);
  return <Image src={logo.src} alt={decorative ? "" : brand} width={w} height={h} className="h-auto max-w-full" style={{ width: w }} />;
}
