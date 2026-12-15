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
   * `text` (client copy) shows under the name on photo cards.
   */
  variants?: { title: string; aspect?: "square" | "wide"; items: { name: string; icon: string; image?: string; text?: string }[] };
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
        { name: "Reverse Tucking Flap Box", icon: "box", image: "/images/services/mono-cartons/reverse-tuck.webp",
          text: "A Reverse Tuck Flap (RTF) box is a versatile folding carton design with top and bottom flaps that tuck in opposite directions. It offers easy opening, convenient handling and secure packaging. Widely used in pharmaceutical, cosmetic and FMCG industries, it combines functionality with attractive presentation." },
        { name: "Bottom Lock Box", icon: "lock", image: "/images/services/mono-cartons/bottom-lock.webp",
          text: "A Bottom Lock Box features an interlocking bottom flap design that provides enhanced strength and stability. Its secure base ensures reliable product support while allowing easy assembly and convenient handling. With sturdy construction and high-quality printing, it offers a practical and attractive packaging solution." },
        { name: "Display Box", icon: "presentation", image: "/images/services/mono-cartons/display.webp",
          text: "A Display Box is designed to showcase products attractively while keeping them organised and easily accessible. Its open-front structure enhances product visibility and creates an appealing presentation. It combines practical functionality, sturdy construction and attractive printing to make products stand out." },
        { name: "Gable Top Box", icon: "shopping", image: "/images/services/mono-cartons/gable-top.webp",
          text: "A Gable Top Box features a distinctive peaked top design with an integrated handle for easy carrying and convenient handling. Its unique structure provides secure packaging while enhancing product presentation. With customised designs, sturdy construction and quality printing, it offers a functional and attractive packaging solution." },
        { name: "Tray & Sleeve Box", icon: "archive", image: "/images/services/mono-cartons/tray-sleeve.webp",
          text: "A Tray and Sleeve Box consists of an inner tray that slides smoothly into an outer sleeve, creating a sleek and elegant packaging design. Its sturdy structure provides product protection while offering a smooth opening and closing experience. Customised printing and finishing enhance its appearance, making it a premium packaging solution." },
        { name: "Window Box", icon: "scan", image: "/images/services/mono-cartons/window.webp",
          text: "A Window Box features a transparent opening that allows customers to view the product without opening the packaging. Its attractive design enhances product visibility while maintaining protection and secure handling. Customised shapes, sizes and high-quality printing create an appealing packaging solution." },
        { name: "Hang Tab Box", icon: "tag", image: "/images/services/mono-cartons/hang-tab.webp",
          text: "A Hang Tab Box features an integrated hanging tab that allows products to be displayed conveniently on retail hooks and display racks. Its practical design ensures easy product visibility while maintaining secure packaging. Customised shapes, sizes and high-quality printing enhance its functionality and overall presentation." },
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
        { name: "Bi-Fold", icon: "fold2", image: "/images/services/brochures/bi-fold.webp",
          text: "A Bi-Fold Brochure is created by folding a single sheet in half, forming four panels for structured content presentation. Its compact format allows clear communication of product features, company details and key information through an engaging combination of text and visuals." },
        { name: "Gate Fold", icon: "foldgate", image: "/images/services/brochures/gate-fold.webp",
          text: "A Gate Fold Brochure features two outer panels that fold inward to meet at the centre, opening like gates to reveal the inside content. Its distinctive folding style creates an engaging presentation with ample space for creative layouts, visuals and detailed information." },
        { name: "Tri-Fold", icon: "fold3", image: "/images/services/brochures/tri-fold.webp",
          text: "A Tri-Fold Brochure is made by folding a single sheet into three sections, creating six panels for organised information. Its structured layout allows content to flow seamlessly, making it ideal for presenting product details, company profiles, services and promotional messages." },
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
        { name: "Sticker Sheet Labels", icon: "file", image: "/images/services/labels/sheet.webp",
          text: "Sticker Sheet Labels consist of multiple self-adhesive labels arranged on a single backing sheet for easy peeling and application. They can be customised in various shapes, sizes and finishes, offering flexibility in design while ensuring clear product identification and branding." },
        { name: "Bottle Labels", icon: "bottle", image: "/images/services/labels/syrup-bottle.webp",
          text: "Bottle Labels are specially designed to fit bottle surfaces, providing essential product information and brand identity. Available in customised shapes, sizes and finishes, they combine durability, clarity and attractive design for a refined product appearance." },
        { name: "Roll Labels", icon: "disc", image: "/images/services/labels/roll.webp",
          text: "Roll Labels are self-adhesive labels supplied in a continuous roll, designed for quick and efficient application. They can be customised with different shapes, sizes, materials and finishes to deliver consistent branding and clear product information." },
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
        { name: "Catch Cover", icon: "book", image: "/images/services/other-packaging/catch-cover.webp",
          text: "A Catch Cover is a specially designed packaging style featuring extended flaps that fold around the product to provide a secure and neat enclosure. Its functional design ensures convenient handling while maintaining a clean and organised appearance." },
        { name: "Inserts", icon: "foldz", image: "/images/services/other-packaging/inserts.webp",
          text: "An Insert is a printed leaflet enclosed inside pharmaceutical packaging, providing essential information about the medicine, including dosage, usage instructions, precautions, side effects and storage guidelines. It ensures clear communication of important medical information through well-organised text and precise printing." },
        { name: "Flyers", icon: "file", image: "/images/services/other-packaging/flyers.webp",
          text: "Flyers are single-sheet printed materials designed to communicate promotional messages, product details or important information in a clear and engaging format. Their compact layout combines creative graphics and concise content to capture attention and deliver key messages effectively." },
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
