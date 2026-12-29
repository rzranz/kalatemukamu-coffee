import Link from "next/link";
import { INITIAL_STORE_DATA } from "@/constants/kalatemu";
import { formatIDR } from "@/lib/format";

export function MenuShowcaseSection() {
  const spotlight = INITIAL_STORE_DATA.menu[0];
  const highlights = INITIAL_STORE_DATA.menu.filter(
    (item) => item.featured && item.id !== spotlight.id
  );

  return (
    <section id="menu" className="bg-[#EFE9DE] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Signature Spotlight */}
        <div className="overflow-hidden rounded-lg border border-[#334639] bg-[#1A261E] p-6 text-[#F4EFE6] sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#E08E5A]">
                03 / Signature Paling Dicari
              </p>
              <h2 className="mt-3 font-display text-4xl leading-[0.98] font-semibold tracking-tight text-[#F4EFE6] sm:text-5xl lg:text-6xl">
                {spotlight.name}
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#D8E2DA]">
                {spotlight.description}
              </p>

              <p className="mt-5 font-mono text-xs text-[#C3D1C6]">
                Catatan rasa: {spotlight.tastingNote}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href={`/order?highlight=${spotlight.id}`}
                  className="inline-flex min-h-[44px] items-center rounded-md bg-[#E08E5A] px-6 py-3 text-sm font-semibold text-[#1A261E] transition-colors hover:bg-[#EAA070]"
                >
                  Pesan Menu Ini
                </Link>
                <span className="font-mono text-sm text-[#C3D1C6]">
                  Tersedia Iced / Hot · {formatIDR(spotlight.price)}
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-md border border-[#334639] bg-[#233328] p-2">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-sm">
                  <img
                    src={spotlight.image}
                    alt={spotlight.name}
                    width={960}
                    height={720}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="mt-3 flex items-baseline justify-between px-2 pb-1">
                  <span className="font-mono text-xs text-[#C3D1C6]">
                    Signature Kalatemu
                  </span>
                  <span className="font-mono text-base font-bold text-[#F4EFE6]">
                    {formatIDR(spotlight.price)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Printed Menu Highlight Strip */}
        <div className="mt-14">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#8A3F1A]">
                Pilihan Favorit Lainnya
              </p>
              <h3 className="mt-2 font-display text-3xl font-semibold text-[#1C1613] sm:text-4xl">
                Racikan Bar &amp; Dapur Kalatemu.
              </h3>
            </div>
            <Link
              href="/menu"
              className="inline-flex min-h-[44px] w-fit items-center rounded-md bg-[#1C1613] px-6 py-3 text-sm font-semibold text-[#F4EFE6] transition-colors hover:bg-[#8A3F1A]"
            >
              Buka Buku Menu Lengkap
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-3">
            {highlights.map((item) => (
              <Link
                key={item.id}
                href={`/order?highlight=${item.id}`}
                className="group flex flex-col justify-between rounded-lg border border-[#D8CFC0] bg-white p-5 transition-colors hover:border-[#8A3F1A]"
              >
                <div>
                  <span className="font-mono text-[11px] font-medium text-[#2F4534]">
                    {item.category}
                  </span>
                  <div className="mt-1.5 flex items-baseline justify-between gap-3">
                    <h4 className="font-display text-2xl font-semibold text-[#1C1613] group-hover:text-[#8A3F1A]">
                      {item.name}
                    </h4>
                    <span className="font-mono text-sm font-semibold text-[#8A3F1A]">
                      {formatIDR(item.price)}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#574B43]">
                    {item.description}
                  </p>
                </div>
                <span className="mt-4 inline-block border-t border-[#EFE9DE] pt-3 font-mono text-xs font-semibold text-[#1C1613] group-hover:text-[#8A3F1A]">
                  Pesan sekarang
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
