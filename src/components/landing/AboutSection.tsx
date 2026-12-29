import Link from "next/link";
import { ABOUT_PILLARS, KPB_GROUP_UNITS } from "@/constants/kalatemu";

export function AboutSection() {
  return (
    <section
      id="tentang"
      className="border-y border-[#E2D9CC] bg-[#F0EAE0] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Clean Editorial Manifesto (breathing typography, no repeated image) */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-14">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#9A4B26]">
              Kita Pulang Bahagia Group · #PulangBahagia
            </p>
            <h2 className="mt-3 font-display text-3xl leading-[1.12] font-medium tracking-tight text-[#231C18] sm:text-4xl lg:text-[2.85rem]">
              &ldquo;Menciptakan lebih banyak alasan bagi orang untuk{" "}
              <span className="italic">pulang bahagia.</span>&rdquo;
            </h2>
          </div>

          <div className="flex flex-col items-start gap-5 lg:col-span-5">
            <p className="text-base leading-relaxed text-[#5C524B]">
              Berada agak masuk dari jalan utama Manisi, Kalatemu Coffee &amp;
              Villa menyatukan kedai kopi bersuasana homey, taman hijau yang
              menenangkan, dan penginapan privat di Bandung Timur.
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#5C524B]">
              {KPB_GROUP_UNITS.map((unit, idx) => (
                <span key={unit} className="inline-flex items-center gap-3">
                  <strong className="font-semibold text-[#231C18]">{unit}</strong>
                  {idx < KPB_GROUP_UNITS.length - 1 && (
                    <span aria-hidden="true" className="text-[#B8AC99]">·</span>
                  )}
                </span>
              ))}
            </div>
            <Link
              href="/order"
              className="inline-flex min-h-[44px] items-center rounded-sm bg-[#9A4B26] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#7D3B1C]"
            >
              Mulai Pesan Sekarang
            </Link>
          </div>
        </div>

        {/* 4 Quiet Pillars */}
        <div className="mt-14 grid grid-cols-2 gap-6 border-t border-[#D8CFC0] pt-10 lg:grid-cols-4">
          {ABOUT_PILLARS.map((item, idx) => (
            <div key={item.label}>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#5C524B]">
                0{idx + 1} · {item.label}
              </p>
              <p className="mt-1.5 font-display text-xl font-medium text-[#231C18] sm:text-2xl">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
