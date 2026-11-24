import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "leaf" | "outline" | "ghost-light";

type Props = {
  href: string;
  variant?: Variant;
  size?: "md" | "sm";
  arrow?: boolean;
  icon?: ReactNode;
  children: ReactNode;
} & Omit<ComponentProps<typeof Link>, "href" | "children">;

export function Button({ href, variant = "primary", size = "md", arrow = true, icon, className, children, ...rest }: Props) {
  const external = /^(https?:|mailto:|tel:)/.test(href);
  const cls = cn("btn", `btn-${variant}`, size === "sm" && "btn-sm", className);
  const inner = (
    <>
      {icon}
      <span>{children}</span>
      {arrow && (
        <span className="btn-icon">
          <ArrowRight size={15} strokeWidth={2.25} />
        </span>
      )}
    </>
  );
  if (external) {
    return (
      <a href={href} className={cls} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {inner}
    </Link>
  );
}
