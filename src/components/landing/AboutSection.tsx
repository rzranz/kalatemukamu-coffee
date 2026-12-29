import Link from "next/link";
import { ABOUT_PILLARS, KPB_GROUP_UNITS } from "@/constants/kalatemu";

export function AboutSection() {
  return (
    <section
      id="tentang"
      className="border-b border-[#D8CFC0] bg-[#F7F3EC] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#8A3F1A]">
              01 / Kita Pulang Bahagia Group · Bandung Timur
            </p>
            <h2 className="mt-4 font-display text-4xl leading-[1.04] font-semibold tracking-tight text-[#1C1613] sm:text-5xl lg:text-6xl">
              Menciptakan lebih banyak alasan bagi orang untuk{" "}
              <span className="italic font-medium">pulang bahagia.</span>
            </h2>
          </div>

          <div className="flex flex-col items-start gap-6 lg:col-span-5">
            <p className="text-base leading-relaxed text-[#574B43]">
              Berada agak masuk dari jalan utama Manisi, Kalatemu Coffee &amp; Villa
              menyatukan kedai kopi bersuasana homey, taman hijau yang menenangkan,
              dan penginapan privat dalam satu kawasan yang akrab untuk WFC maupun
              kumpul keluarga.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/order"
                className="inline-flex min-h-[44px] items-center rounded-md bg-[#8A3F1A] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#6E3012]"
              >
                Pesan Langsung dari Meja
              </Link>
              <Link
                href="/table/in-01"
                className="inline-flex min-h-[44px] items-center rounded-md border border-[#B8AC99] px-5 py-3 text-sm font-semibold text-[#1C1613] transition-colors hover:bg-[#EFE9DE]"
              >
                Coba Mode QR Meja
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-2 border-t border-[#D8CFC0] lg:grid-cols-4">
          {ABOUT_PILLARS.map((item, idx) => (
            <div
              key={item.label}
              className={`flex flex-col justify-between py-7 sm:px-6 ${
                idx === 0 ? "sm:pl-0" : ""
              } ${
                idx < ABOUT_PILLARS.length - 1
                  ? "border-b border-[#D8CFC0] lg:border-r lg:border-b-0"
                  : ""
              }`}
            >
              <span className="font-mono text-xs text-[#574B43]">
                0{idx + 1} · {item.label}
              </span>
              <p className="mt-3 font-display text-2xl font-semibold text-[#1C1613] sm:text-3xl">
                {item.value}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#D8CFC0] pt-5 text-xs text-[#574B43]">
          <span className="font-mono uppercase tracking-wider">Unit KPB Group:</span>
          {KPB_GROUP_UNITS.map((unit, idx) => (
            <span key={unit} className="inline-flex items-center gap-4">
              <strong className="font-semibold text-[#1C1613]">{unit}</strong>
              {idx < KPB_GROUP_UNITS.length - 1 && (
                <span aria-hidden="true" className="text-[#B8AC99]">/</span>
              )}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
