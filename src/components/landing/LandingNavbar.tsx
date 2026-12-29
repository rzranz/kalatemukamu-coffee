"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const LEFT_LINKS = [
  { label: "Menu", href: "/menu" },
  { label: "Ruang & Villa", href: "/#ruang" },
  { label: "Cerita", href: "/#tentang" },
];

const RIGHT_LINKS = [
  { label: "Villa & Event", href: "/events" },
  { label: "Lokasi", href: "/#lokasi" },
];

export function LandingNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setVisible(y > 140);
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      setScrollPct(Math.min(100, Math.max(0, (y / maxScroll) * 100)));
    };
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
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-[#FAF7F2]/95 backdrop-blur-md transition-all duration-300 ${
        visible || mobileOpen
          ? "translate-y-0 opacity-100"
          : "-translate-y-3 opacity-0 pointer-events-none"
      }`}
    >
      {/* Quiet Top Utility Bar */}
      <div className="border-b border-[#E2D9CC] bg-[#231C18] px-4 py-2 text-center text-[11px] font-medium tracking-wider text-[#F4EFE6]">
        <p className="mx-auto max-w-6xl">
          PASIRBIRU, CIBIRU, BANDUNG · BUKA SETIAP HARI 08.00 - 00.00 WIB · #PULANGBAHAGIA
        </p>
      </div>

      {/* Balanced 3-Zone Indie Cafe Masthead */}
      <div className="relative border-b border-[#E2D9CC]">
        <div
          aria-hidden="true"
          style={{ width: `${scrollPct.toFixed(1)}%` }}
          className="absolute bottom-0 left-0 h-[2px] bg-[#9A4B26] transition-[width] duration-150 ease-out"
        />
        <nav
          aria-label="Navigasi Utama"
          className="mx-auto grid h-20 max-w-6xl grid-cols-2 items-center px-4 sm:px-6 md:grid-cols-3"
        >
          {/* Left Links (Desktop) */}
          <div className="hidden items-center gap-7 md:flex">
            {LEFT_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#5C524B] transition-colors hover:text-[#231C18]"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Centered Brand Wordmark */}
          <div className="flex items-center md:justify-center">
            <Link
              href="/"
              className="inline-flex min-h-[44px] flex-col items-start justify-center md:items-center"
              aria-label="Kalatemu Coffee & Villa Beranda"
            >
              <span className="font-display text-2xl font-semibold tracking-tight text-[#231C18] sm:text-3xl">
                kalatemu<span className="text-[#9A4B26]">.</span>
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#5C524B]">
                Coffee &amp; Villa
              </span>
            </Link>
          </div>

          {/* Right Links & CTA (Desktop) */}
          <div className="hidden items-center justify-end gap-7 md:flex">
            {RIGHT_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#5C524B] transition-colors hover:text-[#231C18]"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/order"
              className="inline-flex min-h-[44px] items-center rounded-sm bg-[#231C18] px-5 py-2.5 text-sm font-semibold text-[#FAF7F2] transition-colors hover:bg-[#9A4B26]"
            >
              Pesan Meja
            </Link>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex justify-end md:hidden">
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#E2D9CC] bg-white text-[#231C18]"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-b border-[#E2D9CC] bg-[#FAF7F2] px-5 py-6 text-[#231C18] shadow-lg md:hidden">
          <div className="flex flex-col divide-y divide-[#E2D9CC]">
            {[...LEFT_LINKS, ...RIGHT_LINKS].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[48px] items-center font-display text-2xl font-medium text-[#231C18] hover:text-[#9A4B26]"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="mt-5 flex flex-col gap-2">
            <Link
              href="/order"
              onClick={() => setMobileOpen(false)}
              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-sm bg-[#231C18] px-5 py-3 text-sm font-semibold text-[#FAF7F2]"
            >
              Pesan dari Meja
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
