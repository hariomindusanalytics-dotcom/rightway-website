// Machines grouped by process stage (brochure p.11). Only the home InfraTeaser uses this (stage names, icons and
// brands); the infrastructure page's machine list comes from `machineList` below.
export type Machine = { brand: string; name: string; qty: number };
export type MachineGroup = { category: string; icon: string; machines: Machine[] };

export const machineGroups: MachineGroup[] = [
  {
    category: "Offset Printing",
    icon: "printer",
    machines: [
      { brand: "Komori", name: "Komori LS 6 Colour with Coater", qty: 1 },
      { brand: "Komori", name: "Komori LS 5 Colour with Coater", qty: 1 },
      { brand: "Heidelberg", name: "Heidelberg 2 Colour Printing Machine", qty: 2 },
      { brand: "Heidelberg", name: "Heidelberg 1 Colour Machine", qty: 1 },
    ],
  },
  {
    category: "Flexo & Labels",
    icon: "tag",
    machines: [
      { brand: "Gallus", name: "Gallus 8 Colour Flexo Machine", qty: 1 }, // TODO(client): 8 or 10 colour
      { brand: "—", name: "Slitting Machine", qty: 1 },
    ],
  },
  {
    category: "Die Cutting",
    icon: "scissors",
    machines: [
      { brand: "Bobst", name: "Bobst Die Cutting Machine 28×40", qty: 1 },
      { brand: "Heidelberg", name: "Heidelberg Die Cutting Machine", qty: 3 },
      { brand: "Maxima", name: "Maxima Die Cutting Machine", qty: 1 },
      { brand: "—", name: "Manual Die Cutting Machine", qty: 3 },
    ],
  },
  {
    category: "Coating & Finishing",
    icon: "sparkles",
    machines: [
      { brand: "UNQ Graphic", name: "Automatic Spot UV Machine", qty: 1 },
      { brand: "—", name: "UV Drip-Off (Automatic) Machine", qty: 2 },
      { brand: "Sigma", name: "Lamination Machine", qty: 1 },
    ],
  },
  {
    category: "Folding & Gluing",
    icon: "box",
    machines: [
      { brand: "Bobst", name: "Bobst Folder Gluer with Inline Inspection", qty: 1 },
      { brand: "DGM", name: "DGM Folder Gluer (4 & 6 Corner)", qty: 1 },
      { brand: "Boxtech", name: "Boxtech Folder Gluer Machine", qty: 1 },
      { brand: "Cartonal", name: "Cartonal Folder Gluer Machine", qty: 1 },
      { brand: "Pratham", name: "Insert Folding Machine", qty: 1 },
    ],
  },
  {
    category: "Cutting & Plotting",
    icon: "ruler",
    machines: [
      { brand: "Wohlenberg", name: "Wohlenberg Cutting Machine", qty: 2 },
      { brand: "HP", name: "HP Cutting Machine (Sample Plotter)", qty: 1 },
    ],
  },
];

export const machineBrands = ["Komori", "Heidelberg", "Bobst", "Gallus", "DGM", "Boxtech", "Cartonal", "Maxima", "Wohlenberg", "Sigma", "UNQ Graphic", "Pratham", "HP"] as const;

export type MachineBrand = (typeof machineBrands)[number];

/** Trimmed brand logos — regenerate with scripts/process_machine_logos.py (prints these sizes). */
export const machineBrandLogos: Record<MachineBrand, { src: string; width: number; height: number }> = {
  Komori: { src: "/logos/machines/komori.png", width: 480, height: 79 },
  Heidelberg: { src: "/logos/machines/heidelberg.png", width: 428, height: 69 },
  Bobst: { src: "/logos/machines/bobst.png", width: 480, height: 63 },
  Gallus: { src: "/logos/machines/gallus.png", width: 315, height: 143 },
  DGM: { src: "/logos/machines/dgm.png", width: 117, height: 141 },
  Boxtech: { src: "/logos/machines/boxtech.png", width: 480, height: 158 },
  Cartonal: { src: "/logos/machines/cartonal.png", width: 480, height: 127 },
  Maxima: { src: "/logos/machines/maxima.png", width: 480, height: 115 },
  Wohlenberg: { src: "/logos/machines/wohlenberg.png", width: 480, height: 95 },
  Sigma: { src: "/logos/machines/sigma.png", width: 291, height: 144 },
  "UNQ Graphic": { src: "/logos/machines/unq-graphic.png", width: 480, height: 142 },
  Pratham: { src: "/logos/machines/pratham.png", width: 190, height: 160 },
  HP: { src: "/logos/machines/hp.png", width: 160, height: 160 },
};

