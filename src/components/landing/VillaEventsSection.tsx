"use client";

import { useState } from "react";
import Link from "next/link";
import { Calendar } from "lucide-react";
import { VILLA_GATHERING_PROGRAMS } from "@/constants/kalatemu";

export function VillaEventsSection() {
  const [activeId, setActiveId] = useState<string>(VILLA_GATHERING_PROGRAMS[0].id);

  return (
    <section
      id="villa-event"
      className="border-t border-[#D8CFC0] bg-[#F7F3EC] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#8A3F1A]">
              04 / Villa &amp; Private Gathering
            </p>
            <h2 className="mt-3 font-display text-4xl leading-[1.02] font-semibold tracking-tight text-[#1C1613] sm:text-5xl lg:text-6xl">
              Menginap tenang atau kumpul <span className="italic font-medium">bersama.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#574B43]">
            Lebih dari sekadar tempat ngopi. Pilih tiap kartu untuk melihat pengalaman
            staycation di Kalatemu Villa, sesi WFC komunitas, hingga intimate gathering.
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-3 lg:h-[420px] lg:flex-row">
          {VILLA_GATHERING_PROGRAMS.map((program, idx) => {
            const isExpanded = activeId === program.id;
            return (
              <button
                key={program.id}
                type="button"
                onClick={() => setActiveId(program.id)}
                aria-expanded={isExpanded}
                className={`group relative flex flex-col justify-end overflow-hidden rounded-lg bg-[#1A261E] text-left text-[#F4EFE6] transition-all duration-500 ${
                  isExpanded
                    ? "min-h-[280px] lg:min-h-0 lg:flex-[2.4]"
                    : "min-h-[120px] lg:min-h-0 lg:flex-[1]"
                }`}
              >
                <img
                  src={program.image}
                  alt={program.title}
                  width={1280}
                  height={800}
                  loading="lazy"
                  className={`absolute inset-0 h-full w-full object-cover transition-all duration-500 ${
                    isExpanded ? "opacity-65" : "opacity-40 group-hover:opacity-55"
                  }`}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#141D17] via-[#141D17]/65 to-transparent"
                />

                <div className="relative z-10 flex h-full w-full flex-col justify-between p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-xl italic text-[#E08E5A]">
                      0{idx + 1}
                    </span>
                    <span
                      className={`rounded-sm px-2.5 py-1 font-mono text-[11px] font-semibold ${
                        isExpanded
                          ? "bg-[#E08E5A] text-[#1A261E]"
                          : "border border-[#F4EFE6]/30 bg-[#141D17]/60 text-[#F4EFE6]"
                      }`}
                    >
                      {program.tag}
                    </span>
                  </div>

                  <div>
                    <p className="inline-flex items-center gap-1.5 font-mono text-xs text-[#D8E2DA]">
                      <Calendar className="h-3.5 w-3.5 text-[#E08E5A]" aria-hidden="true" />
                      {program.schedule}
                    </p>
                    <h3 className="mt-2 font-display text-3xl leading-tight font-semibold text-[#F4EFE6]">
                      {program.title}
                    </h3>
                    {isExpanded && (
                      <p className="mt-2.5 max-w-md text-sm leading-relaxed text-[#E3DACF]">
                        {program.summary}
                      </p>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-5 rounded-lg border border-[#D8CFC0] bg-white px-6 py-6 sm:flex-row sm:items-center sm:px-8">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#8A3F1A]">
              Reservasi Kalatemu Villa &amp; Ruang Acara
            </p>
            <h3 className="mt-1 font-display text-2xl font-semibold text-[#1C1613] sm:text-3xl">
              Rencanakan staycation atau acara kecilmu di Pasirbiru, Cibiru.
            </h3>
          </div>
          <Link
            href="/events"
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-md bg-[#8A3F1A] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#6E3012]"
          >
            Ajukan Reservasi Villa / Event
          </Link>
        </div>
      </div>
    </section>
  );
}
