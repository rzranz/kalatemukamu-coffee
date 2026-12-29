"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowDown } from "lucide-react";

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - clamp01(t), 3);
}

export function HeroSection() {
  const runwayRef = useRef<HTMLElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotionPref = () => {
      const reduced = mq.matches;
      setReducedMotion(reduced);
      if (reduced) setProgress(1);
    };
    syncMotionPref();
    mq.addEventListener("change", syncMotionPref);
    return () => mq.removeEventListener("change", syncMotionPref);
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      setProgress(1);
      return;
    }

    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const el = runwayRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      const scrolled = Math.max(0, -rect.top);
      setProgress(clamp01(scrolled / scrollable));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [reducedMotion]);

  /* Scroll-driven values:
     - Full-bleed edge-to-edge aperture reveal (no rounded box/shape: 0% left/right, 0px radius)
     - Intro wordmark fades & lifts as background opens
     - Hero dark-surface wordmark + location + copy + CTAs reveal cleanly once open */
  const apertureT = easeOutCubic(clamp01(progress / 0.62));
  const verticalInset = (1 - apertureT) * 50;
  const photoOpacity = clamp01(progress / 0.14);
  const photoScale = 1.14 - 0.14 * apertureT;

  const introOpacity = 1 - clamp01(progress / 0.34);
  const introShiftY = -28 * clamp01(progress / 0.38);

  const heroWordmarkT = easeOutCubic(clamp01((progress - 0.32) / 0.32));
  const detailsT = easeOutCubic(clamp01((progress - 0.56) / 0.32));

  return (
    <section
      id="beranda"
      ref={runwayRef}
      className={
        reducedMotion
          ? "relative w-full min-h-[100dvh] bg-[#FAF7F2]"
          : "relative w-full h-[220vh] bg-[#FAF7F2]"
      }
    >
      <div className="sticky top-0 h-[100dvh] w-full overflow-x-clip bg-[#FAF7F2]">
        {/* Layer 1: Minimalist Intro Canvas (Scroll 0%) */}
        <div
          aria-hidden={introOpacity < 0.05}
          style={{
            opacity: reducedMotion ? 0 : introOpacity,
            transform: `translate3d(0, ${introShiftY}px, 0)`,
            pointerEvents: introOpacity > 0.1 ? "auto" : "none",
          }}
          className="absolute inset-0 z-20 flex flex-col items-center justify-center px-4 text-center will-change-transform"
        >
          <p className="font-display text-[clamp(1.875rem,8.2vw,6rem)] leading-none font-semibold tracking-[-0.03em] text-[#231C18] whitespace-nowrap">
            kalatemukamu<span className="text-[#9A4B26]">.</span>
          </p>

          <button
            type="button"
            onClick={() => {
              const targetY = Math.round(window.innerHeight * 0.95);
              window.scrollTo({ top: targetY, behavior: "smooth" });
            }}
            className="group absolute inset-x-0 bottom-10 mx-auto flex min-h-[44px] w-fit flex-col items-center justify-center gap-2 rounded-sm px-4 py-2 text-[#5C524B] transition-colors hover:text-[#231C18]"
          >
            <span className="font-mono text-[11px] uppercase tracking-[0.22em]">
              Gulir ke bawah
            </span>
            <ArrowDown
              className="scroll-cue-arrow h-4 w-4 stroke-[1.5] transition-colors group-hover:text-[#9A4B26]"
              aria-hidden="true"
            />
          </button>
        </div>

        {/* Layer 2: Full-Bleed Edge-to-Edge Background Photo (No Rounded Shape) */}
        <div
          style={{
            opacity: reducedMotion ? 1 : photoOpacity,
            clipPath: reducedMotion
              ? "inset(0% 0% 0% 0%)"
              : `inset(${verticalInset.toFixed(2)}% 0% ${verticalInset.toFixed(2)}% 0%)`,
          }}
          className="absolute inset-0 z-10 h-full w-full bg-[#1A1410] will-change-[clip-path,opacity]"
        >
          <img
            src="/images/kalatemu/hero-kalatemu.jpg"
            alt="Suasana pagi di teras kayu dan taman hijau Kalatemu Coffee & Villa di Pasirbiru, Cibiru, Bandung"
            width={1408}
            height={768}
            fetchPriority="high"
            style={{
              transform: `scale(${(reducedMotion ? 1 : photoScale).toFixed(4)})`,
            }}
            className="h-full w-full object-cover object-center will-change-transform"
          />

          {/* Calm directional dark scrim for WCAG AA+ readability */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#17120E]/92 via-[#17120E]/48 to-[#17120E]/28"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#17120E]/65 via-transparent to-transparent"
          />
        </div>

        {/* Layer 3: Revealed Hero Content Inside Full-Bleed Background */}
        <div
          style={{
            pointerEvents: detailsT > 0.2 || reducedMotion ? "auto" : "none",
          }}
          className="relative z-30 mx-auto flex h-full w-full max-w-6xl flex-col justify-end px-5 pb-12 sm:px-8 sm:pb-16"
        >
          <div className="flex flex-col gap-6">
            {/* Brand Wordmark Settled Inside Dark Hero */}
            <h1
              style={{
                opacity: reducedMotion ? 1 : heroWordmarkT,
                transform: `translate3d(0, ${(1 - (reducedMotion ? 1 : heroWordmarkT)) * 28}px, 0)`,
              }}
              className="font-display text-[clamp(1.875rem,7.8vw,5.5rem)] leading-[0.98] font-semibold tracking-[-0.03em] text-[#FAF7F2] whitespace-nowrap will-change-transform"
            >
              kalatemukamu<span className="text-[#E6B896]">.</span>
            </h1>

            {/* Location, Supporting Copy & CTAs */}
            <div
              style={{
                opacity: reducedMotion ? 1 : detailsT,
                transform: `translate3d(0, ${(1 - (reducedMotion ? 1 : detailsT)) * 24}px, 0)`,
              }}
              className="grid grid-cols-1 items-end gap-6 border-t border-[#FAF7F2]/25 pt-6 md:grid-cols-12 will-change-transform"
            >
              <div className="space-y-2 md:col-span-7">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#E6B896]">
                  Jl. Manisi Kp. Jati No.1, Pasirbiru, Cibiru · 08.00 - 00.00 WIB
                </p>
                <p className="max-w-[54ch] text-base leading-[1.65] text-[#EFE9DE]">
                  Kedai kopi berhalaman hijau dan villa privat di Bandung Timur.
                  Ruang tenang untuk bekerja sejak pagi, berbincang santai sore,
                  dan pulang bahagia.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 md:col-span-5 md:justify-end">
                <Link
                  href="/menu"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-sm bg-[#FAF7F2] px-6 py-3 text-sm font-semibold text-[#231C18] transition-colors hover:bg-white"
                >
                  Lihat Buku Menu
                </Link>
                <Link
                  href="/order"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-sm border border-[#FAF7F2]/60 bg-[#17120E]/40 px-6 py-3 text-sm font-semibold text-[#FAF7F2] transition-colors hover:bg-[#FAF7F2] hover:text-[#231C18]"
                >
                  Pesan dari Meja
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
