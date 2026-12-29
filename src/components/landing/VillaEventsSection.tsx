import Link from "next/link";
import { VILLA_GATHERING_PROGRAMS } from "@/constants/kalatemu";

export function VillaEventsSection() {
  return (
    <section
      id="villa-event"
      className="border-t border-[#E2D9CC] bg-[#F0EAE0] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col items-start gap-4 lg:col-span-5">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#9A4B26]">
              Kalatemu Villa &amp; Gathering
            </p>
            <h2 className="font-display text-3xl leading-[1.12] font-medium tracking-tight text-[#231C18] sm:text-4xl">
              Menginap lebih lama atau adakan acara kecil bersama.
            </h2>
            <p className="text-base leading-relaxed text-[#5C524B]">
              Kawasan Kalatemu terintegrasi langsung dengan penginapan privat
              serta ruang taman yang nyaman untuk rapat komunitas, arisan, dan
              perayaan keluarga yang intim.
            </p>
            <Link
              href="/events"
              className="mt-2 inline-flex min-h-[44px] items-center rounded-sm bg-[#231C18] px-6 py-3 text-sm font-semibold text-[#FAF7F2] transition-colors hover:bg-[#9A4B26]"
            >
              Ajukan Reservasi Villa / Event
            </Link>
          </div>

          <div className="divide-y divide-[#D8CFC0] border-y border-[#D8CFC0] lg:col-span-7">
            {VILLA_GATHERING_PROGRAMS.map((program, idx) => (
              <div
                key={program.id}
                className="flex flex-col gap-2 py-6 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
              >
                <div className="max-w-lg">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-semibold text-[#9A4B26]">
                      0{idx + 1}
                    </span>
                    <span className="font-mono text-xs text-[#3D5242]">
                      {program.tag} · {program.schedule}
                    </span>
                  </div>
                  <h3 className="mt-1.5 font-display text-2xl font-medium text-[#231C18]">
                    {program.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#5C524B]">
                    {program.summary}
                  </p>
                </div>
                <Link
                  href="/events"
                  className="inline-flex min-h-[44px] shrink-0 items-center text-sm font-semibold text-[#231C18] underline decoration-[#9A4B26] underline-offset-4 hover:text-[#9A4B26]"
                >
                  Reservasi
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
