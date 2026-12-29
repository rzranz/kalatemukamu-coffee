import Link from "next/link";
import { INITIAL_STORE_DATA } from "@/constants/kalatemu";
import { formatIDR } from "@/lib/format";

export function MenuShowcaseSection() {
  const featuredItems = INITIAL_STORE_DATA.menu.filter((item) => item.featured);
  const signature = featuredItems[0];

  return (
    <section id="menu" className="bg-[#FAF7F2] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Single Authentic Editorial Coffee Photo (no duplicate grid images) */}
          <div className="lg:col-span-5">
            <figure className="overflow-hidden rounded-sm border border-[#E2D9CC] bg-white p-2.5">
              <div className="aspect-[4/5] w-full overflow-hidden rounded-sm bg-[#F0EAE0]">
                <img
                  src={signature.image}
                  alt={signature.name}
                  width={640}
                  height={800}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="flex items-baseline justify-between px-2 pt-3 pb-1">
                <span className="font-display text-lg font-medium text-[#231C18]">
                  {signature.name}
                </span>
                <span className="font-mono text-xs font-semibold text-[#9A4B26]">
                  Signature · {formatIDR(signature.price)}
                </span>
              </figcaption>
            </figure>
          </div>

          {/* Printed Coffee Shop Menu Board */}
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#9A4B26]">
              Menu Pilihan Bar
            </p>
            <h2 className="mt-2 font-display text-3xl leading-[1.12] font-medium tracking-tight text-[#231C18] sm:text-4xl">
              Racikan harian yang paling sering dipesan.
            </h2>

            <ul className="mt-8 divide-y divide-[#E2D9CC] border-y border-[#E2D9CC]">
              {featuredItems.map((item) => (
                <li key={item.id}>
                  <Link
                    href={`/order?highlight=${item.id}`}
                    className="group block py-5 transition-colors"
                  >
                    <div className="flex items-baseline gap-3">
                      <h3 className="font-display text-2xl font-medium text-[#231C18] transition-colors group-hover:text-[#9A4B26]">
                        {item.name}
                      </h3>
                      <span
                        aria-hidden="true"
                        className="flex-1 border-b border-dotted border-[#C4B8A8]"
                      />
                      <span className="font-mono text-sm font-semibold text-[#9A4B26]">
                        {formatIDR(item.price)}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#5C524B]">
                      {item.description}
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-[#3D5242]">
                      {item.tastingNote}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/menu"
                className="inline-flex min-h-[44px] items-center rounded-sm bg-[#231C18] px-6 py-3 text-sm font-semibold text-[#FAF7F2] transition-colors hover:bg-[#9A4B26]"
              >
                Buka Buku Menu Lengkap
              </Link>
              <Link
                href="/table/in-01"
                className="inline-flex min-h-[44px] items-center rounded-sm border border-[#C4B8A8] px-6 py-3 text-sm font-semibold text-[#231C18] transition-colors hover:bg-[#F0EAE0]"
              >
                Coba Pesan via QR Meja
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
