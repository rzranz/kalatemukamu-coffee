"use client";

import { useState } from "react";
import { KALATEMU_SPACES } from "@/constants/kalatemu";

export function AmbienceSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = KALATEMU_SPACES[activeIndex];

  return (
    <section id="ruang" className="bg-[#1C2820] py-20 text-[#FAF7F2] sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Heading & Interactive Zone List */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#E6B896]">
              Ruang &amp; Suasana
            </p>
            <h2 className="mt-3 font-display text-3xl leading-[1.1] font-medium tracking-tight text-[#FAF7F2] sm:text-4xl">
              Teduh di dalam, hijau di{" "}
              <span className="italic">halaman.</span>
            </h2>

            <div
              role="tablist"
              aria-label="Pilih area ruang Kalatemu"
              className="mt-8 divide-y divide-[#2F4034] border-y border-[#2F4034]"
            >
              {KALATEMU_SPACES.map((space, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={space.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIndex(idx)}
                    className={`flex min-h-[56px] w-full items-center justify-between gap-4 py-3.5 text-left transition-colors ${
                      isActive ? "text-[#FAF7F2]" : "text-[#B8C7BC] hover:text-[#FAF7F2]"
                    }`}
                  >
                    <span className="flex items-baseline gap-3">
                      <span
                        className={`font-mono text-xs ${
                          isActive ? "text-[#E6B896]" : "text-[#8FA395]"
                        }`}
                      >
                        {space.number}
                      </span>
                      <span className="font-display text-2xl font-medium">
                        {space.title}
                      </span>
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#E6B896]">
                      {isActive ? "Aktif" : ""}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Calm Architectural Detail Card (no duplicated hero photo) */}
          <div className="flex items-center lg:col-span-7">
            <div
              key={current.id}
              className="panel-enter w-full rounded-sm border border-[#2F4034] bg-[#243329] p-8 sm:p-10"
            >
              <div className="flex items-baseline justify-between gap-4 border-b border-[#34483A] pb-5">
                <span className="font-mono text-xs uppercase tracking-widest text-[#E6B896]">
                  {current.subtitle}
                </span>
                <span className="font-display text-4xl italic font-normal text-[#E6B896]/70">
                  {current.number}
                </span>
              </div>

              <h3 className="mt-6 font-display text-3xl font-medium text-[#FAF7F2] sm:text-4xl">
                {current.title}
              </h3>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#D5E0D8]">
                {current.description}
              </p>

              <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#34483A] pt-6 sm:grid-cols-2">
                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-[#B8C7BC]">
                    Kapasitas &amp; Karakter
                  </span>
                  <span className="mt-1 block text-sm font-semibold text-[#FAF7F2]">
                    {current.capacity}
                  </span>
                </div>
                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-[#B8C7BC]">
                    Waktu Paling Nyaman
                  </span>
                  <span className="mt-1 block text-sm font-semibold text-[#FAF7F2]">
                    {current.bestTime}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
