import Link from "next/link";
import { INITIAL_STORE_DATA } from "@/constants/kalatemu";

export function ContactFooterSection() {
  const { store } = INITIAL_STORE_DATA;

  return (
    <footer className="bg-[#231C18] pt-16 pb-10 text-[#FAF7F2]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 border-b border-[#3D322B] pb-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="/" className="font-display text-3xl font-semibold tracking-tight text-[#FAF7F2]">
              kalatemu<span className="text-[#E08E5A]">.</span>
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#CFC4B8]">
              {store.tagline} Bagian dari {store.groupName} di Pasirbiru, Cibiru, Bandung.
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-xs uppercase tracking-widest text-[#E08E5A]">
              Kunjungan &amp; Kanal
            </p>
            <ul className="mt-3 space-y-2 text-sm text-[#CFC4B8]">
              <li>{store.hours}</li>
              <li>
                <a
                  href={store.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white underline-offset-4 hover:underline"
                >
                  Instagram {store.instagramHandle}
                </a>
              </li>
              <li>
                <a
                  href={store.grabFoodUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white underline-offset-4 hover:underline"
                >
                  GrabFood: {store.grabFoodLabel}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-xs uppercase tracking-widest text-[#E08E5A]">
              Halaman &amp; Sistem
            </p>
            <nav aria-label="Tautan footer" className="mt-3 flex flex-col gap-1.5 text-sm text-[#CFC4B8]">
              <Link href="/menu" className="inline-flex min-h-[36px] items-center hover:text-white">Buku Menu</Link>
              <Link href="/order" className="inline-flex min-h-[36px] items-center hover:text-white">Pesan Meja</Link>
              <Link href="/events" className="inline-flex min-h-[36px] items-center hover:text-white">Villa &amp; Event</Link>
              <Link href="/pos" className="inline-flex min-h-[36px] items-center hover:text-white">POS Kasir</Link>
              <Link href="/admin" className="inline-flex min-h-[36px] items-center hover:text-white">Admin CMS</Link>
            </nav>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 text-xs text-[#B5A99D] sm:flex-row">
          <p>© {new Date().getFullYear()} {store.name}. #PulangBahagia.</p>
          <p>{store.district}</p>
        </div>
      </div>
    </footer>
  );
}
