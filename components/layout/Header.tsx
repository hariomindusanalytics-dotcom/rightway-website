"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Menu, Phone, X } from "lucide-react";
import { mainNav } from "@/content/navigation";
import { contact } from "@/content/company";
import { Icon } from "@/components/ui/Icon";
import { useLenis } from "@/components/motion/MotionProvider";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const getLenis = useLenis();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  // Menus remember the route they were opened on, so navigating closes them without an effect.
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const [megaPath, setMegaPath] = useState<string | null>(null);
  const menuOpen = menuPath === pathname;
  const megaOpen = megaPath === pathname;
  const setMenuOpen = (open: boolean) => setMenuPath(open ? pathname : null);
  const setMegaOpen = (open: boolean) => setMegaPath(open ? pathname : null);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 12);
      setHidden(y > 480 && y > lastY.current);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) getLenis()?.stop();
    else getLenis()?.start();
    document.documentElement.dataset.menuOpen = menuOpen ? "true" : "";
  }, [menuOpen, getLenis]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[transform,background-color,box-shadow] duration-500 ease-[var(--ease-out-expo)]",
          scrolled ? "bg-white/85 shadow-[0_1px_0_var(--color-line),0_10px_30px_-20px_rgb(11_27_46/0.25)] backdrop-blur-xl" : "bg-transparent",
          hidden && !menuOpen && !megaOpen ? "-translate-y-full" : "translate-y-0",
        )}
      >
        <div className="container-x flex h-[72px] items-center justify-between gap-6 lg:h-20">
          <Link href="/" aria-label="Rightway Packaging Industries home" className="relative z-10 shrink-0">
            <Image src="/brand/rightway-logo.png" alt="Rightway Packaging Industries" width={1038} height={240} priority
              className="h-9 w-auto lg:h-10" />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {mainNav.map((item) =>
              "children" in item ? (
                <div key={item.href} className="relative" onMouseEnter={() => setMegaOpen(true)} onMouseLeave={() => setMegaOpen(false)}>
                  <Link
                    href={item.href}
                    aria-expanded={megaOpen}
                    onFocus={() => setMegaOpen(true)}
                    className={cn("nav-link inline-flex items-center gap-1", isActive(item.href) && "is-active")}
                  >
                    {item.label}
                    <ChevronDown size={15} className={cn("transition-transform duration-300", megaOpen && "rotate-180")} />
                  </Link>
                  <div
                    className={cn(
                      "absolute left-1/2 top-full w-[760px] -translate-x-1/2 pt-4 transition-all duration-400 ease-[var(--ease-out-expo)]",
                      megaOpen ? "visible translate-y-0 opacity-100" : "invisible translate-y-2 opacity-0",
                    )}
                  >
                    <div className="card grid grid-cols-[1fr_220px] gap-2 overflow-hidden p-2 shadow-[var(--shadow-lift)]">
                      <ul className="grid grid-cols-2 gap-1 p-2">
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link href={child.href} onBlur={(e) => { if (!e.currentTarget.closest("ul")?.contains(e.relatedTarget as Node)) setMegaOpen(false); }}
                              className="group flex gap-3 rounded-xl p-3 transition-colors hover:bg-navy-50">
                              <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-leaf-50 text-leaf-700 transition-colors group-hover:bg-navy-800 group-hover:text-white">
                                <Icon name={child.icon} size={19} />
                              </span>
                              <span>
                                <span className="t-h4 block text-[0.9375rem]">{child.label}</span>
                                <span className="mt-0.5 line-clamp-2 block text-[0.8125rem] leading-snug text-muted">{child.text}</span>
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <Link href="/contact" className="group relative flex flex-col justify-end overflow-hidden rounded-xl bg-navy-800 p-5 text-white">
                        <span className="absolute -right-10 -top-10 size-32 rotate-45 bg-leaf-500" aria-hidden />
                        <span className="relative font-display text-lg font-semibold leading-snug">Have a packaging requirement?</span>
                        <span className="relative mt-3 inline-flex items-center gap-2 text-sm font-semibold text-leaf-400">
                          Send an enquiry <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              ) : (
                <Link key={item.href} href={item.href} className={cn("nav-link", isActive(item.href) && "is-active")}>
                  {item.label}
                </Link>
              ),
            )}
          </nav>

          <div className="flex items-center gap-3">
            <a href={contact.phones[0].href} className="hidden items-center gap-2 text-sm font-semibold text-navy-800 xl:inline-flex">
              <span className="grid size-9 place-items-center rounded-full bg-navy-50"><Phone size={15} /></span>
              {contact.phones[0].label}
            </a>
            <Link href="/contact" className="btn btn-leaf btn-sm hidden sm:inline-flex">
              Enquire Now
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="relative z-10 grid size-11 place-items-center rounded-full bg-navy-800 text-white lg:hidden"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} isActive={isActive} />
    </>
  );
}

function MobileMenu({ open, isActive }: { open: boolean; isActive: (href: string) => boolean }) {
  const [servicesOpen, setServicesOpen] = useState(false);
  return (
    <div
      className={cn(
        "fixed inset-0 z-40 flex flex-col bg-white pt-[72px] transition-[clip-path] duration-700 ease-[var(--ease-in-out-quart)] lg:hidden",
        open ? "[clip-path:inset(0_0_0_0)]" : "pointer-events-none [clip-path:inset(0_0_100%_0)]",
      )}
      aria-hidden={!open}
      data-lenis-prevent
    >
      <div className="bg-dieline pointer-events-none absolute inset-0 opacity-60" aria-hidden />
      <nav aria-label="Mobile" className="container-x relative flex-1 overflow-y-auto py-8">
        <ul className="space-y-1">
          {mainNav.map((item, i) => (
            <li key={item.href} className={cn("transition-all duration-700 ease-[var(--ease-out-expo)]", open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0")}
              style={{ transitionDelay: open ? `${150 + i * 60}ms` : "0ms" }}>
              {"children" in item ? (
                <>
                  <button type="button" onClick={() => setServicesOpen((v) => !v)} aria-expanded={servicesOpen}
                    className={cn("flex w-full items-center justify-between py-3 font-display text-3xl font-semibold tracking-tight", isActive(item.href) ? "text-leaf-600" : "text-ink")}>
                    {item.label}
                    <ChevronDown className={cn("transition-transform", servicesOpen && "rotate-180")} />
                  </button>
                  <ul className={cn("grid overflow-hidden transition-[grid-template-rows] duration-500", servicesOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                    <li className="min-h-0">
                      <ul className="space-y-1 pb-3 pl-1">
                        <li><Link href="/services" className="flex items-center gap-3 py-2 font-medium text-navy-800">All services <ArrowRight size={16} /></Link></li>
                        {item.children.map((c) => (
                          <li key={c.href}>
                            <Link href={c.href} className="flex items-center gap-3 py-2 text-body">
                              <Icon name={c.icon} size={18} className="text-leaf-600" /> {c.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </li>
                  </ul>
                </>
              ) : (
                <Link href={item.href} className={cn("block py-3 font-display text-3xl font-semibold tracking-tight", isActive(item.href) ? "text-leaf-600" : "text-ink")}>
                  {item.label}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </nav>
      <div className="container-x relative space-y-3 border-t border-line py-6">
        <Link href="/contact" className="btn btn-leaf w-full">Enquire Now</Link>
        <div className="flex justify-between text-sm">
          <a href={contact.phones[0].href} className="font-semibold text-navy-800">{contact.phones[0].label}</a>
          <a href={contact.emails[1].href} className="text-body">{contact.emails[1].label}</a>
        </div>
      </div>
    </div>
  );
}
