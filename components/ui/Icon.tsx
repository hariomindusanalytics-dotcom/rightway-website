import {
  Archive, Award, BookOpen, Box, Building2, CircleCheck, ClipboardList, Cog, Container, Disc, Factory, File,
  Flag, Handshake, Layers, Lock, Milk, Monitor, Package, PenTool, Pill, Presentation, Printer, Ruler, ScanSearch,
  Scissors, Search, ShoppingBag, Sparkles, Tag, TrendingUp, Truck, Users, type LucideProps,
} from "lucide-react";
import type { ComponentType } from "react";

/** Simple line icons for brochure fold types, drawn to match lucide's 24px / 1.75 stroke style. */
const fold = (paths: string[]) =>
  function FoldIcon(props: LucideProps) {
    const { size = 24, strokeWidth = 1.75, className } = props;
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth}
        strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
        {paths.map((d) => <path key={d} d={d} />)}
      </svg>
    );
  };

const icons: Record<string, ComponentType<LucideProps>> = {
  award: Award, cog: Cog, users: Users, box: Box, truck: Truck, handshake: Handshake, pill: Pill,
  sparkles: Sparkles, shopping: ShoppingBag, building: Building2, flag: Flag, factory: Factory,
  trending: TrendingUp, printer: Printer, layers: Layers, package: Package, archive: Archive,
  presentation: Presentation, lock: Lock, disc: Disc, file: File, scissors: Scissors, bottle: Milk,
  container: Container, book: BookOpen, pen: PenTool, tag: Tag, ruler: Ruler, monitor: Monitor,
  clipboard: ClipboardList, search: Search, scan: ScanSearch, check: CircleCheck,
  fold2: fold(["M4 4h16v16H4z", "M12 4v16"]),
  fold3: fold(["M3 5h18v14H3z", "M9 5v14", "M15 5v14"]),
  foldz: fold(["M4 6l5-2v16l-5 2z", "M9 4l6 2v16l-6-2", "M15 6l5-2v16l-5 2"]),
  foldgate: fold(["M3 5h18v14H3z", "M7.5 5v14", "M16.5 5v14"]),
  foldcustom: fold(["M4 4h10l6 6v10H4z", "M14 4v6h6"]),
};

export function Icon({ name, ...props }: { name: string } & LucideProps) {
  const C = icons[name] ?? Box;
  return <C strokeWidth={1.75} aria-hidden {...props} />;
}
