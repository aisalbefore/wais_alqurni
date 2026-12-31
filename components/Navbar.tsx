"use client";

import React, { useState, useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/data/portfolio";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!mobileOpen) return;

    firstLinkRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-sm border-b border-black/8">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-7 h-12 flex items-center justify-between md:justify-start md:gap-8">
        <a
          href="#hero"
          className="inline-flex items-center font-bold text-sm text-ink min-h-[44px] px-1"
        >
          <span>Wais</span>
        </a>

        <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="px-3 py-2 text-sm font-medium text-ink-muted hover:text-ink rounded-lg transition-colors min-h-[44px] inline-flex items-center"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          ref={toggleRef}
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
          className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-ink hover:bg-black/5 transition-colors"
        >
          {mobileOpen ? (
            <X className="w-5 h-5" aria-hidden="true" />
          ) : (
            <Menu className="w-5 h-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Menu navigasi mobile"
          className="md:hidden bg-white border-b border-black/10 px-4 pb-4 pt-2 flex flex-col gap-1"
        >
          {NAV_LINKS.map((item, idx) => (
            <a
              key={item.label}
              ref={idx === 0 ? firstLinkRef : undefined}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="px-3 py-3 text-base font-medium text-ink hover:bg-cream rounded-xl transition-colors min-h-[44px] flex items-center"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
