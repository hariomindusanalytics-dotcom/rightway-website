export type Service = {
  slug: string;
  title: string;
  short: string;
  description: string;
  icon: string;
  image: string;
  imageAlt: string;
  /** Low-res placeholder art: show whole image on a light card instead of cropping it. */
  imageContain?: boolean;
  /** Service page hero only, when it should differ from `image` (which also feeds the listing and carousel cards). */
  heroImage?: string;
  heroImageAlt?: string;
  gallery: { src: string; alt: string }[];
  highlights: { title: string; text: string }[];
  /**
   * With `aspect` set, variants render as photo cards (square or 3:2); an item without an
   * `image` falls back to its icon inside the same tile. Without `aspect`: icon cards.
   */
  variants?: { title: string; aspect?: "square" | "wide"; items: { name: string; icon: string; image?: string }[] };
  industries: string[];
};

export const services: Service[] = [
  {
    slug: "mono-cartons",
    title: "Mono Cartons",
    short: "Premium printed cartons on duplex board with structural strength and high-end finishing.",
    description:
      "Premium printed cartons on duplex board. Structural strength with high-end finishing for pharma, cosmetics & FMCG, produced on Komori offset presses and finished on Bobst die-cutting and folder-gluer lines with inline inspection.",
    icon: "box",
    image: "/images/services/mono-cartons/hero.webp",
    imageAlt: "Rightway-branded bottom-lock mono cartons",
    // Client photo ("monocartons main photo"); the wall note's names and phone numbers were painted out.
    heroImage: "/images/services/mono-cartons/page-hero.webp",
    heroImageAlt: "Komori offset press console with a freshly printed sheet on the inspection table",
    gallery: [],
    highlights: [
      { title: "Duplex & SBS board", text: "Board selected and inspected for GSM, thickness and surface before printing." },
      { title: "Inline inspection", text: "Bobst folder-gluer with inline inspection for consistent, defect-free output." },
      { title: "Pharma-ready", text: "GMP-compliant processes and accurate regulatory text for healthcare brands." },
      { title: "Any structure", text: "Reverse tuck-end, bottom-lock, display, gable-top, tray & sleeve, window and hang-tab styles with 4 & 6 corner pasting." },
    ],
    variants: {
      title: "Carton styles",
      aspect: "square",
      items: [
        { name: "Reverse Tucking Flap Box", icon: "box", image: "/images/services/mono-cartons/reverse-tuck.webp" },
        { name: "Bottom Lock Box", icon: "lock", image: "/images/services/mono-cartons/bottom-lock.webp" },
        { name: "Display Box", icon: "presentation", image: "/images/services/mono-cartons/display.webp" },
        { name: "Gable Top Box", icon: "shopping", image: "/images/services/mono-cartons/gable-top.webp" },
        { name: "Tray & Sleeve Box", icon: "archive", image: "/images/services/mono-cartons/tray-sleeve.webp" },
        { name: "Window Box", icon: "scan", image: "/images/services/mono-cartons/window.webp" },
        { name: "Hang Tab Box", icon: "tag", image: "/images/services/mono-cartons/hang-tab.webp" },
      ],
    },
    industries: ["Pharmaceutical", "Cosmetics", "FMCG", "Nutraceutical"],
  },
  {
    slug: "brochures",
    title: "Brochures",
    short: "Offset printed bi-fold, gate-fold and tri-fold brochures for corporate, product and promotional use.",
    description:
      "High-quality offset printed brochures for corporate, product and promotional use, in bi-fold, gate-fold and tri-fold formats, on premium stocks with precise folding and finishing.",
    icon: "book",
    image: "/images/services/brochures/hero.webp",
    imageAlt: "Operator feeding printed sheets into a finishing machine",
    gallery: [],
    highlights: [
      { title: "Vibrant offset colour", text: "Komori offset presses for sharp, consistent colour on every sheet." },
      { title: "Any size & fold", text: "Bi-fold, gate-fold and tri-fold layouts, folded accurately in-house." },
      { title: "Premium paper", text: "Art, matte, maplitho and textured stocks." },
      { title: "Finishing", text: "Lamination, spot UV and precision cutting on Wohlenberg guillotines." },
    ],
    variants: {
      title: "Fold types",
      aspect: "wide",
      items: [
        { name: "Bi-Fold", icon: "fold2", image: "/images/services/brochures/bi-fold.webp" },
        { name: "Gate Fold", icon: "foldgate", image: "/images/services/brochures/gate-fold.webp" },
        { name: "Tri-Fold", icon: "fold3", image: "/images/services/brochures/tri-fold.webp" },
      ],
    },
    industries: ["Pharmaceutical", "Corporate", "Building Materials", "FMCG"],
  },
  {
    slug: "labels-stickers",
    title: "Labels & Stickers",
    short: "Self-adhesive and paper labels with high-clarity printing for bottles, jars and containers.",
    description:
      "Self-adhesive sticker labels and paper labels with high-clarity printing for bottles, jars, and containers, now with an in-house Gallus flexo label line for roll labels at scale.",
    icon: "tag",
    image: "/images/services/labels/hero.webp",
    imageAlt: "Printed label web running through a flexo label press",
    gallery: [],
    highlights: [
      { title: "Flexo label line", text: "Gallus 8-colour flexo machine for crisp, durable roll labels." },
      { title: "Any surface", text: "Glass, PET, HDPE, tins, cartons and pouches." },
      { title: "Die-cut shapes", text: "Custom shapes with clean edges and easy peel." },
      { title: "Variable data ready", text: "Batch numbers, MRP and expiry areas planned in artwork." },
    ],
    variants: {
      title: "Label types",
      aspect: "wide",
      items: [
        { name: "Sticker Sheet Labels", icon: "file", image: "/images/services/labels/sheet.webp" },
        { name: "Bottle Labels", icon: "bottle", image: "/images/services/labels/bottle.webp" },
        { name: "Roll Labels", icon: "disc", image: "/images/services/labels/roll.webp" },
      ],
    },
    industries: ["Pharmaceutical", "Cosmetics", "Food & Beverage", "Chemicals"],
  },
  {
    slug: "other-packaging-solutions",
    title: "Other Packaging Solutions",
    short: "Catch covers, package inserts and flyers, printed and finished in-house alongside your cartons.",
    description:
      "Beyond cartons, brochures and labels: catch covers, pharmaceutical package inserts and promotional flyers, printed and finished in-house so every printed piece of your pack comes from one partner.",
    icon: "layers",
    image: "/images/services/other-packaging/catch-cover.webp",
    imageAlt: "Rightway-branded catch cover with embossed logo",
    // Client photo, cropped 4:3 from the right so the logo on the leaflet stays in frame.
    heroImage: "/images/services/other-packaging/hero.webp",
    heroImageAlt: "Printed Rightway leaflet running out of a finishing machine onto the delivery belts",
    gallery: [],
    highlights: [
      { title: "Catch covers", text: "Printed covers with lamination, embossing and foil options for a premium presentation." },
      { title: "Package inserts", text: "Fine-text pharma leaflets folded on dedicated insert folding machines." },
      { title: "Flyers", text: "Promotional flyers in any size, printed in vibrant offset colour." },
      { title: "One partner", text: "Produced and dispatched with your cartons and labels for a single, reliable supply." },
    ],
    variants: {
      title: "Products",
      aspect: "wide",
      items: [
        { name: "Catch Cover", icon: "book", image: "/images/services/other-packaging/catch-cover.webp" },
        { name: "Inserts", icon: "foldz", image: "/images/services/other-packaging/inserts.webp" },
        { name: "Flyers", icon: "file", image: "/images/services/other-packaging/flyers.webp" },
      ],
    },
    industries: ["Pharmaceutical", "Corporate", "FMCG", "Cosmetics"],
  },
  {
    slug: "special-finishes",
    title: "Special Finishes",
    short: "UV coating, lamination, drip-off, foil stamping and embellishments for shelf appeal.",
    description:
      "UV coating, lamination, drip-off effects, foil stamping and embellishments for premium shelf appeal: the details that make a carton feel as good as it looks.",
    icon: "sparkles",
    image: "/images/services/special-finishes/hero.webp",
    imageAlt: "Black card with gold foil stamping and an embossed leaf emblem",
    gallery: [],
    highlights: [
      { title: "UV Coating", text: "Spot and full UV on automatic machines, adding shine and highlighting specific areas." },
      { title: "Gloss / Matte Lamination", text: "Protects the print and adds durability with a smooth gloss or matte finish." },
      { title: "Drip-Off Effects", text: "Creates a raised, textured varnish for a tactile, premium feel." },
      { title: "Foil Stamping", text: "Metallic gold, silver and holographic accents for a luxurious impact." },
      { title: "Embossing / Debossing", text: "Raised and recessed detail for depth and a tactile impression." },
    ],
    industries: ["Cosmetics", "Premium FMCG", "Nutraceutical"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

export const finishes = [
  { key: "uv-coating", title: "UV Coating", text: "Adds shine and highlights specific areas.", effect: "gloss" },
  { key: "lamination", title: "Lamination", text: "Protects and enhances durability with a smooth finish.", effect: "gloss" },
  { key: "drip-off", title: "Drip-Off Effects", text: "Creates a raised, textured varnish for a tactile feel.", effect: "gloss" },
  { key: "foil-stamping", title: "Foil Stamping", text: "Adds metallic shine for a luxurious impact.", effect: "foil" },
  { key: "embossing", title: "Embossing / Debossing", text: "Creates depth and dimension for a tactile impression.", effect: "emboss" },
] as const;
