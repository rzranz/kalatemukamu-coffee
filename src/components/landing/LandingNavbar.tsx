"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { LANDING_NAV_LINKS } from "@/constants/kalatemu";

export function LandingNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 transition-colors duration-300">
      <div
        className={`border-b transition-colors duration-300 ${
          scrolled
            ? "border-[#D8CFC0] bg-[#F7F3EC]/94 text-[#1C1613] shadow-sm backdrop-blur-md"
            : "border-[#F4EFE6]/15 bg-[#1C1613]/55 text-[#F4EFE6] backdrop-blur-md"
        }`}
      >
        <nav
          aria-label="Navigasi Utama"
          className="mx-auto flex h-18 max-w-6xl items-center justify-between px-4 sm:px-6"
        >
          <Link
            href="/"
            className="flex min-h-[44px] items-baseline font-display text-3xl font-bold tracking-tight"
            aria-label="Kalatemu Coffee & Villa Beranda"
          >
            kalatemu<span className={scrolled ? "text-[#8A3F1A]" : "text-[#E08E5A]"}>.</span>
          </Link>

          <div className="hidden items-center gap-6 md:flex">
            {LANDING_NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`min-h-[44px] inline-flex items-center text-sm font-medium transition-colors ${
                  scrolled
                    ? "text-[#574B43] hover:text-[#1C1613]"
                    : "text-[#F4EFE6]/85 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <Link
              href="/order"
              className={`inline-flex min-h-[44px] items-center rounded-md px-5 py-2.5 text-sm font-semibold transition-colors ${
                scrolled
                  ? "bg-[#8A3F1A] text-white hover:bg-[#6E3012]"
                  : "bg-[#F4EFE6] text-[#1C1613] hover:bg-white"
              }`}
            >
              Pesan Meja
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            aria-expanded={mobileOpen}
            className={`inline-flex h-11 w-11 items-center justify-center rounded-md border md:hidden ${
              scrolled
                ? "border-[#D8CFC0] text-[#1C1613]"
                : "border-[#F4EFE6]/30 text-[#F4EFE6]"
            }`}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </nav>
      </div>

      {mobileOpen && (
        <div className="border-b border-[#D8CFC0] bg-[#F7F3EC] px-5 py-6 text-[#1C1613] shadow-xl md:hidden">
          <div className="flex flex-col divide-y divide-[#D8CFC0]">
            {LANDING_NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[48px] items-center font-display text-2xl font-semibold text-[#1C1613] hover:text-[#8A3F1A]"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="mt-5 flex flex-col gap-2">
            <Link
              href="/order"
              onClick={() => setMobileOpen(false)}
              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#8A3F1A] px-5 py-3 text-sm font-semibold text-white"
            >
              Pesan dari Meja
            </Link>
            <Link
              href="/events"
              onClick={() => setMobileOpen(false)}
              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-md border border-[#B8AC99] px-5 py-3 text-sm font-semibold text-[#1C1613]"
            >
              Reservasi Villa &amp; Event
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
