"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { MENU_CATEGORIES } from "@/constants/kalatemu";
import { formatIDR } from "@/lib/format";
import type { MenuCategory, MenuItem } from "@/types";

export function FullMenuClient() {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [category, setCategory] = useState<"Semua" | MenuCategory>("Semua");
  const [query, setQuery] = useState("");

  async function loadMenu() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/menu");
      if (!res.ok) throw new Error("Gagal memuat menu.");
      const data = (await res.json()) as { items: MenuItem[] };
      setItems(data.items);
    } catch {
      setError("Daftar menu gagal dimuat. Silakan coba muat ulang.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadMenu();
  }, []);

  const filtered = items.filter((item) => {
    const catOk = category === "Semua" || item.category === category;
    const q = query.trim().toLowerCase();
    const textOk =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.tastingNote.toLowerCase().includes(q);
    return catOk && textOk;
  });

  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="flex flex-col justify-between gap-6 border-b border-[#D8CFC0] pb-8 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#8A3F1A]">
            Buku Menu · Kalatemu Coffee &amp; Villa
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight text-[#1C1613] sm:text-5xl">
            Racikan Kopi, Freeze &amp; Dapur Kalatemu.
          </h1>
        </div>
        <Link
          href="/order"
          className="inline-flex min-h-[44px] w-fit items-center rounded-md bg-[#8A3F1A] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#6E3012]"
        >
          Lanjut ke Pemesanan Meja
        </Link>
      </div>

      {/* Category & Search Controls */}
      <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div role="tablist" aria-label="Kategori Menu" className="flex flex-wrap gap-2">
          {(["Semua", ...MENU_CATEGORIES] as const).map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(cat)}
                className={`min-h-[44px] rounded-md border px-4 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? "border-[#1A261E] bg-[#1A261E] text-[#F4EFE6]"
                    : "border-[#D8CFC0] bg-white text-[#574B43] hover:border-[#8A3F1A] hover:text-[#1C1613]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="w-full lg:max-w-sm">
          <label htmlFor="full-menu-search" className="block text-xs font-semibold text-[#574B43]">
            Cari menu atau catatan rasa
          </label>
          <div className="relative mt-1.5 flex items-center">
            <Search className="pointer-events-none absolute left-3 h-4 w-4 text-[#574B43]" aria-hidden="true" />
            <input
              id="full-menu-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Contoh: Kala, Ubee, Nasi..."
              className="min-h-[44px] w-full rounded-md border border-[#B8AC99] bg-white py-2 pr-4 pl-10 text-sm text-[#1C1613]"
            />
          </div>
        </div>
      </div>

      {/* States: Loading / Error / Empty / Data */}
      {loading ? (
        <div className="mt-10 rounded-lg border border-[#D8CFC0] bg-white p-8 text-sm text-[#574B43]">
          Memuat daftar menu Kalatemu...
        </div>
      ) : error ? (
        <div className="mt-10 rounded-lg border border-[#B42318] bg-[#FEF3F2] p-8">
          <p className="font-semibold text-[#B42318]">{error}</p>
          <button
            type="button"
            onClick={() => void loadMenu()}
            className="mt-4 inline-flex min-h-[44px] items-center rounded-md border border-[#B42318] px-4 py-2 text-sm font-semibold text-[#B42318]"
          >
            Muat Ulang
          </button>
        </div>
      ) : filtered.length === 0 ? (
        <div className="mt-10 rounded-lg border border-[#D8CFC0] bg-white p-8">
          <h2 className="font-display text-2xl font-semibold text-[#1C1613]">
            Menu tidak ditemukan
          </h2>
          <p className="mt-1 text-sm text-[#574B43]">
            Tidak ada menu yang cocok dengan kategori atau kata kunci pencarian.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory("Semua");
              setQuery("");
            }}
            className="mt-4 inline-flex min-h-[44px] items-center rounded-md border border-[#B8AC99] px-5 py-2 text-sm font-semibold text-[#1C1613] hover:bg-[#EFE9DE]"
          >
            Tampilkan Semua Menu
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between overflow-hidden rounded-lg border border-[#D8CFC0] bg-white"
            >
              <div>
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#EFE9DE]">
                  <img
                    src={item.image}
                    alt={item.name}
                    width={640}
                    height={400}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold text-[#2F4534]">
                      {item.category}
                    </span>
                    {!item.available && (
                      <span className="rounded-sm bg-[#EFE9DE] px-2 py-0.5 font-mono text-[11px] text-[#574B43]">
                        Habis sementara
                      </span>
                    )}
                  </div>
                  <div className="mt-1.5 flex items-baseline justify-between gap-2">
                    <h2 className="font-display text-2xl font-semibold text-[#1C1613]">
                      {item.name}
                    </h2>
                    <span className="font-mono text-sm font-bold text-[#8A3F1A]">
                      {formatIDR(item.price)}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#574B43]">
                    {item.description}
                  </p>
                  <p className="mt-3 font-mono text-xs text-[#574B43]">
                    {item.tastingNote}
                  </p>
                </div>
              </div>

              <div className="border-t border-[#EFE9DE] px-5 py-4">
                {item.available ? (
                  <Link
                    href={`/order?highlight=${item.id}`}
                    className="inline-flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#1A261E] px-4 py-2.5 text-sm font-semibold text-[#F4EFE6] transition-colors hover:bg-[#8A3F1A]"
                  >
                    Pesan Menu Ini
                  </Link>
                ) : (
                  <button
                    type="button"
                    disabled
                    className="inline-flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#EFE9DE] px-4 py-2.5 text-sm font-semibold text-[#574B43]"
                  >
                    Stok Habis
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
