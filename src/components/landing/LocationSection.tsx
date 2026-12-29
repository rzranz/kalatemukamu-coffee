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
      className="border-t border-[#D8CFC0] bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#8A3F1A]">
              05 / Lokasi &amp; Kunjungan
            </p>
            <h2 className="mt-3 font-display text-4xl leading-[1.04] font-semibold tracking-tight text-[#1C1613] sm:text-5xl">
              Mampir ke Pasirbiru, Cibiru, Bandung.
            </h2>

            <div
              className={`mt-5 inline-flex items-center gap-2 rounded-sm px-3 py-1.5 text-xs font-semibold ${
                openNow
                  ? "bg-[#E5ECE6] text-[#2F4534]"
                  : "bg-[#EFE9DE] text-[#574B43]"
              }`}
            >
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-current"
              />
              {openNow
                ? "Buka sekarang (08.00 - 00.00 WIB)"
                : "Tutup sementara, buka kembali 08.00 WIB"}
            </div>

            <div className="mt-6 space-y-4 border-y border-[#D8CFC0] py-6">
              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#8A3F1A]"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#574B43]">
                    Alamat Kedai &amp; Villa
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[#1C1613]">
                    {store.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#8A3F1A]"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#574B43]">
                    Jam Operasional
                  </p>
                  <p className="mt-1 text-sm text-[#1C1613]">{store.hours}</p>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={store.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#1C1613] px-6 py-3 text-sm font-semibold text-[#F4EFE6] transition-colors hover:bg-[#8A3F1A]"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                Buka Google Maps
              </a>
              <a
                href={store.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center rounded-md border border-[#B8AC99] px-5 py-3 text-sm font-semibold text-[#1C1613] transition-colors hover:bg-[#F7F3EC]"
              >
                Instagram {store.instagramHandle}
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-lg border border-[#D8CFC0] bg-[#F7F3EC]">
              <iframe
                title="Peta Lokasi Kalatemu Coffee & Villa Pasirbiru Cibiru Bandung"
                src={store.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[360px] w-full border-0 sm:h-[440px]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
