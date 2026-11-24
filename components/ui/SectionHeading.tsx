import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: "left" | "center";
  dark?: boolean;
  as?: "h1" | "h2";
  className?: string;
  children?: ReactNode;
};

export function SectionHeading({ eyebrow, title, lead, align = "left", dark, as: Tag = "h2", className, children }: Props) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <p data-reveal="up" className={cn("t-eyebrow mb-5", dark && "on-dark", align === "center" && "justify-center")}>
          {eyebrow}
        </p>
      )}
      <Tag data-split className={cn(Tag === "h1" ? "t-h1" : "t-h2", dark && "!text-white")}>
        {title}
      </Tag>
      {lead && (
        <p data-reveal="up" data-reveal-delay="0.15" className={cn("t-lead mt-6", dark && "!text-navy-100/80", align === "center" && "mx-auto max-w-2xl")}>
          {lead}
        </p>
      )}
      {children}
    </div>
  );
}
