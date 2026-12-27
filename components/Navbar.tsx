"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ChevronDown from "lucide-react/dist/esm/icons/chevron-down";
import Menu from "lucide-react/dist/esm/icons/menu";
import X from "lucide-react/dist/esm/icons/x";
import { LogoHorizontal } from "./Logo";
import { serviceIcons } from "./icons";
import type { IconName } from "@/data/site";

type Props = { links: { label: string; href: string }[]; services: { title: string; href: string; icon: IconName }[] };

export default function Navbar({ links, services }: Props) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [drop, setDrop] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const close = useRef<ReturnType<typeof setTimeout>>();
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  useEffect(() => {
    const check = () => setScrolled((p) => (p === window.scrollY > 30 ? p : window.scrollY > 30));
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, []);

  useEffect(() => {
    setOpen(false);
    setDrop(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const key = (e: KeyboardEvent) => e.key === "Escape" && (setOpen(false), setDrop(false));
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("keydown", key);
      document.body.style.overflow = "";
    };
  }, [open]);

  const hover = (v: boolean) => {
    clearTimeout(close.current);
    if (v) setDrop(true);
    else close.current = setTimeout(() => setDrop(false), 160);
  };
  const item = (active: boolean) =>
    `relative flex h-11 items-center gap-1.5 rounded-full px-4 text-[15px] font-medium transition-colors hover:text-lime ${active ? "text-lime" : "text-white/85"}`;

  return (
    <header className="animate-nav-in fixed inset-x-0 top-3 z-50 px-3 sm:top-5 sm:px-6">
      <div
        className={`mx-auto flex h-[68px] max-w-[1320px] items-center justify-between rounded-full border pl-5 pr-3 backdrop-blur-xl transition-colors duration-300 sm:pl-7 ${
          scrolled || open ? "border-white/15 bg-ink-deep/85" : "border-white/10 bg-ink-deep/45"
        }`}
      >
        <Link href="/" className="group shrink-0" aria-label="Orbit SoftLab, home">
          <LogoHorizontal id="nav" className="h-[38px] w-auto" />
        </Link>

        <nav className="hidden items-center lg:flex" aria-label="Main">
          <div className="relative" onPointerEnter={(e) => e.pointerType === "mouse" && hover(true)} onPointerLeave={(e) => e.pointerType === "mouse" && hover(false)}>
            <button type="button" className={item(isActive("/services"))} aria-expanded={drop} aria-controls="services-menu" onClick={() => setDrop((v) => !v)}>
              Services <ChevronDown size={16} className={`transition-transform duration-300 ${drop ? "rotate-180" : ""}`} />
            </button>
            <div
              id="services-menu"
              className={`absolute left-0 top-full w-[560px] pt-5 transition-[opacity,transform] duration-200 ${drop ? "opacity-100" : "pointer-events-none invisible -translate-y-1 opacity-0"}`}
            >
              <div className="rounded-[26px] border border-white/15 bg-ink p-3">
                <div className="grid grid-cols-2 gap-1">
                  {services.map((s) => {
                    const Icon = serviceIcons[s.icon];
                    return (
                      <Link key={s.href} href={s.href} className="group/i flex items-center gap-3.5 rounded-[18px] p-3 text-[15px] font-medium transition-colors hover:bg-white/5">
                        <span className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-white/[0.06] text-lime transition-colors group-hover/i:bg-lime group-hover/i:text-ink-deep">
                          <Icon size={20} strokeWidth={1.8} />
                        </span>
                        {s.title}
                      </Link>
                    );
                  })}
                </div>
                <Link href="/services" className="mt-2 block rounded-[18px] bg-white/[0.04] p-3.5 text-center text-[15px] font-semibold text-lime hover:bg-white/[0.08]">
                  All services
                </Link>
              </div>
            </div>
          </div>
          {links.map((l) => (
            <Link key={l.href} href={l.href} aria-current={isActive(l.href) ? "page" : undefined} className={item(isActive(l.href))}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/contact" className="btn btn-primary !hidden !h-11 !px-5 !text-[15px] sm:!inline-flex">
            Start your project
          </Link>
          <button type="button" className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 lg:hidden" onClick={() => setOpen((v) => !v)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-menu">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`mx-auto mt-2 max-h-[calc(100dvh-110px)] max-w-[1320px] overflow-y-auto rounded-[28px] border border-white/15 bg-ink p-5 transition-[opacity,transform] duration-300 lg:hidden ${
          open ? "opacity-100" : "pointer-events-none invisible -translate-y-2 opacity-0"
        }`}
      >
        <nav aria-label="Mobile">
          <p className="px-2 text-[14px] text-quiet">Services</p>
          <div className="mt-1 grid sm:grid-cols-2">
            {services.map((s) => {
              const Icon = serviceIcons[s.icon];
              return (
                <Link key={s.href} href={s.href} className="flex min-h-[48px] items-center gap-3.5 px-2 text-[17px] font-medium">
                  <Icon size={19} className="text-lime" /> {s.title}
                </Link>
              );
            })}
          </div>
          <div className="mt-3 grid grid-cols-2 border-t border-line pt-3">
            {[{ label: "All services", href: "/services" }, ...links].map((l) => (
              <Link key={l.href} href={l.href} className={`flex min-h-[48px] items-center px-2 text-[17px] font-medium ${isActive(l.href) ? "text-lime" : ""}`}>
                {l.label}
              </Link>
            ))}
          </div>
          <Link href="/contact" className="btn btn-primary mt-4 w-full">
            Start your project
          </Link>
        </nav>
      </div>
    </header>
  );
}
