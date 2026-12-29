"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { KALATEMU_SPACES } from "@/constants/kalatemu";

export function AmbienceSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = KALATEMU_SPACES[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? KALATEMU_SPACES.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === KALATEMU_SPACES.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section id="ruang" className="bg-[#1A261E] py-20 text-[#F4EFE6] sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#E08E5A]">
              02 / Ruang &amp; Kalatemu Villa
            </p>
            <h2 className="mt-3 font-display text-4xl leading-[1.02] font-semibold tracking-tight text-[#F4EFE6] sm:text-5xl lg:text-6xl">
              Teduh di dalam, hijau di <span className="italic font-medium">halaman.</span>
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <span className="font-display text-4xl leading-none font-semibold text-[#F4EFE6] sm:text-5xl">
              {current.number}
              <span className="text-xl font-normal text-[#C3D1C6]/55">
                /0{KALATEMU_SPACES.length}
              </span>
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Ruang sebelumnya"
                className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#334639] bg-[#233328] text-[#F4EFE6] transition-colors hover:border-[#E08E5A] hover:bg-[#E08E5A] hover:text-[#1A261E]"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Ruang berikutnya"
                className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#334639] bg-[#233328] text-[#F4EFE6] transition-colors hover:border-[#E08E5A] hover:bg-[#E08E5A] hover:text-[#1A261E]"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="relative overflow-hidden rounded-lg border border-[#334639] bg-[#233328] lg:col-span-8">
            <div className="aspect-[16/10] w-full overflow-hidden">
              <img
                src={current.image}
                alt={current.title}
                width={1280}
                height={800}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#141D17] via-[#141D17]/85 to-transparent p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#E08E5A]">
                <span>{current.subtitle}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#C3D1C6]">{current.bestTime}</span>
              </div>
              <h3 className="mt-2 font-display text-3xl font-semibold text-[#F4EFE6] sm:text-4xl">
                {current.title}
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#D8E2DA]">
                {current.description}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
            {KALATEMU_SPACES.map((space, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={space.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={isActive}
                  className={`flex min-h-[72px] items-center gap-4 rounded-lg border p-3.5 text-left transition-colors ${
                    isActive
                      ? "border-[#E08E5A] bg-[#233328]"
                      : "border-[#334639] bg-[#1D2B22] hover:border-[#C3D1C6]/45"
                  }`}
                >
                  <span
                    className={`font-display text-2xl italic font-semibold ${
                      isActive ? "text-[#E08E5A]" : "text-[#C3D1C6]/60"
                    }`}
                  >
                    {space.number}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-display text-xl font-semibold text-[#F4EFE6]">
                      {space.title}
                    </p>
                    <p className="truncate text-xs text-[#C3D1C6]">
                      {space.subtitle} · {space.capacity}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
