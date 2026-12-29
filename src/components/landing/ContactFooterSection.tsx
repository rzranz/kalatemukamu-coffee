import Link from "next/link";
import { INITIAL_STORE_DATA } from "@/constants/kalatemu";

export function ContactFooterSection() {
  const { store } = INITIAL_STORE_DATA;

  const rows = [
    {
      label: "Alamat",
      value: store.address,
      actionLabel: "Google Maps",
      href: store.mapsUrl,
      external: true,
    },
    {
      label: "Instagram",
      value: `${store.instagramHandle} · #PulangBahagia`,
      actionLabel: "Buka Instagram",
      href: store.instagramUrl,
      external: true,
    },
    {
      label: "Pesan Antar",
      value: `GrabFood (${store.grabFoodLabel})`,
      actionLabel: "Buka GrabFood",
      href: store.grabFoodUrl,
      external: true,
    },
    {
      label: "Pemesanan Meja",
      value: "Scan QR di meja atau pesan langsung lewat web",
      actionLabel: "Mulai Pesan",
      href: "/order",
      external: false,
    },
  ];

  return (
    <footer className="bg-[#1A261E] pt-20 pb-10 text-[#F4EFE6]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#E08E5A]">
              Sampai Jumpa di Kalatemu
            </p>
            <h2 className="mt-2 font-display text-4xl leading-[1.02] font-semibold text-[#F4EFE6] sm:text-5xl">
              Duduk sebentar, <span className="italic font-medium">pulang bahagia.</span>
            </h2>
          </div>
          <p className="font-mono text-xs text-[#C3D1C6]">
            {store.groupName} · {store.district}
          </p>
        </div>

        <div className="mt-12 border-t border-[#334639]">
          {rows.map((row) => (
            <div
              key={row.label}
              className="grid grid-cols-1 items-center gap-2 border-b border-[#334639] py-5 sm:grid-cols-12"
            >
              <span className="font-mono text-xs uppercase tracking-widest text-[#C3D1C6] sm:col-span-3">
                {row.label}
              </span>
              <span className="text-sm text-[#F4EFE6] sm:col-span-6 sm:text-base">
                {row.value}
              </span>
              <div className="sm:col-span-3 sm:text-right">
                {row.external ? (
                  <a
                    href={row.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center font-mono text-xs font-semibold uppercase tracking-wider text-[#E08E5A] transition-colors hover:text-white"
                  >
                    {row.actionLabel}
                  </a>
                ) : (
                  <Link
                    href={row.href}
                    className="inline-flex min-h-[44px] items-center font-mono text-xs font-semibold uppercase tracking-wider text-[#E08E5A] transition-colors hover:text-white"
                  >
                    {row.actionLabel}
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>

        <div aria-hidden="true" className="mt-12 overflow-hidden select-none text-center">
          <p className="font-display text-[clamp(3.75rem,14vw,11rem)] leading-[0.84] font-semibold tracking-tight text-[#F4EFE6]/[0.06]">
            kalatemu.
          </p>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-[#334639] pt-6 text-xs text-[#C3D1C6] sm:flex-row">
          <p>© {new Date().getFullYear()} {store.name}. {store.groupName}.</p>
          <nav aria-label="Tautan sistem Kalatemu" className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-mono uppercase tracking-wider">
            <Link href="/menu" className="min-h-[44px] inline-flex items-center hover:text-white">Menu</Link>
            <Link href="/order" className="min-h-[44px] inline-flex items-center hover:text-white">Order</Link>
            <Link href="/events" className="min-h-[44px] inline-flex items-center hover:text-white">Villa &amp; Event</Link>
            <Link href="/pos" className="min-h-[44px] inline-flex items-center hover:text-white">POS Kasir</Link>
            <Link href="/admin" className="min-h-[44px] inline-flex items-center hover:text-white">Admin CMS</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
