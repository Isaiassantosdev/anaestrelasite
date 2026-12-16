"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/lib/site";
import { Star } from "@/components/Star";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (open) panelRef.current?.focus();
  }, [open]);

  function active(href: string) {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-rose/40 bg-ivory">
      <div className="h-1 bg-wine" />
      <div className="mx-auto flex h-[4.5rem] max-w-page items-center justify-between gap-6 px-5 md:px-8">
        <Link href="/" className="flex min-w-0 items-center gap-3">
          <Star className="h-5 w-5 shrink-0 text-wine" />
          <span className="min-w-0">
            <span className="block font-serif text-[1.35rem] leading-none text-ink">{site.name}</span>
            <span className="mt-1 block text-[10px] font-medium uppercase tracking-[0.18em] text-wine-mid">
              {site.practice}
            </span>
          </span>
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-x-4 xl:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active(item.href) ? "page" : undefined}
              className={`whitespace-nowrap py-2 text-[13.5px] transition hover:text-wine ${
                active(item.href) ? "font-medium text-wine" : "text-ink/80"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-full text-wine xl:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Fechar menu" : "Abrir menu"}</span>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open ? (
        <nav
          id="menu-mobile"
          ref={panelRef}
          tabIndex={-1}
          aria-label="Mobile"
          className="fixed inset-x-0 bottom-0 top-[4.75rem] z-50 overflow-y-auto bg-ivory px-6 py-8 outline-none xl:hidden"
        >
          <ul className="space-y-2">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active(item.href) ? "page" : undefined}
                  className={`block py-2 font-serif text-4xl ${active(item.href) ? "text-wine" : "text-ink"}`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-10 text-sm text-[#5E5854]">
            {site.oab}
            <span className="mx-2 text-rose">·</span>
            {site.city}
          </p>
        </nav>
      ) : null}
    </header>
  );
}
