"use client";

import { useEffect, useState } from "react";
import { Clock, MapPin, Navigation } from "lucide-react";
import { INITIAL_STORE_DATA } from "@/constants/kalatemu";
import { isKalatemuOpenNow } from "@/lib/format";

export function LocationSection() {
  const { store } = INITIAL_STORE_DATA;
  const [openNow, setOpenNow] = useState<boolean>(true);

  useEffect(() => {
    setOpenNow(isKalatemuOpenNow());
  }, []);

  return (
    <section
      id="lokasi"
      className="border-t border-[#E2D9CC] bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#9A4B26]">
              Kunjungi Kami
            </p>
            <h2 className="mt-2 font-display text-3xl leading-[1.12] font-medium tracking-tight text-[#231C18] sm:text-4xl">
              Pasirbiru, Cibiru, Bandung.
            </h2>

            <div
              className={`mt-4 inline-flex items-center gap-2 rounded-sm px-3 py-1.5 text-xs font-semibold ${
                openNow
                  ? "bg-[#E7EFE9] text-[#2F4534]"
                  : "bg-[#F0EAE0] text-[#5C524B]"
              }`}
            >
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-current" />
              {openNow
                ? "Buka sekarang (08.00 - 00.00 WIB)"
                : "Tutup sementara, buka kembali 08.00 WIB"}
            </div>

            <div className="mt-6 space-y-4 border-y border-[#E2D9CC] py-6">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#9A4B26]" aria-hidden="true" />
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-[#5C524B]">
                    Alamat
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[#231C18]">
                    {store.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#9A4B26]" aria-hidden="true" />
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-[#5C524B]">
                    Jam Operasional
                  </p>
                  <p className="mt-1 text-sm text-[#231C18]">{store.hours}</p>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={store.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-[#231C18] px-6 py-3 text-sm font-semibold text-[#FAF7F2] transition-colors hover:bg-[#9A4B26]"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                Buka Google Maps
              </a>
              <a
                href={store.grabFoodUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center rounded-sm border border-[#C4B8A8] px-5 py-3 text-sm font-semibold text-[#231C18] transition-colors hover:bg-[#FAF7F2]"
              >
                GrabFood
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-sm border border-[#E2D9CC] bg-[#F0EAE0]">
              <iframe
                title="Peta Lokasi Kalatemu Coffee & Villa Pasirbiru Cibiru Bandung"
                src={store.mapsEmbedUrl}
                referrerPolicy="no-referrer-when-downgrade"
                className="relative z-10 h-[360px] w-full border-0 sm:h-[420px]"
              />
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E2D9CC] bg-[#FAF7F2] px-5 py-3.5 text-xs text-[#5C524B]">
                <span>Jl. Manisi Kp. Jati No.1, Pasirbiru, Cibiru, Bandung 40615</span>
                <a
                  href={store.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#9A4B26] underline underline-offset-4"
                >
                  Petunjuk Arah
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
