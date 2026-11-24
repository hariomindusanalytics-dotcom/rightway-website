import { services } from "./services";

export const mainNav = [
  { label: "About", href: "/about" },
  {
    label: "Services",
    href: "/services",
    children: services.map((s) => ({ label: s.title, href: `/services/${s.slug}`, text: s.short, icon: s.icon })),
  },
  { label: "Infrastructure", href: "/infrastructure" },
  { label: "Clients", href: "/clients" },
  { label: "Contact", href: "/contact" },
] as const;

export const footerNav = {
  company: [
    { label: "About Us", href: "/about" },
    { label: "Infrastructure", href: "/infrastructure" },
    { label: "Clients & Certifications", href: "/clients" },
    { label: "Contact", href: "/contact" },
  ],
  services: services.map((s) => ({ label: s.title, href: `/services/${s.slug}` })),
};
