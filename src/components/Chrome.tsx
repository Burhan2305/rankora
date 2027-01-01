"use client";

import { ChevronDown, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motionAllowed } from "@/lib/motion";
import { ThemeToggle } from "./ThemeToggle";
import { Button, cn } from "./ui";

const services = [
  { href: "/services", label: "SEO Services", text: "Technical, on-page, off-page and content" },
  { href: "/link-building", label: "Link Building", text: "Relevant links earned through outreach" },
  { href: "/guest-posting", label: "Guest Posting", text: "Useful articles on fitting publications" },
  { href: "/dashboard", label: "Reporting Dashboard", text: "Try the demo SEO reporting workspace" },
];

const links = [
  { href: "/industries", label: "Industries" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("inline-flex items-center gap-2.5 text-xl font-extrabold tracking-[-0.03em]", className)}>
      <span aria-hidden className="flex h-5 items-end gap-[3px]">
        <i className="h-2 w-[5px] bg-orange" />
        <i className="h-3.5 w-[5px] bg-orange" />
        <i className="h-5 w-[5px] bg-orange" />
      </span>
      RANKORA
    </Link>
  );
}

export function Header() {
  const path = usePathname();
  const [menu, setMenu] = useState(false);
  const [drop, setDrop] = useState(false);
  const [seen, setSeen] = useState(path);
  // Close both menus when the route changes.
  if (seen !== path) {
    setSeen(path);
    setMenu(false);
    setDrop(false);
  }

  useEffect(() => {
    const esc = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setDrop(false);
      setMenu(false);
    };
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menu ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menu]);

  const item = (active: boolean) =>
    cn("draw-link relative py-1 text-[0.95rem] font-medium hover:text-rust", active && "text-rust");
  const inServices = services.some((s) => path === s.href);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-cream">
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-6">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-4 whitespace-nowrap lg:flex xl:gap-7">
          <Link href="/" aria-current={path === "/" ? "page" : undefined} className={item(path === "/")}>
            Home
          </Link>
          <div
            className="relative"
            onPointerEnter={(e) => e.pointerType === "mouse" && setDrop(true)}
            onPointerLeave={(e) => e.pointerType === "mouse" && setDrop(false)}
            onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setDrop(false)}
          >
            <button type="button" aria-expanded={drop} aria-controls="services-menu" onClick={(e) => {
              // A mouse click follows the hover that already opened the menu, so it must not close it again.
              const mouse = e.detail > 0 && window.matchMedia("(hover: hover)").matches;
              setDrop((d) => mouse || !d);
            }} className={cn(item(inServices), "inline-flex items-center gap-1")}>
              Services <ChevronDown aria-hidden className={cn("size-4 transition-transform", drop && "rotate-180")} />
            </button>
            <AnimatePresence>
              {drop && (
                <motion.div
                  id="services-menu"
                  initial={motionAllowed() ? { opacity: 0, y: -6 } : false}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, transition: { duration: 0.12 } }}
                  className="absolute top-full left-1/2 w-[22rem] whitespace-normal -translate-x-1/2 pt-3"
                >
                  <ul className="sheet p-2 shadow-sheet">
                    {services.map((s) => (
                      <li key={s.href}>
                        <Link href={s.href} onClick={() => setDrop(false)} className="block rounded-[4px] px-3.5 py-3 hover:bg-peach focus-visible:bg-peach">
                          <span className="block font-semibold">{s.label}</span>
                          <span className="block text-sm text-slate-ink">{s.text}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          {links.map((l) => (
            <Link key={l.href} href={l.href} aria-current={path === l.href ? "page" : undefined} className={item(path.startsWith(l.href))}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-3 lg:ml-0">
          <ThemeToggle />
          <div className="hidden sm:block">
            <Button href="/audit" className="min-h-11 px-5 py-2 whitespace-nowrap">
              Get an SEO Audit
            </Button>
          </div>
        </div>
        <button type="button" className="-mr-2 p-2 lg:hidden" aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu} onClick={() => setMenu((m) => !m)}>
          {menu ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
      </div>
      {menu && (
        <nav aria-label="Mobile" className="page-in absolute inset-x-0 top-full h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-line bg-cream lg:hidden">
          <ul className="wrap py-6">
            {[{ href: "/", label: "Home" }, ...services, ...links].map((l) => (
              <li key={l.href} className="border-b border-line">
                <Link href={l.href} onClick={() => setMenu(false)} aria-current={path === l.href ? "page" : undefined} className={cn("block py-3.5 text-2xl font-bold tracking-tight", path === l.href && "text-rust")}>
                  {l.label}
                </Link>
              </li>
            ))}
            <li className="pt-6">
              <Button href="/audit" className="w-full">
                Get an SEO Audit
              </Button>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="wrap grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="serif mt-4 text-2xl text-peach">Search visibility that drives growth.</p>
          <p className="mt-5 max-w-sm text-sm text-mist">
            RANKORA is a fictional agency built as a portfolio concept by BURHAN. Its data, publications and case studies are illustrative.
          </p>
        </div>
        {[
          ["Services", services],
          ["Company", [...links, { href: "/audit", label: "SEO Audit" }]],
        ].map(([title, list]) => (
          <nav key={title as string} aria-label={title as string}>
            <h2 className="font-bold">{title as string}</h2>
            <ul className="mt-4 space-y-2.5 text-mist">
              {(list as { href: string; label: string }[]).map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="draw-link pb-0.5 hover:text-orange">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-white/15">
        <div className="wrap flex flex-wrap justify-between gap-3 py-5 text-sm text-mist">
          <p>© {new Date().getFullYear()} BURHAN. All rights reserved.</p>
          <p>Demonstration website. Not connected to any search engine.</p>
        </div>
      </div>
    </footer>
  );
}
