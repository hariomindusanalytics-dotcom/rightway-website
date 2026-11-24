// Source of truth: RPI Brochure (16 pages). Items marked TODO(client) await confirmation —
// see docs/CLIENT_REQUIREMENTS.md.

export const company = {
  name: "Rightway Packaging Industries",
  shortName: "Rightway",
  abbreviation: "RPI",
  founded: 2009,
  domain: "rightwaypack.com",
  url: "https://rightwaypack.com",
  tagline: "Right Packaging, Right Way",
  subTagline: "Innovative Packaging & Printing Solutions",
  promise: "Your Trust, Our Commitment. Packaging That Builds Brands",
  motto: "Best Service With Right Time, With Right People, With Rightway",
  qualityLine: "Quality You Can Trust. Compliance You Can Rely On.",
  description:
    "Rightway Packaging Industries (RPI) is a precision-driven printing and packaging company established in 2009. Based in Mahagujarat Industrial Estate, Changodar – Gujarat, we specialise in manufacturing premium printed mono cartons, sticker and paper labels, brochures, and offset printing solutions, serving India's leading pharmaceutical, cosmetics, and FMCG brands with consistency and quality.",
  vision:
    "To emerge as one of India's most trusted & capability-driven packaging companies, known for printing excellence, reliability & customer focus.",
  mission:
    "To design & deliver intelligently crafted, safe packaging solutions that combine print excellence, operational reliability and commercial value.",
} as const;

export const stats = [
  { value: 17, suffix: "+", label: "Years of experience" },
  { value: 500, suffix: "+", label: "Happy clients" },
  { value: 25, suffix: "+", label: "Machines in-house" },
] as const;

export const usps = [
  { icon: "award", label: "Premium Quality" },
  { icon: "cog", label: "Advanced Technology" },
  { icon: "users", label: "Experienced Team" },
  { icon: "box", label: "Customized Solutions" },
  { icon: "truck", label: "Timely Delivery" },
  { icon: "handshake", label: "Customer Satisfaction" },
] as const;

export const industries = [
  { icon: "pill", title: "Pharmaceutical", text: "GMP-compliant cartons, inserts and labels with accurate regulatory text." },
  { icon: "sparkles", title: "Cosmetics & Personal Care", text: "Premium finishes that earn shelf attention: foil, emboss, spot UV." },
  { icon: "shopping", title: "FMCG & Food", text: "ISO 22000 food-safe packaging produced at scale and on schedule." },
  { icon: "building", title: "Building Materials", text: "Brochures, catalogues and cartons for tiles, sanitaryware and more." },
] as const;

export const contact = {
  phones: [
    { label: "+91 99798 60325", href: "tel:+919979860325" },
    { label: "+91 75758 14188", href: "tel:+917575814188" },
  ],
  emails: [
    { label: "rightwayprint@gmail.com", href: "mailto:rightwayprint@gmail.com" },
    { label: "salesrightway77@gmail.com", href: "mailto:salesrightway77@gmail.com" },
  ],
  // TODO(client): confirm WhatsApp number.
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "919979860325",
  hours: "Mon – Sat · 9:30 AM – 6:30 PM", // TODO(client): confirm working hours
  addresses: [
    {
      key: "plant",
      title: "Plant",
      lines: ["Plot No. 425-P/3, Mahagujarat Ind. Estate,", "Sarkhej–Bavla Highway, Changodar,", "Ahmedabad, Gujarat – 382213"],
      mapQuery: "Mahagujarat Industrial Estate, Changodar, Ahmedabad 382213",
    },
    {
      key: "office",
      title: "Corporate Sales Office",
      lines: ["C-4047 East Court, The Retail Park (TRP Mall),", "Bopal, Ahmedabad,", "Gujarat – 380058"],
      mapQuery: "TRP Mall, Bopal, Ahmedabad 380058",
    },
  ],
  socials: [
    { key: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/company/rightwaypack" },
    { key: "youtube", label: "YouTube", href: "https://www.youtube.com/@RightwayPackagingIndustries" },
  ],
} as const;

export const director = {
  name: "Rajendrasinh Zala",
  role: "Founder & Managing Director",
  image: "/images/people/director.webp",
  quote:
    "Packaging is more than just a product. It is a commitment to quality, trust, and long-term relationships.",
  message: [
    "At Rightway Packaging Industries, we believe packaging is more than just a product. It is a commitment to quality, trust, and long-term relationships.",
    "Since 2009, our journey has been built on dedication, disciplined processes, and a passion for delivering reliable printing and packaging solutions. With over 17 years of industry experience, we continue to focus on precision, innovation, and customer satisfaction in everything we do.",
    "Our greatest strength is the trust of our customers and the hard work of our team. As we move forward, we remain committed to improving our capabilities, adopting smarter technologies, and creating packaging solutions that add real value to businesses.",
    "We sincerely thank our customers, partners, and employees for being a part of the Rightway family and supporting our growth journey.",
  ],
} as const;

export const journey = [
  {
    year: "2009",
    title: "Foundation",
    text: "Rightway Packaging Industries was founded with a small setup and a clear vision to serve the printing and packaging industry.",
    icon: "flag",
  },
  {
    year: "2012",
    title: "First Expansion",
    text: "Business expansion with upgraded facilities and a growing client base across Gujarat's industrial sector.",
    icon: "factory",
  },
  {
    year: "2018",
    title: "Growth & Scale",
    text: "Significant growth in turnover and strengthened infrastructure at Changodar, serving pharmaceutical & FMCG leaders.",
    icon: "trending",
  },
  {
    year: "2020",
    title: "New Facility",
    text: "Major infrastructure expansion: shifted to a modern, larger manufacturing unit in Changodar, Ahmedabad to support higher capacity.",
    icon: "building",
  },
  {
    year: "2026",
    title: "New Developing Infrastructure",
    text: "A totally new branch of packaging: Flexo label machine along with newly appointed technical staff, serving the market as a one-stop shop.",
    icon: "printer",
  },
  {
    year: "2026",
    title: "Accessories Packaging",
    text: "Supply of accessories packaging: stretch film, Alu-Alu film, shrink film and strapping rolls.",
    icon: "layers",
  },
] as const;

export const certifications = [
  { key: "iso-9001", name: "ISO 9001", detail: "Quality Management System", logo: "/logos/certs/iso-9001.png" },
  { key: "iso-22000", name: "ISO 22000:2018", detail: "Food Safety Management", logo: "/logos/certs/iso-22000.png" },
  { key: "sedex", name: "SEDEX", detail: "Ethical & Responsible Sourcing", logo: "/logos/certs/sedex.png" },
  { key: "gmp", name: "GMP", detail: "Good Manufacturing Practice", logo: "/logos/certs/gmp.png" },
] as const;
