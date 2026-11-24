import { cn } from "@/lib/utils";

/**
 * Navy + leaf diagonal corner triangles — the signature motif from every Rightway carton
 * and the brochure footer band.
 */
export function CornerCuts({ className, size = 88 }: { className?: string; size?: number }) {
  return (
    <>
      <svg aria-hidden width={size} height={size} viewBox="0 0 100 100" className={cn("pointer-events-none absolute left-0 top-0", className)}>
        <path d="M0 0H100L0 100Z" fill="var(--color-navy-800)" />
        <path d="M0 0H52L0 52Z" fill="var(--color-leaf-500)" />
      </svg>
      <svg aria-hidden width={size} height={size} viewBox="0 0 100 100" className={cn("pointer-events-none absolute bottom-0 right-0", className)}>
        <path d="M100 100H0L100 0Z" fill="var(--color-leaf-500)" />
        <path d="M100 100H48L100 48Z" fill="var(--color-navy-800)" />
      </svg>
    </>
  );
}
