import Link from "next/link";
import { MapPin } from "lucide-react";

export function HeroSection() {
  return (
    <section
      id="beranda"
      className="relative flex min-h-[92vh] w-full items-end overflow-hidden bg-[#1C1613] pt-28 pb-14 text-[#F4EFE6] sm:pb-20"
    >
      <img
        src="/images/kalatemu/hero-kalatemu.jpg"
        alt="Suasana pagi di teras kayu dan taman hijau Kalatemu Coffee & Villa di Pasirbiru, Cibiru, Bandung"
        width={1408}
        height={768}
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#181310] via-[#181310]/55 to-[#181310]/30"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-7">
          <p className="inline-flex w-fit items-center gap-2 font-mono text-xs font-medium tracking-wider text-[#E8DFD5]">
            <MapPin className="h-3.5 w-3.5 text-[#E08E5A]" aria-hidden="true" />
            JL. MANISI KP. JATI NO.1, CIBIRU, BANDUNG · 08.00 - 00.00 WIB
          </p>

          <h1 className="max-w-4xl font-display text-[clamp(3.25rem,7.2vw,6.25rem)] leading-[0.95] font-semibold tracking-tight text-[#F4EFE6]">
            Kopi, taman, dan ruang untuk{" "}
            <span className="italic font-medium text-[#F0C9AD]">pulang bahagia.</span>
          </h1>

          <div className="grid grid-cols-1 items-end gap-8 border-t border-[#F4EFE6]/20 pt-7 md:grid-cols-12">
            <div className="space-y-3 md:col-span-7">
              <p className="max-w-xl text-base leading-relaxed text-[#E8DFD5] sm:text-lg">
                Kedai kopi berhalaman hijau dan villa privat di Bandung Timur.
                Tenang untuk bekerja sejak pagi, hangat untuk berbincang hingga tengah malam.
              </p>
              <p className="font-mono text-xs text-[#C7BCB0]">
                Tersedia pemesanan langsung dari meja via QR code saat berkunjung, atau pesan antar di GrabFood.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 md:col-span-5 md:justify-end">
              <Link
                href="/menu"
                className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#F4EFE6] px-6 py-3 text-sm font-semibold text-[#1C1613] transition-colors hover:bg-white"
              >
                Lihat Buku Menu
              </Link>
              <Link
                href="/events"
                className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#F4EFE6]/45 bg-[#1C1613]/35 px-6 py-3 text-sm font-semibold text-[#F4EFE6] transition-colors hover:bg-[#F4EFE6] hover:text-[#1C1613]"
              >
                Reservasi Villa &amp; Event
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
