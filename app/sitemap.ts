import type { MetadataRoute } from "next";
import { company } from "@/content/company";
import { services } from "@/content/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/services", "/infrastructure", "/clients", "/contact"];
  return [
    ...pages.map((p) => ({ url: `${company.url}${p}`, changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.8 })),
    ...services.map((s) => ({ url: `${company.url}/services/${s.slug}`, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