/**
 * Machine list by brand, as on the client's printed infrastructure sheet (2026-11-24), in the sheet's
 * left/right pairs so a two-column layout reads like the sheet. Only spelling was tidied.
 */
export const machineList: { brand: MachineBrand; machines: { name: string; qty: number }[] }[] = [
  { brand: "Komori", machines: [
    { name: "Komori LS 6 Colour with Coater", qty: 1 },
    { name: "Komori LS 5 Colour with Coater", qty: 1 },
  ] },
  { brand: "Heidelberg", machines: [
    { name: "2 Colour Heidelberg Printing Machine", qty: 2 },
    { name: "1 Colour Heidelberg Machine", qty: 1 },
    { name: "Heidelberg Die Cutting Machine", qty: 3 },
    { name: "UV Drip-Off Automatic Machine", qty: 2 },
    { name: "Die Cutting Machine", qty: 2 },
  ] },
  { brand: "Bobst", machines: [
    { name: "Bobst Die Cutting Machine 28×40", qty: 1 },
    { name: "Bobst Folder Gluer Machine with Inline Inspection", qty: 1 },
    { name: "Bobst Pasting Machine", qty: 1 },
  ] },
  { brand: "Gallus", machines: [{ name: "Gallus 10 Colour Flexo Machine", qty: 1 }] },
  { brand: "Boxtech", machines: [{ name: "Boxtech Folder Gluer Machine", qty: 2 }] },
  { brand: "Maxima", machines: [{ name: "Maxima Die Cutting Machine", qty: 1 }] },
  { brand: "Cartonal", machines: [{ name: "Cartonal Folder Gluer Machine", qty: 1 }] },
  { brand: "DGM", machines: [{ name: "DGM Folder Gluer Machine (4 & 6 Corner)", qty: 1 }] },
  { brand: "Wohlenberg", machines: [{ name: "Wohlenberg Cutting Machine", qty: 2 }] },
  { brand: "UNQ Graphic", machines: [{ name: "Automatic Spot UV Machine", qty: 1 }] },
  { brand: "Sigma", machines: [{ name: "Lamination Machine", qty: 1 }] },
  { brand: "HP", machines: [{ name: "HP Cutting Machine", qty: 1 }] },
  { brand: "Pratham", machines: [{ name: "Insert Folding Machine", qty: 1 }] },
];

export const totalMachines = machineList.reduce((n, b) => n + b.machines.reduce((m, x) => m + x.qty, 0), 0);

export const processSteps = [
  { title: "PO Raised", text: "Review & approve design, artwork and specifications for printed mono cartons.", icon: "file" },
  { title: "Customer Design & Artwork Approval", text: "Artwork, dieline and specifications signed off with the customer.", icon: "monitor" },
  { title: "Job Setting & Production Planning", text: "Plan the job schedule, machine settings & resources.", icon: "clipboard" },
  { title: "Purchase & Inspection of Raw Material", text: "Inspect paper / board as per quality standards: GSM, thickness, surface.", icon: "search" },
  { title: "Printing on Paper Sheet", text: "High-quality printing with accurate colours & registration.", icon: "printer" },
  { title: "Lamination / UV Coating / Drip-Off", text: "Enhance strength, appearance and print protection.", icon: "sparkles" },
  { title: "Die Punching of Printed Sheets", text: "Precision die punching for accurate shapes, creases and perforations.", icon: "scissors" },
  { title: "Sorting & Quality Checking", text: "Inspect for print quality, colour, dimension and die-cut accuracy.", icon: "scan" },
  { title: "Box Pasting / Folding", text: "Paste and fold carton blanks to form finished mono cartons.", icon: "box" },
  { title: "Final Inspection & Testing", text: "Final check of print, pasting strength, dimensions and appearance.", icon: "check" },
  { title: "Material Packing", text: "Carefully pack finished cartons to prevent damage.", icon: "package" },
  { title: "Dispatch of Finished Goods", text: "Safe and timely dispatch to the customer.", icon: "truck" },
] as const;
